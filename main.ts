import { mkdirSync, writeFileSync } from "node:fs";

// Next week's horoscope for a crypto wallet: Mercury plays with your gas
// fees, and the week's timing is cruelly exact — Monday's skipped coin is
// the one that moons, Thursday's ape is the one that rugs.
const line =
  "Mercury retrogrades your gas fees: the coin you skipped moons Monday, the one you aped rugs by Thursday.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
