/*============================================================================================================================================
                                                       BACKGROUNDBUILDSEQUENCE.H
============================================================================================================================================*/
// Builds one product at a time on a thread of its own, so the main thread only takes what is finished.

#pragma once

#include <exception>
#include <functional>
#include <memory>
#include <mutex>
#include <optional>
#include <string>
#include <thread>
#include <utility>

namespace Frontier::Lifecycle
{

/** Runs builds in order. A newer request replaces the result of an older one. */
template <typename Request, typename Product>
class BackgroundBuildSequence
{
public:
    /** Returns null and a reason when the product cannot be built. */
    using BuildFunction = std::function<std::unique_ptr<Product>(const Request&, std::string&)>;

    /** Holds one result; the product is null after a failure. */
    struct FinishedBuild
    {
        Request                  Source {};
        std::unique_ptr<Product> Built {};
        std::string              Diagnostic {};
    };

    /** Starts building, or queues the request behind the running build. */
    void Start(BuildFunction Build, Request Source)
    {
        std::scoped_lock Lock(BuildMutex);
        Queued        = QueuedBuild { std::move(Build), std::move(Source) };
        Finished      = nullptr;
        DiscardResult = Running;
        // A running thread picks up the queued request by itself
        if (!Running)
        {
            Running     = true;
            BuildThread = std::jthread([this]() { RunBuilds(); });
        } // End if (idle thread check)
    }

    /** Returns the result once, or null while a build is running or nothing was requested. Never waits for a build. */
    [[nodiscard]] std::unique_ptr<FinishedBuild> TakeFinished()
    {
        std::scoped_lock Lock(BuildMutex);
        return std::move(Finished);
    }

    /** Forgets the running and the queued request. */
    void Discard()
    {
        std::scoped_lock Lock(BuildMutex);
        Queued.reset();
        Finished      = nullptr;
        DiscardResult = Running;
    }

    /** Forgets everything and waits until the thread has ended, before data that a build reads is released. */
    void Finish()
    {
        Discard();
        if (BuildThread.joinable())
        {
            BuildThread.join();
        } // End if (started thread check)
    }

    /** Returns true while a requested product has not been taken. */
    [[nodiscard]] bool QueryRunning() const
    {
        std::scoped_lock Lock(BuildMutex);
        return Finished != nullptr || Queued.has_value() || (Running && !DiscardResult);
    }

private:
    struct QueuedBuild
    {
        BuildFunction Build {};
        Request       Source {};
    };

    void RunBuilds()
    {
        while (true)
        {
            QueuedBuild Next {};
            {
                std::scoped_lock Lock(BuildMutex);
                if (!Queued.has_value())
                {
                    Running = false;
                    return;
                } // End if (queued request check)
                Next = std::move(*Queued);
                Queued.reset();
                DiscardResult = false;
            }
            auto Result    = std::make_unique<FinishedBuild>();
            Result->Source = Next.Source;
            try
            {
                Result->Built = Next.Build(Next.Source, Result->Diagnostic);
            }
            catch (const std::exception& Failure)
            {
                Result->Built      = nullptr;
                Result->Diagnostic = Failure.what();
            }
            std::scoped_lock Lock(BuildMutex);
            if (!DiscardResult)
            {
                Finished = std::move(Result);
            } // End if (wanted result check)
        }
    }

    mutable std::mutex             BuildMutex {};
    std::optional<QueuedBuild>     Queued {};
    std::unique_ptr<FinishedBuild> Finished {};
    bool                           Running       = false; // [-]
    bool                           DiscardResult = false; // [-]

    /** Declared last, so the thread has ended before the data above is released. */
    std::jthread BuildThread {};
};

} // namespace Frontier::Lifecycle
