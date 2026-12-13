import { main } from "./src/main.js";

try {
  await main();
} catch (error) {
  console.error("Unexpected Error: ");
  console.error(error);
}
