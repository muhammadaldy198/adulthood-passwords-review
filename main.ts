import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// A one-star review, because the login screen always wins another round.
const line =
  "One star: nobody mentioned adulthood is resetting the same passwords until one of us dies.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
chmodSync("/output/entry.txt", 0o644);
