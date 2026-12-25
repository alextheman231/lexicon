import { rateLimit } from "express-rate-limit";
import RedisStore from "rate-limit-redis";

import redisClient from "src/clients/redisClient";
import loadEnvironment from "src/utility/env/loadEnvironment";
import APIError from "src/utility/errors/APIError";

interface RateLimitOptions {
  limit: number;
  windowMs: number;
}

function handleRateLimit({ limit, windowMs }: RateLimitOptions) {
  const ENV = loadEnvironment();

  const store =
    ENV === "production"
      ? new RedisStore({
          sendCommand: (...args) => {
            return redisClient.sendCommand(args);
          },
        })
      : undefined;

  return rateLimit({
    windowMs,
    limit,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    handler: () => {
      throw new APIError(
        429,
        "TOO_MANY_REQUESTS",
        "You are currently being rate-limited. Please try again later.",
      );
    },
    ...(store === undefined ? {} : { store }),
  });
}

export default handleRateLimit;
