"""Provider-neutral draft contract and a deterministic local implementation."""
from dataclasses import asdict, dataclass
from typing import Protocol


@dataclass(frozen=True)
class Section:
    title: str
    content: str


@dataclass(frozen=True)
class DraftRequest:
    title: str
    objective: str
    sections: tuple[Section, ...]
    acceptance_criteria: tuple[str, ...]

    @classmethod
    def from_mapping(cls, request):
        return cls(request["title"], request["objective"],
                   tuple(Section(s["title"], s["content"]) for s in request["deliverable_sections"]),
                   tuple(request["acceptance_criteria"]))


@dataclass(frozen=True)
class ProviderInfo:
    provider: str
    mode: str
    model: str | None = None
    input_tokens: int | None = None
    output_tokens: int | None = None


@dataclass(frozen=True)
class DraftResult:
    content: str
    provenance: ProviderInfo

    def metadata(self):
        return asdict(self.provenance)


class DraftProvider(Protocol):
    def generate(self, request: DraftRequest) -> DraftResult:
        """Return a draft and its observed provider metadata."""
        ...


class DeterministicDraftProvider:
    """Local fixture adapter. Omission simulates a review failure in tests."""

    def __init__(self, omit_criteria=False):
        self.omit_criteria = omit_criteria

    def generate(self, request: DraftRequest) -> DraftResult:
        criteria = "" if self.omit_criteria else "\n".join("- " + c for c in request.acceptance_criteria)
        sections = "\n\n".join(f"### {s.title}\n{s.content}" for s in request.sections)
        content = (f"# {request.title}\n\n## Objective\n{request.objective}\n\n"
                   f"## Proposed sections\n{sections}\n\n## Acceptance criteria\n{criteria}\n")
        return DraftResult(content, ProviderInfo(provider="local-deterministic", mode="offline-fixture"))
