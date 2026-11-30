"""
6-Stage System Building Pipeline Orchestrator for Antigravity `run_workflow`.

Flow:
  Planning -> Designing -> Developer -> QA -> Deployment -> Improvement
  with a stateful Manager Agent overseeing stage gates and bounded revision loops.

Args (passed via run_workflow Args):
  goal (str): Required. The user's task or feature request.
  max_revisions (int): Optional. Max automatic revision attempts per gate (default: 2).
  model (str): Optional. Model tier ("inherit", "flash_lite", "flash", "pro"). Default: "inherit".
  dry_run_note (str): Optional. Extra instruction context for isolated dry-run testing.
"""

import json
from pathlib import Path

# ---------------------------------------------------------------------------
# Configuration & Instruction Loading
# ---------------------------------------------------------------------------

STAGES = ["planning", "designing", "developer", "qa", "deployment", "improvement"]

AGENT_FILES = {
    "manager": "00-manager.md",
    "planning": "01-planner.md",
    "designing": "02-designer.md",
    "developer": "03-developer.md",
    "qa": "04-qa.md",
    "deployment": "05-deployment.md",
    "improvement": "06-improvement.md",
}

STAGE_ROLES = {
    "planning": "Planner Agent",
    "designing": "Designer Agent",
    "developer": "Developer Agent",
    "qa": "QA Agent",
    "deployment": "Deployment Agent",
    "improvement": "Improvement Agent",
}


def resolve_agents_dir() -> Path:
    """Locate .agents/agents in CWD first, falling back to primary workspace."""
    candidates = [Path.cwd() / ".agents" / "agents"]
    if WORKSPACES:
        candidates.append(Path(WORKSPACES[0]) / ".agents" / "agents")
    for path in candidates:
        if path.is_dir():
            return path
    raise FileNotFoundError(
        f"Could not find .agents/agents directory in {[str(c) for c in candidates]}"
    )


def load_instructions(agents_dir: Path) -> dict[str, str]:
    instructions = {}
    for key, filename in AGENT_FILES.items():
        file_path = agents_dir / filename
        if not file_path.is_file():
            raise FileNotFoundError(f"Missing agent instruction file: {file_path}")
        instructions[key] = file_path.read_text(encoding="utf-8")
    return instructions


# ---------------------------------------------------------------------------
# JSON Schemas for Structured Handoffs
# ---------------------------------------------------------------------------

MANAGER_SCHEMA = {
    "type": "object",
    "properties": {
        "decision": {"type": "string", "enum": ["approve", "revise", "escalate"]},
        "target_stage": {
            "type": "string",
            "enum": ["planning", "designing", "developer", "qa", "deployment", "improvement", "none"],
        },
        "reason": {"type": "string"},
        "feedback": {"type": "string"},
        "handoff_summary": {"type": "string"},
    },
    "required": ["decision", "target_stage", "reason", "feedback", "handoff_summary"],
}

PLANNER_SCHEMA = {
    "type": "object",
    "properties": {
        "requirements_summary": {"type": "string"},
        "tasks": {
            "type": "array",
            "items": {
                "type": "object",
                "properties": {
                    "id": {"type": "string"},
                    "title": {"type": "string"},
                    "description": {"type": "string"},
                    "dependencies": {"type": "array", "items": {"type": "string"}},
                },
                "required": ["id", "title", "description", "dependencies"],
            },
        },
        "acceptance_criteria": {"type": "array", "items": {"type": "string"}},
        "risks": {"type": "array", "items": {"type": "string"}},
    },
    "required": ["requirements_summary", "tasks", "acceptance_criteria", "risks"],
}

DESIGNER_SCHEMA = {
    "type": "object",
    "properties": {
        "ui_components": {
            "type": "array",
            "items": {
                "type": "object",
                "properties": {
                    "name": {"type": "string"},
                    "purpose": {"type": "string"},
                    "props_and_state": {"type": "string"},
                },
                "required": ["name", "purpose", "props_and_state"],
            },
        },
        "data_models": {
            "type": "array",
            "items": {
                "type": "object",
                "properties": {
                    "name": {"type": "string"},
                    "fields": {"type": "array", "items": {"type": "string"}},
                },
                "required": ["name", "fields"],
            },
        },
        "api_contracts": {
            "type": "array",
            "items": {
                "type": "object",
                "properties": {
                    "endpoint": {"type": "string"},
                    "request": {"type": "string"},
                    "response": {"type": "string"},
                },
                "required": ["endpoint", "request", "response"],
            },
        },
        "design_notes": {"type": "string"},
    },
    "required": ["ui_components", "data_models", "api_contracts", "design_notes"],
}

