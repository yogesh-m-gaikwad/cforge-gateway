import { createProxyMiddleware } from "http-proxy-middleware";
import { getActiveStack } from "../config/stack.config";

export const proxyMap = () => {
  const stack = getActiveStack();

  return {
    "/auth": createProxyMiddleware({
      target: stack.auth,
      changeOrigin: true,
      pathRewrite: { "^/auth": "" },
    }),

    "/project": createProxyMiddleware({
      target: stack.project,
      changeOrigin: true,
      pathRewrite: { "^/project": "" },
    }),

    "/drawing": createProxyMiddleware({
      target: stack.drawing,
      changeOrigin: true,
      pathRewrite: { "^/drawing": "" },
    }),
  };
};
