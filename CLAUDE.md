# Multi-Agent Code Review System

## Overview
This project demonstrates autonomous multi-agent workflows in Claude Code. Multiple specialized agents work in parallel to review code from different perspectives.

## Architecture

### Agents (`.claude/agents/`)
- **style-checker** - Code style, formatting, naming conventions
- **security-scanner** - OWASP Top 10 vulnerabilities
- **test-validator** - Test coverage and quality

### Skills (`.claude/skills/`)
- **code-review** - Orchestrates parallel agent execution

### Commands (`.claude/commands/`)
- **/review** - Trigger full code review workflow

## Workflow

```
User triggers /review
        │
        ▼
┌───────────────────────────────────────┐
│     PARALLEL AGENT EXECUTION          │
├───────────┬───────────┬───────────────┤
│  style-   │ security- │    test-      │
│  checker  │  scanner  │  validator    │
└─────┬─────┴─────┬─────┴───────┬───────┘
      │           │             │
      ▼           ▼             ▼
   style.md   security.md   tests.md
      │           │             │
      └───────────┴─────────────┘
                  │
                  ▼
         FINAL.md (synthesized)
```

## Usage

```bash
# Run full code review on a directory
/review src/

# Review specific files
/review src/api/auth.ts src/utils/helpers.ts

# Review current branch changes
/review
```

## Output
All review outputs are saved to `.claude/review-output/`:
- `style.md` - Style checker findings
- `security.md` - Security scan results
- `tests.md` - Test validation report
- `FINAL.md` - Synthesized final report

## Important Guidelines

1. **ALWAYS run agents in parallel** when tasks are independent
2. **Use file-based communication** - agents write to files, not context
3. **Each agent has its own context window** - prevents token overflow
4. **Subagents cannot spawn subagents** - orchestrate from main conversation

## Extending This System

To add a new agent:
1. Create `.claude/agents/your-agent.md`
2. Define its role, tools, and output format
3. Update the orchestration skill to include it
4. Update this documentation
