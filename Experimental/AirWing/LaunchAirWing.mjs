//==========================================================================================================================================
//                                                        LAUNCHAIRWING.MJS
//==========================================================================================================================================
// Hardened static preview server for the Frontier SolidArc Air Wing Studio (port 4182).
// Serves Experimental/AirWing/, Content/{Geometry,SolidArc}/Aircraft/, and three.js ES modules.

import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const Here = path.dirname(fileURLToPath(import.meta.url));
const RepoRoot = path.resolve(Here, '..', '..');
const ThreeRoot = path.join(RepoRoot, 'Experimental', 'PixelCoinVault', 'node_modules', 'three');

const Host = process.env.HOST || '0.0.0.0';
const Port = Number(process.env.PORT || 4182);

const MimeTypes = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.mjs': 'text/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.glb': 'model/gltf-binary',
    '.gltf': 'model/gltf+json',
    '.obj': 'text/plain; charset=utf-8',
    '.mtl': 'text/plain; charset=utf-8',
    '.solidarc': 'text/plain; charset=utf-8',
    '.svg': 'image/svg+xml',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.ico': 'image/x-icon',
};

function ResolveAsset(UrlPath) {
    const Clean = decodeURIComponent(UrlPath.split('?')[0]);
    if (Clean === '/' || Clean === '/index.html') return path.join(Here, 'index.html');
    if (Clean.startsWith('/vendor/three/')) {
        const Rel = Clean.slice('/vendor/three/'.length);
        return path.join(ThreeRoot, Rel);
    }
    if (Clean.startsWith('/Content/')) {
        return path.join(RepoRoot, Clean.slice(1));
    }
    return path.join(Here, Clean.replace(/^\/+/, ''));
}

function SafeInside(Target, AllowedRoots) {
    const Resolved = path.resolve(Target);
    return AllowedRoots.some((Root) => Resolved === Root || Resolved.startsWith(Root + path.sep));
}

const AllowedRoots = [Here, path.join(RepoRoot, 'Content'), ThreeRoot];

const Server = http.createServer((Req, Res) => {
    const Method = Req.method || 'GET';
    if (Method !== 'GET' && Method !== 'HEAD') {
        Res.writeHead(405, { 'Content-Type': 'text/plain' });
        Res.end('Method Not Allowed');
        return;
    }

    const FilePath = ResolveAsset(Req.url || '/');
    if (!SafeInside(FilePath, AllowedRoots)) {
        Res.writeHead(403, { 'Content-Type': 'text/plain' });
        Res.end('Forbidden');
        return;
    }

    fs.stat(FilePath, (Err, Stat) => {
        if (Err || !Stat.isFile()) {
            Res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' });
            Res.end('Not Found: ' + (Req.url || ''));
            return;
        }
        const Ext = path.extname(FilePath).toLowerCase();
        const Mime = MimeTypes[Ext] || 'application/octet-stream';
        Res.writeHead(200, {
            'Content-Type': Mime,
            'Content-Length': String(Stat.size),
            'Cache-Control': 'no-store',
            'Access-Control-Allow-Origin': '*',
        });
        if (Method === 'HEAD') {
            Res.end();
            return;
        }
        const Stream = fs.createReadStream(FilePath);
        Stream.on('error', () => {
            if (!Res.headersSent) Res.writeHead(500);
            Res.end();
        });
        Stream.pipe(Res);
    });
});

// Keep sockets alive longer than upstream Arena reverse-proxy idle pools (60s) to prevent 502 resets.
Server.keepAliveTimeout = 65000;
Server.headersTimeout = 66000;

Server.listen(Port, Host, () => {
    console.log(`Frontier Air Wing Studio listening on http://${Host}:${Port}`);
});
