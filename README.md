# Multi-Agent Code Review

A demo of autonomous multi-agent workflows in Claude Code. Three specialized agents run in parallel to review code from different angles and produce a synthesized final report.

## How It Works

Three agents run in parallel, each writing its findings to a separate file:

| Agent | Focus |
|---|---|
| `style-checker` | Code style, formatting, naming conventions |
| `security-scanner` | OWASP Top 10 vulnerabilities, trust boundaries |
| `test-validator` | Test coverage, quality, edge cases |

An orchestrator skill (`code-review`) launches all three in parallel, then synthesizes their outputs into a final report.

## Usage

Inside Claude Code, trigger a review with the `/review` command:

```
# Review a directory
/review src/

# Review specific files
/review src/api/auth.ts src/utils/helpers.ts

# Review current branch changes
/review
```

## Output

All results are saved to `.claude/review-output/`:

- `style.md` — Style checker findings
- `security.md` — Security scan results
- `tests.md` — Test validation report
- `FINAL.md` — Synthesized report across all three

## Tech Stack

- TypeScript
- Node.js / Express
- Jest
- Claude Code multi-agent SDK (`.claude/agents/`, `.claude/skills/`)

## Extending

To add a new review agent:

1. Create `.claude/agents/your-agent.md` with its role and output format
2. Update `.claude/skills/code-review` to include it in the parallel execution
