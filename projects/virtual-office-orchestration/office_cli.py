"""Command-line interface for the local orchestration simulation."""
import argparse
import json
from pathlib import Path

import office_orchestrator as office


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--runs-dir", type=Path, default=office.DEFAULT_RUNS)
    commands = parser.add_subparsers(dest="command", required=True)
    start = commands.add_parser("start")
    start.add_argument("--input", type=Path, required=True)
    start.add_argument("--review-mode", choices=("clean", "repairable", "persistent"), default="clean")
    for name in ("show", "resume"):
        commands.add_parser(name).add_argument("run_id")
    decision = commands.add_parser("decide")
    decision.add_argument("run_id")
    decision.add_argument("--gate", required=True)
    decision.add_argument("--artifact", required=True)
    decision.add_argument("--destination", required=True)
    decision.add_argument("--decision", choices=("APPROVED", "DENIED"), required=True)
    decision.add_argument("--approver", required=True)
    decision.add_argument("--note", required=True)
    demo = commands.add_parser("demo")
    demo.add_argument("--review-mode", choices=("clean", "repairable", "persistent"), default="repairable")
    args = parser.parse_args()
    try:
        if args.command == "start":
            run = office.start(args.runs_dir, json.loads(args.input.read_text(encoding="utf-8-sig")), args.review_mode)
        elif args.command == "show":
            run = office.load(args.runs_dir, args.run_id)
        elif args.command == "resume":
            run = office.resume(args.runs_dir, args.run_id)
        elif args.command == "decide":
            run = office.decide(args.runs_dir, args.run_id, args.gate, args.artifact,
                                args.destination, args.decision, args.approver, args.note)
        else:
            fixture = json.loads(Path(__file__).with_name("example-request.json").read_text(encoding="utf-8"))
            run = office.start(args.runs_dir, fixture, args.review_mode)
            if run["state"] == "AWAITING_OWNER_APPROVAL" and run["gates"]["SCOPE"]["decision"] == "PENDING":
                for gate_id in ("SCOPE", "HANDOFF"):
                    item = run["gates"].get(gate_id)
                    if not item or item["decision"] != "PENDING":
                        break
                    run = office.decide(args.runs_dir, run["run_id"], gate_id, item["artifact"],
                                        item["destination"], "APPROVED", "Founder",
                                        "Fictional demo decision only")
                    run = office.resume(args.runs_dir, run["run_id"])
        print(json.dumps(run, indent=2, ensure_ascii=False))
    except (ValueError, OSError, KeyError) as exc:
        parser.exit(1, f"Error: {exc}\n")


if __name__ == "__main__":
    main()
