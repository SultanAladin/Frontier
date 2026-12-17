/* ==================================================================================================
                                                        APP.JS
==================================================================================================
   🧩 Gallery interaction: hotspot captions, click-to-zoom lightbox, and arrow-key frame stepping.
   Plain DOM only; the page never calls an external origin.
*/

(function ()
{
    "use strict";

    var Lightbox = document.getElementById("lightbox");
    var LightboxImage = Lightbox.querySelector("img");
    var Frames = Array.prototype.slice.call(document.querySelectorAll(".frame"));
    var Current = -1;

    function OpenLightbox(FrameIndex, Source)
    {
        Current = FrameIndex;
        LightboxImage.src = Source;
        Lightbox.classList.add("open");
    }

    function CloseLightbox()
    {
        Lightbox.classList.remove("open");
        LightboxImage.removeAttribute("src");
        Current = -1;
    }

    Frames.forEach(function (Frame, Index)
    {
        var Viewport = Frame.querySelector(".viewport");
        var Image = Viewport.querySelector("img");

        Viewport.addEventListener("click", function (Event)
        {
            if (Event.target.classList.contains("hotspot"))
            {
                return;
            }
            OpenLightbox(Index, Image.src);
        });

        Frame.querySelectorAll(".hotspot").forEach(function (Marker)
        {
            Marker.addEventListener("click", function (Event)
            {
                Event.stopPropagation();
                var WasActive = Marker.classList.contains("active");
                Frame.querySelectorAll(".hotspot").forEach(function (Other)
                {
                    Other.classList.remove("active");
                });
                if (!WasActive)
                {
                    Marker.classList.add("active");
                }
            });
        });
    });

    Lightbox.addEventListener("click", function (Event)
    {
        if (Event.target === LightboxImage)
        {
            return;
        }
        CloseLightbox();
    });

    document.addEventListener("keydown", function (Event)
    {
        if (Event.key === "Escape")
        {
            CloseLightbox();
        }
        if (Current === -1)
        {
            return;
        }
        if (Event.key === "ArrowRight" && Current + 1 < Frames.length)
        {
            var Next = Frames[Current + 1].querySelector("img");
            Current += 1;
            LightboxImage.src = Next.src;
        }
        if (Event.key === "ArrowLeft" && Current - 1 >= 0)
        {
            var Previous = Frames[Current - 1].querySelector("img");
            Current -= 1;
            LightboxImage.src = Previous.src;
        }
    });
}());
