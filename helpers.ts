import { config } from "dotenv";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import z from "zod";

const cookiesRaw = config({ path: ".env.cookie", quiet: true }).parsed;
const { COOKIES } = z
  .object({
    COOKIES: z.string(),
  })
  .parse(cookiesRaw);

export async function fetchInput(day: number) {
  const path = join("inputs", `day${day}.txt`);
  if (existsSync(path)) {
    return readFileSync(path).toString();
  }

  const input = await fetch(`https://adventofcode.com/2026/day/${day}/input`, {
    headers: {
      accept:
        "text/html,application/xhtml+xml,application/xml;q=0.9,image/jxl,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7",
      "accept-language": "en,tr-TR;q=0.9,tr;q=0.8,en-US;q=0.7",
      "cache-control": "max-age=0",
      priority: "u=0, i",
      "upgrade-insecure-requests": "1",
      cookie: COOKIES,
      Referer: `https://adventofcode.com/2026/day/${day}`,
    },
    body: null,
    method: "GET",
  }).then((r) => r.text());

  writeFileSync(path, input);

  return input;
}
