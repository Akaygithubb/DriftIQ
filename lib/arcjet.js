import arcjet, { tokenBucket } from "@arcjet/next";

const aj = arcjet({
  key: process.env.ARCJET_KEY,
  characteristics: ["ip.src"], // track requests by IP address
  rules: [
    tokenBucket({
      mode: "LIVE", // will block requests. Use "DRY_RUN" to log only
      refillRate: 10, // refill 10 tokens per interval
      interval: 3600, // 1 hour interval
      capacity: 10, // bucket maximum capacity of 10 tokens
    }),
  ],
});

export default aj;


// This code initializes and configures the arcjet package to manage rate-limiting on requests using a token bucket algorithm. The arcjet function is imported and set up with an API key (process.env.ARCJET_KEY). The characteristics array specifies that requests will be tracked by the source IP address (ip.src). A rate-limiting rule is then defined using tokenBucket, which applies the token bucket algorithm to limit the number of requests. The parameters define the refill rate (10 tokens per hour), the maximum bucket capacity (10 tokens), and the behavior of the rule. The mode is set to "LIVE", meaning requests will be blocked once the token bucket is empty. If set to "DRY_RUN", it would only log the requests without blocking them. This setup ensures that requests from the same IP address are controlled within the specified rate limits.