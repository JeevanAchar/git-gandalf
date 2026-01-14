🧙 Git Gandalf

A deterministic, local Git pre-commit reviewer built using raw Unix primitives.

Git Gandalf reads the staged git diff via STDIN, applies progressively smarter checks, and decides whether a commit is allowed using exit codes.

No frameworks.
No magic.
Just explicit boundaries and predictable behavior.

🎯 Design Philosophy

STDIN → STDOUT → Exit Code is the only contract

Shell scripts stay tiny and dumb

All decision-making lives in Node

Fail closed on unsafe or ambiguous input

Each capability is unlocked one ticket at a time

🏗 Architecture
git commit
↓
.git/hooks/pre-commit (shell — wiring only)
↓
git diff --cached
↓
node gitgandalf.js (authority)
↓
exit code (0 / 1)
↓
commit allowed / blocked

✅ Progress Summary
Ticket 1 — Node Entry Point

Initialized Node project

Created single execution boundary (gitgandalf.js)

Reads input from STDIN

Writes output to STDOUT

Exits deterministically with valid exit codes

No git / fs / env access

Ticket 2 — Raw Git Hook Wiring

Initialized git repository

Created .git/hooks/pre-commit

Hook:

Gets staged diff

Pipes diff to Node

Exits with Node’s exit code

No frameworks (no Husky, no tooling)

Ticket 3 — Diff Intake + Guardrails

Streamed diff ingestion

Normalized line endings (\r\n, \r → \n)

Enforced 10 MB hard size limit

Early failure on oversized diffs (fail closed)

Friendly handling of empty diffs

🧠 Current Implementation (Post Ticket 3)
#!/usr/bin/env node

let input = "";
let inputSize = 0;

const MAX_DIFF_SIZE = 10 _ 1024 _ 1024; // 10 MB

process.stdin.setEncoding("utf8");

process.stdin.on("data", (chunk) => {
const normalizedChunk = chunk.replace(/\r\n|\r/g, "\n");
inputSize += normalizedChunk.length;

if (inputSize > MAX_DIFF_SIZE) {
process.stdout.write(
"Git Gandalf Review\n" +
"Diff too large to process safely. Commit blocked.\n"
);
process.exit(1);
}

input += normalizedChunk;
});

process.stdin.on("end", () => {
if (inputSize === 0) {
process.stdout.write(
"Git Gandalf Review\n" +
"No staged changes detected. Skipping analysis.\n"
);
process.exit(0);
}

process.stdout.write(
"Git Gandalf Review\n" +
"(no analysis yet)\n"
);

process.exit(0);
});

🚧 Next: Ticket 4 — Diff Metadata Extraction

Goal:

Convert raw diff text into structural metadata

Count files, added lines, removed lines

Detect added / modified / deleted / renamed files

Ignore binary diffs

No language or semantic understanding

Example internal shape:

{
"files_changed": 2,
"files": ["auth/login.js", "db/user.sql"],
"lines_added": 42,
"lines_removed": 12
}

🔒 Invariants (Do Not Break)

STDIN boundary

Exit code authority

Shell contains no business logic

Fail closed on unsafe input

📌 Resume Point

Implementation is complete up to Ticket 3.
Next work starts at Ticket 4 (metadata extraction).
