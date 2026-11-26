// Museum of the Year 3000 — entry program.
//
// Writes the winning museum label to /output/entry.txt (the harness
// contract) and also prints it to stdout, exactly one line plus a trailing
// newline. The label is the museum label a museum in the year 3000 puts
// beside an ordinary object from today: a lint roller, misread by a deadpan
// future curator as a device for erasing pets.
import { mkdirSync, writeFileSync } from "node:fs";

const label =
  "Pet eraser, c. 2023. Rolled over clothes to remove all evidence of animals their owners swore they did not own.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", label + "\n", "utf8");
console.log(label);
