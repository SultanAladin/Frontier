/*============================================================================================================================================
                                                       BACKGROUNDBUILDSEQUENCE.H
============================================================================================================================================*/
// Builds an object on a thread of its own and hands it over when it is complete, so the main thread never waits for a level. It also destroys
// the object that was replaced. ProjectSceneLoadSequence does the same for editor scenes; this one works for any type.

#pragma once

#include <condition_variable>
#include <exception>
#include <functional>
#include <memory>
#include <mutex>
#include <optional>
#include <string>
#include <thread>
#include <utility>
#include <vector>

namespace Frontier::Lifecycle
{

/** Runs one build at a time; a newer request replaces a waiting or running one. */
template <typename BuiltType>
class BackgroundBuildSequence
{
public:
    /** Builds the object and returns null with a reason when that fails. */
    using BuildFunction = std::function<std::unique_ptr<BuiltType>(std::string& OutDiagnostic)>;

    /** Holds the outcome of one build. */
    struct FinishedBuild
    {
        /** Null when the build has failed. */
        std::unique_ptr<BuiltType> Built {};

        std::string Diagnostic {};
    };

    BackgroundBuildSequence() = default;
    BackgroundBuildSequence(const BackgroundBuildSequence&)            = delete;
    BackgroundBuildSequence& operator=(const BackgroundBuildSequence&) = delete;

    /** Ends the thread after the build that is running. */
    ~BackgroundBuildSequence()
    {
        {
            std::scoped_lock Lock(BuildMutex);
            Stopping = true;
            Queued.reset();
        }
        WorkArrived.notify_all();
        if (BuildThread.joinable())
        {
            BuildThread.join();
        } // End if (started thread check)
    }

    /** Requests a build and returns at once; the result of an earlier request is dropped. */
    void Start(BuildFunction Build)
    {
        std::scoped_lock Lock(BuildMutex);
        Queued = std::move(Build);
        if (Finished.has_value())
        {
            Retired.push_back(std::move(Finished->Built));
            Finished.reset();
        } // End if (unused result check)
        StartThread();
    }

    /** Returns a finished build once, and nothing while one is running or none was requested. */
    [[nodiscard]] std::optional<FinishedBuild> TakeFinished()
    {
        std::scoped_lock Lock(BuildMutex);
        return std::exchange(Finished, std::nullopt);
    }

    /** Destroys an object on the build thread, because freeing a level takes time too. */
    void Destroy(std::unique_ptr<BuiltType> Object)
    {
        std::scoped_lock Lock(BuildMutex);
        Retired.push_back(std::move(Object));
        StartThread();
    }

    /** Returns true from a request until its result has been taken. */
    [[nodiscard]] bool QueryRunning() const
    {
        std::scoped_lock Lock(BuildMutex);
        return Queued.has_value() || Building || Finished.has_value();
    }

private:
    /** Wakes the thread, which starts with the first request. */
    void StartThread()
    {
        if (!BuildThread.joinable())
        {
            BuildThread = std::thread([this]() { RunBuilds(); });
        } // End if (first request check)
        WorkArrived.notify_all();
    }

    void RunBuilds()
    {
        std::unique_lock Lock(BuildMutex);
        while (true)
        {
            WorkArrived.wait(Lock, [this]() { return Stopping || Queued.has_value() || !Retired.empty(); });
            // Replaced objects go first, so two old levels never stay in memory beside a new one
            std::vector<std::unique_ptr<BuiltType>> Old = std::exchange(Retired, {});
            if (!Old.empty())
            {
                Lock.unlock();
                Old.clear();
                Lock.lock();
                continue;
            } // End if (replaced objects check)
            if (Stopping)
            {
                return;
            } // End if (stop check)
            const BuildFunction Build = std::move(*Queued);
            Queued.reset();
            Building = true;
            Lock.unlock();
            FinishedBuild Outcome {};
            try
            {
                Outcome.Built = Build(Outcome.Diagnostic);
            }
            catch (const std::exception& Failure)
            {
                Outcome.Built      = nullptr;
                Outcome.Diagnostic = Failure.what();
            }
            Lock.lock();
            Building = false;
            // A newer request makes this result useless
            if (Queued.has_value() || Stopping)
            {
                Retired.push_back(std::move(Outcome.Built));
                continue;
            } // End if (newer request check)
            Finished = std::move(Outcome);
        }
    }

    mutable std::mutex                      BuildMutex {};
    std::condition_variable                 WorkArrived {};
    std::optional<BuildFunction>            Queued {};
    std::optional<FinishedBuild>            Finished {};
    std::vector<std::unique_ptr<BuiltType>> Retired {};
    bool                                    Building = false; // [-]
    bool                                    Stopping = false; // [-]
    std::thread                             BuildThread {};
};

} // namespace Frontier::Lifecycle
