import { copyFileSync } from "node:fs";
copyFileSync("node_modules/three/build/three.min.js", "src/three.min.js");
console.log("three.min.js copied to src/");
