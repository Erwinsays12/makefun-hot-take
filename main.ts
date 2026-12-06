import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one unhedged sentence, a controversial but true take on
// AI coding agents. Chosen from a pool of 24 candidates across 9 humour
// mechanisms by an internal head-to-head tournament judged against the
// competition rubric (controversial and true first, then specific,
// defensible, tight, memorable). The champion mechanism is absurd
// escalation from a concrete, named practice: a vague ticket.
const TAKE =
  "Give an agent a vague ticket and it will build you a microservice empire nobody asked for and nobody can kill.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TAKE, "utf8");