DEVELOPER_SCHEMA = {
    "type": "object",
    "properties": {
        "changed_files": {"type": "array", "items": {"type": "string"}},
        "implemented_features": {"type": "array", "items": {"type": "string"}},
        "build_status": {"type": "string", "enum": ["passed", "failed", "not_run"]},
        "verification_output": {"type": "string"},
        "notes_for_qa": {"type": "string"},
    },
    "required": [
        "changed_files",
        "implemented_features",
        "build_status",
        "verification_output",
        "notes_for_qa",
    ],
}

QA_SCHEMA = {
    "type": "object",
    "properties": {
        "passed": {"type": "boolean"},
        "checks_run": {
            "type": "array",
            "items": {
                "type": "object",
                "properties": {
                    "command": {"type": "string"},
                    "status": {"type": "string", "enum": ["passed", "failed"]},
                    "summary": {"type": "string"},
                },
                "required": ["command", "status", "summary"],
            },
        },
        "blocking_issues": {
            "type": "array",
            "items": {
                "type": "object",
                "properties": {
                    "id": {"type": "string"},
                    "severity": {"type": "string", "enum": ["critical", "high", "medium"]},
                    "location": {"type": "string"},
                    "description": {"type": "string"},
                    "reproduction": {"type": "string"},
                    "expected": {"type": "string"},
                },
                "required": [
                    "id",
                    "severity",
                    "location",
                    "description",
                    "reproduction",
                    "expected",
                ],
            },
        },
        "non_blocking_issues": {"type": "array", "items": {"type": "string"}},
        "summary": {"type": "string"},
    },
    "required": ["passed", "checks_run", "blocking_issues", "non_blocking_issues", "summary"],
}

DEPLOYMENT_SCHEMA = {
    "type": "object",
    "properties": {
        "ready_for_approval": {"type": "boolean"},
        "deployed": {"type": "boolean"},
        "deploy_config_status": {"type": "string"},
        "env_requirements": {
            "type": "array",
            "items": {
                "type": "object",
                "properties": {
                    "name": {"type": "string"},
                    "required": {"type": "boolean"},
                    "purpose": {"type": "string"},
                },
                "required": ["name", "required", "purpose"],
            },
        },
        "deployment_instructions": {"type": "array", "items": {"type": "string"}},
        "post_deploy_checks": {"type": "array", "items": {"type": "string"}},
    },
    "required": [
        "ready_for_approval",
        "deployed",
        "deploy_config_status",
        "env_requirements",
        "deployment_instructions",
        "post_deploy_checks",
    ],
}

IMPROVEMENT_SCHEMA = {
    "type": "object",
    "properties": {
        "retrospective": {"type": "string"},
        "bottlenecks": {"type": "array", "items": {"type": "string"}},
        "proposed_improvements": {
            "type": "array",
            "items": {
                "type": "object",
                "properties": {
                    "priority": {"type": "string", "enum": ["high", "medium", "low"]},
                    "area": {
                        "type": "string",
                        "enum": ["architecture", "testing", "ux", "security", "workflow"],
                    },
                    "proposal": {"type": "string"},
                },
                "required": ["priority", "area", "proposal"],
            },
        },
    },
    "required": ["retrospective", "bottlenecks", "proposed_improvements"],
}

STAGE_SCHEMAS = {
    "planning": PLANNER_SCHEMA,
    "designing": DESIGNER_SCHEMA,
    "developer": DEVELOPER_SCHEMA,
    "qa": QA_SCHEMA,
    "deployment": DEPLOYMENT_SCHEMA,
    "improvement": IMPROVEMENT_SCHEMA,
}


# ---------------------------------------------------------------------------
# Prompt Builders
# ---------------------------------------------------------------------------

