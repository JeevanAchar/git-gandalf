#!/usr/bin/env node

let input = "";
let inputSize = 0;

const MAX_DIFF_SIZE = 10 * 1024 * 1024; // 10 MB

// Explicitly read from STDIN
process.stdin.setEncoding("utf-8");

// Collect all incoming data (even though we don't use it yet)
process.stdin.on("data", (chunk) => {
    // Normalize line endings (\r\n, \r → \n)
    const normalizedChunk = chunk.replace(/\r\n|\r/g, "\n");

    inputSize += normalizedChunk.length;

    // Fail closed on absurdly large diffs
    if (inputSize > MAX_DIFF_SIZE) {
        process.stdout.write(
            "Git Gandalf Review\n" +
            "Diff too large to process safely. Commit blocked.\n"
        );
        process.exit(1);
    }

    input += normalizedChunk;
})

// THIS is the intentional STDIN boundary
process.stdin.on("end", () => {
    // Empty diff (no staged changes)
    if (inputSize === 0) {
        process.stdout.write(
            "Git Gandalf Review\n" +
            "No staged changes detected. Skipping analysis.\n"
        );
        process.exit(0);
    }

    // Placeholder for future analysis
    process.stdout.write(
        "Git Gandalf Review\n" +
        "(no analysis yet)\n"
    );

    process.exit(0);
});

console.log(input, "input")
// Just adding a new changes
// New changes
