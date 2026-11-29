# Prompt-only study condition (#1262)

The `next/` app defaults to code-enforced checks. A dedicated study build can
disable the handlers' authorship/level checks while keeping exactly the same
instructions, tool descriptions, schemas and assistance levels. There is no URL
switch or writer-facing control. This is independent of L0/L1/L2, not a new level.

From `next/` in PowerShell:

```powershell
$env:VITE_MINDMAP_STUDY_CHECKS_OFF='true'
npm run build
Remove-Item Env:VITE_MINDMAP_STUDY_CHECKS_OFF
```

For local study development, use `npm run dev` instead of `npm run build` with
the same environment variable. Only the exact string `true` disables checks.
For the enforced condition, leave the variable unset and rebuild/restart Vite.
Do not deploy the prompt-only artifact as the normal app. Use separate browser
profiles/origins and fresh sessions for conditions; do not mix saved study data.

Before each real tool call in the prompt-only condition, the loop runs the same
handler with checks on against a cloned pre-call session. Its proposal ID callback
does not advance the real counter. The actual handler then runs with checks off.
Argument validation, valid references, duplicate/cycle protections, the real
refusal budget, turn cap and writer acceptance of pending proposals still apply.
Silent refusals do not consume that budget or alter the actual result.

Each attempted tool call appends to `session.studyToolAudit`:

- `turn`, `callId`, `tool`: identify the call.
- `args`: original JSON argument string, including malformed input if any.
- `wouldRefuse`: whether the checked execution refused.
- `reason`: exact checked refusal, or `null` for a checked pass.

Unknown tools, malformed JSON and exhausted-budget calls are logged as refusals
too; distinguish these from authorship-rule refusals when analyzing the study.
The audit is saved locally with the existing session and survives reload and
writer edits. It is never put into model input/history, chat, map labels or map
Markdown export. There is no new server logging, telemetry or automatic upload.

For researcher collection before **New session** clears local data, read the
existing browser local-storage entry `mindmap-next:session:v1` and retain its
`studyToolAudit` array with the study's condition/session identifier. It includes
tool arguments that may contain writer text; handle it with the study's consent
and data-retention process. Save failures still use the existing unsaved warning.

Interpretation: these are the checked handler's decisions on the actual
prompt-only trajectory, not a simulated alternate conversation with enforcement.
Existing checks-off handler behavior (including provenance labels) is unchanged.
No real-model compliance rate or user-study outcome is established by unit tests.

Next owner: Nhyira / reviewer. Reasoning level: medium. Immediate next action:
review the local diff and validation, then confirm publication if desired.
Blocker/approval: card #1262 requires Nhyira's OK before push or PR; study deployment
and participant data collection remain separate decisions.
