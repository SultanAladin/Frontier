//==========================================================================================================================================
//                                                        LAUNCHTRAINYARD.MJS
//==========================================================================================================================================
// 🧩 Serves the Frontier Procedural SolidArc Train & Apocalypse Scatter WebGL Studio on 0.0.0.0:4181.
//    Mounts real SolidArc-generated .glb / .obj / .solidarc outputs directly from Content/Geometry/Trains & Content/SolidArc/Trains.

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const AppRoot = path.dirname(fileURLToPath(import.meta.url));
const RepoRoot = path.resolve(AppRoot, '../..');
const ThreeRoot = fs.existsSync(path.join(AppRoot, 'node_modules/three'))
    ? path.join(AppRoot, 'node_modules/three')
    : path.join(RepoRoot, 'Experimental/PixelCoinVault/node_modules/three');
const GeometryRoot = path.join(RepoRoot, 'Content/Geometry/Trains');
const SolidArcRoot = path.join(RepoRoot, 'Content/SolidArc/Trains');

const Port = Number(process.env.PORT || 4181);
const Host = '0.0.0.0';

const MimeTypes = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.mjs': 'text/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.glb': 'model/gltf-binary',
    '.gltf': 'model/gltf+json',
    '.obj': 'text/plain; charset=utf-8',
    '.mtl': 'text/plain; charset=utf-8',
    '.solidarc': 'text/plain; charset=utf-8',
    '.svg': 'image/svg+xml',
    '.png': 'image/png',
};

function SafeJoin(RootDir, Relative) {
    const Resolved = path.resolve(RootDir, Relative);
    if (!Resolved.startsWith(path.resolve(RootDir))) {
        return null;
    }
    return Resolved;
}

function ResolvePath(UrlPath) {
    const Clean = decodeURIComponent(UrlPath.split('?')[0]);
    if (Clean.startsWith('/vendor/three/')) {
        return SafeJoin(ThreeRoot, Clean.slice('/vendor/three/'.length));
    }
    if (Clean.startsWith('/content/geometry/Trains/')) {
        return SafeJoin(GeometryRoot, Clean.slice('/content/geometry/Trains/'.length));
    }
    if (Clean.startsWith('/content/solidarc/Trains/')) {
        return SafeJoin(SolidArcRoot, Clean.slice('/content/solidarc/Trains/'.length));
    }
    const Rel = Clean === '/' ? 'index.html' : Clean.replace(/^\/+/, '');
    return SafeJoin(AppRoot, Rel);
}

const Server = http.createServer((Req, Res) => {
    try {
        if (Req.method === 'OPTIONS') {
            Res.writeHead(204, {
                'Access-Control-Allow-Origin': '*',
                'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
                'Access-Control-Allow-Headers': '*',
            });
            Res.end();
            return;
        }

        const Target = ResolvePath(Req.url || '/');
        if (!Target || !fs.existsSync(Target)) {
            Res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8', 'Content-Length': '9' });
            Res.end('Not found');
            return;
        }
        const Stat = fs.statSync(Target);
        if (Stat.isDirectory()) {
            Res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8', 'Content-Length': '9' });
            Res.end('Not found');
            return;
        }

        const Ext = path.extname(Target).toLowerCase();
        const Headers = {
            'Content-Type': MimeTypes[Ext] || 'application/octet-stream',
            'Content-Length': String(Stat.size),
            'Cache-Control': 'no-store',
            'Access-Control-Allow-Origin': '*',
        };
        if (Req.url && Req.url.includes('download=1')) {
            Headers['Content-Disposition'] = `attachment; filename="${path.basename(Target)}"`;
        }

        Res.writeHead(200, Headers);
        if (Req.method === 'HEAD') {
            Res.end();
            return;
        }

        const Stream = fs.createReadStream(Target);
        Stream.on('error', (Err) => {
            console.error('Stream error:', Target, Err.message);
            if (!Res.headersSent) {
                Res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
            }
            Res.end();
        });
        Stream.pipe(Res);
    } catch (Err) {
        console.error('Request error:', Req.url, Err.message);
        if (!Res.headersSent) {
            Res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
        }
        Res.end('Internal server error');
    }
});

// Exceed reverse-proxy keep-alive timeout (60s) to prevent upstream 502 socket-reuse races
Server.keepAliveTimeout = 65000;
Server.headersTimeout = 66000;
Server.requestTimeout = 120000;

Server.listen(Port, Host, () => {
    console.log(`Frontier Procedural Train Yard running at http://${Host}:${Port}`);
    console.log(`  GLB/OBJ root  → ${GeometryRoot}`);
    console.log(`  SolidArc root → ${SolidArcRoot}`);
});
