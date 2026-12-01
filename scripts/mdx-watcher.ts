/* 
 * Many thanks to:
 * 1. https://www.steveruiz.me/posts/nextjs-refresh-content
 * 2. https://www.npmjs.com/package/chokidar "receipe" section
 *
 * Because of my local preference of using vim 
 * for development, so any save counts as a rename from:
 * 
 *    post.mdx
 * to
 *    post.mdx~
 * 
 * This causes compile-posts.ts to not recognize the
 * file after a save.
*/

import chokidar from "chokidar";
import { WebSocketServer } from "ws";

const WATCH_FOLDER = "posts";
const WATCHER_PORT = Number(process.env.WATCHER_PORT ?? 3201);

const wss = new WebSocketServer({
  port: WATCHER_PORT,
});

const clients = new Set<any>();

wss.on("connection", (ws) => {
  clients.add(ws);
  ws.on("error", console.error);
  ws.on("close", () => clients.delete(ws));
});

chokidar
  .watch(WATCH_FOLDER, {
    atomic: 100,                 // delete+add within 100ms becomes change
    awaitWriteFinish: {
      stabilityThreshold: 2000,  // waits until size stop changing
      pollInterval: 100,
    },
  })
  .on("change", (_path) => {
    console.info(`watcher: change - ${_path}`)
    clients.forEach((ws) => {
      ws.send("refresh");
    });
  });

