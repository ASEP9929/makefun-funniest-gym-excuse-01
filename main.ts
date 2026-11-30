import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Halfway to the gym, my knee popped like a bag of crisps, so I took it as a formal complaint and came home to ice it with a frozen pizza.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