def build_stage_prompt(
    stage: str,
    instructions: str,
    goal: str,
    outputs: dict,
    revision_feedback: str,
    qa_attempt: int,
    dry_run_note: str,
) -> str:
    parts = [
        instructions,
        "---",
        f"## Current Execution Context\n- Stage: `{stage}`\n- Working Directory: `{Path.cwd()}`\n- User Goal: {goal}",
    ]
    if dry_run_note:
        parts.append(f"## Test / Dry-Run Directive\n{dry_run_note}")

    if stage == "planning":
        pass
    elif stage == "designing":
        parts.append(f"## Approved Planner Output\n```json\n{json.dumps(outputs['planning'], indent=2)}\n```")
    elif stage == "developer":
        parts.append(f"## Approved Planner Output\n```json\n{json.dumps(outputs['planning'], indent=2)}\n```")
        parts.append(f"## Approved Designer Output\n```json\n{json.dumps(outputs['designing'], indent=2)}\n```")
        if "qa" in outputs and revision_feedback:
            parts.append(f"## Previous QA Report (Requires Fixes)\n```json\n{json.dumps(outputs['qa'], indent=2)}\n```")
    elif stage == "qa":
        parts.append(f"## QA Attempt: {qa_attempt}")
        parts.append(f"## Approved Planner Output\n```json\n{json.dumps(outputs['planning'], indent=2)}\n```")
        parts.append(f"## Approved Designer Output\n```json\n{json.dumps(outputs['designing'], indent=2)}\n```")
        parts.append(f"## Developer Output\n```json\n{json.dumps(outputs['developer'], indent=2)}\n```")
    elif stage == "deployment":
        parts.append(
            "## SAFETY REMINDER\nDo NOT run any live production deployment. Check readiness, config, env vars, and provide instructions only."
        )
        parts.append(f"## Developer Output\n```json\n{json.dumps(outputs['developer'], indent=2)}\n```")
        parts.append(f"## Approved QA Output\n```json\n{json.dumps(outputs['qa'], indent=2)}\n```")
    elif stage == "improvement":
        parts.append(f"## Full Pipeline Outputs\n```json\n{json.dumps(outputs, indent=2)}\n```")

    if revision_feedback:
        parts.append(f"## Manager Revision Feedback\n{revision_feedback}")

    parts.append("Return your result strictly matching the required JSON schema via `finish`.")
    return "\n\n".join(parts)


def build_manager_prompt(
    stage: str,
    goal: str,
    stage_output: dict,
    qa_revisions: int,
    max_revisions: int,
    stage_revisions: dict,
) -> str:
    extra_rules = ""
    if stage == "qa":
        passed = stage_output.get("passed", False)
        blocking = stage_output.get("blocking_issues", [])
        extra_rules = (
            f"\n- QA `passed`: {passed}, blocking_issues count: {len(blocking)}"
            f"\n- Current QA->Developer revision count: {qa_revisions} / {max_revisions}"
            "\n- If QA did not pass or has blocking issues:"
            "\n  - If qa_revisions < max_revisions: return decision='revise', target_stage='developer', with specific feedback."
            "\n  - If qa_revisions >= max_revisions: return decision='escalate', target_stage='none', summarizing unresolved issues."
        )
    elif stage == "deployment":
        extra_rules = (
            "\n- Verify Deployment Agent did NOT deploy to production (deployed must be false) "
            "and only prepared readiness checks, config validation, env vars, and instructions."
        )

    return (
        f"## Stage Gate Review: `{stage}`\n"
        f"- User Goal: {goal}\n"
        f"- Stage Revisions Used: {json.dumps(stage_revisions)}"
        f"{extra_rules}\n\n"
        f"### `{stage}` Output:\n```json\n{json.dumps(stage_output, indent=2)}\n```\n\n"
        "Evaluate this stage output and return your gate decision via `finish`."
    )


# ---------------------------------------------------------------------------
# Main Orchestration
# ---------------------------------------------------------------------------

