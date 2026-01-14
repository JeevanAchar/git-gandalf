#!/usr/bin/env node

let input = "";

// Explicitly read from STDIN
process.stdin.setEncoding("utf-8");

// Collect all incoming data (even though we don't use it yet)
process.stdin.on("data", (chunk) => {
    input += chunk;
})

// THIS is the intentional STDIN boundary
process.stdin.on("end", () => {
    // Product output (STDOUT)
    process.stdout.write(
        "Git Gandalf Review\n(no analysis yet)\n"
    )

    // Explicit, clean exit
    process.exit(0);
})
