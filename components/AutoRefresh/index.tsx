"use client";
/* Many thanks to https://www.steveruiz.me/posts/nextjs-refresh-content */

import { useRouter } from "next/router";
import { useEffect } from "react";

let AutoRefresh = ({ children }: { children: any }) => children;

if (process.env.NODE_ENV === "development") {
  const WATCHER_PORT = process.env.WATCHER_PORT ?? "3201";

  AutoRefresh = ({ children }) => {
    const router = useRouter();

    useEffect(() => {
      const ws = new WebSocket("ws://localhost:" + WATCHER_PORT);
      if (ws === undefined) {
        console.warn(
          `Requires a Websocket -> localhost:${WATCHER_PORT} to activate hot-reload for MDX.` +
          `Cannot establish a connection.`
        );
        return;
      }

      ws.onmessage = (event) => {
        if (event.data === "refresh") {
          router.replace(router.asPath, undefined, { scroll: false });
        }
      };
      return () => {
        ws.close();
      };
    }, [router]);

    return children;
  };
}

export default AutoRefresh;
