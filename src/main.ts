import "reflect-metadata";
import * as express from "express";
import * as dotenv from "dotenv";
import { jwtMiddleware } from "./middleware/jwt.middleware";
import { logger } from "./middleware/logger.middleware";
import { proxyMap } from "./proxy/proxy.service";

dotenv.config();

const app = express();

app.use(express.json());
app.use(logger);
app.use(jwtMiddleware);

const proxies = proxyMap();

Object.entries(proxies).forEach(([route, middleware]) => {
  app.use(route, middleware);
});

app.listen(4000, () => {
  console.log("Gateway running on http://localhost:4000");
});
