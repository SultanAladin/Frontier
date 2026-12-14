/*============================================================================================================================================
                                                          SERVE.MJS
============================================================================================================================================*/
// 🧩 Zero-dependency local static server for the Sea Fish Library page so ES modules load in any browser on Windows, macOS or Linux.
//    Usage: node Experimental/SeaFishLibrary/tools/serve.mjs [Port] [Host]
//    Defaults: port 4180, host 127.0.0.1. Pass 0.0.0.0 to expose on the LAN.

import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const LibraryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const Port = Number(process.argv[2] || process.env.SEAFISH_PORT || 4180);
const Host = process.argv[3] || process.env.SEAFISH_HOST || "127.0.0.1";

const ContentTypes = {
    ".html": "text/html; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".mjs": "text/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".svg": "image/svg+xml",
    ".ico": "image/x-icon",
};

const Server = http.createServer((Request, Response) =>
{
    try
    {
        const RequestUrl = new URL(Request.url || "/", `http://${Request.headers.host || "localhost"}`);
        const DecodedPath = decodeURIComponent(RequestUrl.pathname);
        const RelativePath = DecodedPath === "/" ? "index.html" : DecodedPath.replace(/^\/+/, "");
        const Resolved = path.resolve(LibraryRoot, RelativePath);
        if (Resolved !== LibraryRoot && !Resolved.startsWith(LibraryRoot + path.sep))
        {
            Response.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
            Response.end("Forbidden");
            return;
        }
        if (!fs.existsSync(Resolved) || !fs.statSync(Resolved).isFile())
        {
            Response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
            Response.end("Not found");
            return;
        }
        const Extension = path.extname(Resolved).toLowerCase();
        Response.writeHead(200, {
            "Content-Type": ContentTypes[Extension] || "application/octet-stream",
            "Cache-Control": "no-store",
        });
        fs.createReadStream(Resolved).pipe(Response);
    }
    catch (Error)
    {
        Response.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
        Response.end("Server error: " + Error.message);
    }
});

Server.listen(Port, Host, () =>
{
    const Address = Host === "0.0.0.0" ? "localhost" : Host;
    console.log(`Sea Fish Library ready at http://${Address}:${Port}/ (serving ${LibraryRoot})`);
});