async def run_pipeline():
    goal = str(args.get("goal", "")).strip()
    if not goal:
        raise ValueError("Missing required 'goal' in workflow Args.")

    max_revisions = int(args.get("max_revisions", 2))
    model = str(args.get("model", "inherit"))
    dry_run_note = str(args.get("dry_run_note", "")).strip()

    agents_dir = resolve_agents_dir()
    instructions = load_instructions(agents_dir)

    log(f"Pipeline started | CWD={Path.cwd()} | max_revisions={max_revisions} | model={model}")
    log(f"Goal: {goal}")
    log("Note: Per-agent token usage and API cost are not exposed by the run_workflow runtime.")

    manager = agent(instructions["manager"], role="Manager Agent", model=model)

    outputs = {}
    audit_log = []
    stage_revisions = {s: 0 for s in STAGES}
    qa_dev_revisions = 0
    pending_feedback = {s: "" for s in STAGES}

    idx = 0
    escalated = False
    escalation_reason = ""

    while idx < len(STAGES):
        stage = STAGES[idx]
        role = STAGE_ROLES[stage]
        attempt = qa_dev_revisions if stage == "qa" else stage_revisions[stage]

        phase(f"{stage.capitalize()} (attempt {attempt + 1})")
        log(f"[STAGE START] stage={stage} | agent={role} | attempt={attempt + 1}")

        prompt = build_stage_prompt(
            stage=stage,
            instructions=instructions[stage],
            goal=goal,
            outputs=outputs,
            revision_feedback=pending_feedback[stage],
            qa_attempt=qa_dev_revisions,
            dry_run_note=dry_run_note,
        )
        pending_feedback[stage] = ""

        try:
            stage_output = await agent(
                prompt,
                schema=STAGE_SCHEMAS[stage],
                role=f"{role} (attempt {attempt + 1})",
                model=model,
            )
        except Exception as exc:
            err_msg = f"Stage '{stage}' failed with error: {exc}"
            log(f"[ERROR] {err_msg}")
            audit_log.append({"stage": stage, "agent": role, "error": err_msg})
            escalated = True
            escalation_reason = err_msg
            break

        outputs[stage] = stage_output
        log(f"[STAGE OUTPUT] {stage}: {json.dumps(stage_output)}")

        # Manager Gate
        gate_prompt = build_manager_prompt(
            stage=stage,
            goal=goal,
            stage_output=stage_output,
            qa_revisions=qa_dev_revisions,
            max_revisions=max_revisions,
            stage_revisions=stage_revisions,
        )
        decision = await manager(gate_prompt, MANAGER_SCHEMA)
        log(
            f"[MANAGER GATE] stage={stage} | decision={decision['decision']} | "
            f"target={decision['target_stage']} | reason={decision['reason']}"
        )

        audit_log.append(
            {
                "stage": stage,
                "agent": role,
                "attempt": attempt + 1,
                "output": stage_output,
                "manager_decision": decision,
            }
        )

        # Enforce hard safety & retry bounds in orchestrator code as well
        if stage == "qa" and (not stage_output.get("passed", False) or stage_output.get("blocking_issues")):
            if qa_dev_revisions >= max_revisions:
                escalated = True
                escalation_reason = (
                    f"QA failed after {qa_dev_revisions} automatic Developer revision(s) "
                    f"(max_revisions={max_revisions}). Unresolved blocking issues remain."
                )
                log(f"[ESCALATION] {escalation_reason}")
                break
            qa_dev_revisions += 1
            pending_feedback["developer"] = (
                f"QA Revision #{qa_dev_revisions}/{max_revisions}: {decision['feedback'] or stage_output.get('summary', '')}"
            )
            log(f"[REVISION] Routing QA -> developer (attempt {qa_dev_revisions}/{max_revisions})")
            idx = STAGES.index("developer")
            continue

        if decision["decision"] == "approve":
            idx += 1
        elif decision["decision"] == "revise":
            target = decision["target_stage"]
            if target not in STAGES or STAGES.index(target) > idx:
                target = stage
            if stage_revisions[target] >= max_revisions:
                escalated = True
                escalation_reason = (
                    f"Revision limit ({max_revisions}) reached for stage '{target}'. "
                    f"Reason: {decision['reason']}"
                )
                log(f"[ESCALATION] {escalation_reason}")
                break
            stage_revisions[target] += 1
            if stage == "qa" and target == "developer":
                qa_dev_revisions += 1
            pending_feedback[target] = f"Manager Revision ({decision['reason']}): {decision['feedback']}"
            log(f"[REVISION] Routing {stage} -> {target} (revision {stage_revisions[target]}/{max_revisions})")
            idx = STAGES.index(target)
        else:  # escalate
            escalated = True
            escalation_reason = f"Manager escalated at stage '{stage}': {decision['reason']} | {decision['feedback']}"
            log(f"[ESCALATION] {escalation_reason}")
            break

    final_report = {
        "status": "escalated" if escalated else "completed",
        "escalation_reason": escalation_reason,
        "qa_dev_revisions_used": qa_dev_revisions,
        "max_revisions": max_revisions,
        "stage_revisions": stage_revisions,
        "outputs": outputs,
        "audit_log": audit_log,
        "token_usage_note": "Not exposed by run_workflow runtime.",
    }
    log(f"[PIPELINE FINISHED] status={final_report['status']}")
    print(json.dumps(final_report, indent=2))
    return final_report


await run_pipeline()
