#!/usr/bin/env node

import { runCLI } from "../dist/cli/index.js"

runCLI(process.argv).catch((error) => {
  console.error("Fatal error:", error)
  process.exit(1)
})
