import { mkdirSync, writeFileSync } from "node:fs";

const hotfixMessage = "fix(prod): unbreak Friday 5pm checkout by reverting the cache key that served yesterday's prices";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", hotfixMessage + "\n", "utf8");
console.log(hotfixMessage);
