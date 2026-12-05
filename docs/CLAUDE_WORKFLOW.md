# Building with Claude on GitHub

Claude (via `anthropics/claude-code-action`) builds features from GitHub issues and fixes them from PR comments. You write the issue and review the result; Claude writes the code; CI checks it; a preview deploy lets you try it on a phone.

```
issue ──(add `claude` label)──▶ Claude works on branch claude/issue-N
                                   │
                          "Create PR" link in its comment
                                   ▼
                     PR ──▶ CI (lint · types · tests · build)
                       ├──▶ Claude review (inline comments)
                       └──▶ preview deploy (open on your iPhone)
                                   │
            "@claude fix …" in a PR comment ◀── you review
                                   │
                              you merge ──▶ production deploy
```

## One-time setup (repo admin)

1. ✅ **Claude GitHub App + secret** — done with `/install-github-app` (Dec 2026). The secret is `CLAUDE_CODE_OAUTH_TOKEN`, a token tied to one person's Claude subscription, so every run counts against **that person's** plan limits. If that person leaves or hits their limits: run `claude setup-token` on another account and replace the secret, or switch to an `ANTHROPIC_API_KEY` (pay per use; see the comment in `claude.yml`).
2. **Create the label** `claude` (Issues → Labels → New label).
3. **Protect `main`**: require a pull request and the `CI / check` status before merging. (On a private repo this needs GitHub Pro/Team or a public repo; otherwise just agree as a team to always merge through PRs.)
4. **Connect hosting** for preview deploys (see "Hosting" below).
5. Collaborators who should be able to trigger Claude need **write access** to the repo.

If you re-run `/install-github-app` later, choose *Skip workflow update (configure secrets only)* so it doesn't overwrite `claude.yml`.

## Day to day

1. **Open an issue** with the *Feature or screen* template. Keep it to one screen or one behaviour. Good acceptance criteria are the biggest quality lever.
2. **Add the `claude` label** when it's ready. Claude replies on the issue with a progress checklist, works for a few minutes, and ends with a link to create the PR.
3. **Create the PR** from that link. CI and the Claude review start automatically, and the host posts a preview URL.
4. **Try the preview** on your phone. Ask for changes in a PR comment starting with `@claude` (for a specific line, leave a review comment on it). Claude pushes fixes to the same PR. Wait for its reply before asking again.
5. **Merge** when CI is green and it looks right on the device.

Tips
- Small issues finish faster, cost less and are easier to review. If a run stops half-way (it has a turn limit), split the issue.
- Say *where* to look: "§3.3 of docs/spec.md, prototype `hourChartSVG()`".
- Claude cannot approve or merge PRs, and only pushes to its own branch or the PR's branch.
- You can ask questions without asking for code: "@claude how does the below-baseline rule handle a new collar?"

## Hosting (decide once)

| | Vercel Hobby (free) | Cloudflare Workers (free) |
|---|---|---|
| Next.js support | native | needs an adapter (vinext / OpenNext) |
| Preview URL per PR | yes | yes (turn on preview builds in Workers Builds) |
| Private repo + commits from Claude or teammates | **blocked** — only the account owner's commits deploy | check when setting up |
| Public repo | works for everyone | works |
| Terms | personal, non-commercial use | — |

Simplest path: make the repo public and use Vercel Hobby. If the repo must stay private, use Cloudflare or a paid Vercel plan.

## Files involved

- `.github/workflows/claude.yml` — responds to the `claude` label and `@claude` mentions
- `.github/workflows/claude-code-review.yml` — reviews each PR when it opens and on every new push (to save plan usage, remove `synchronize` from its triggers)
- `.github/workflows/ci.yml` — lint, typecheck, tests, build
- `CLAUDE.md` — project rules Claude reads every run; keep it short and current
- `docs/spec.md` — what to build; update it when the vets decide something
- `docs/reference/` — wireframe frames, prototype screenshots and the prototype itself
