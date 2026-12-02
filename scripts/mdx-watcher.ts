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

import { AppConfig } from "@/lib/config";
import chokidar from "chokidar";
import { WebSocketServer } from "ws";

const WATCH_FOLDER = AppConfig.POSTS_DIR;
const WATCHER_PORT = Number(process.env.WATCHER_PORT ?? 3201);

function main() {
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
      // ignored: (path, stats) => !stats?.isFile() || !path.endsWith(".mdx"),
      atomic: 100,                 // delete+add within 100ms becomes change
      awaitWriteFinish: {
        stabilityThreshold: 150,   // waits until size stop changing
        pollInterval: 100,
      },
    })
    .on("change", async (_filename) => {
      // console.info(`change - ${_filename}`)
      clients.forEach((ws) => {
        ws.send("refresh");
      });
    });
}

main();

