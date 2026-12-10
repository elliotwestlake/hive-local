"""Bring requirements_test.txt's pins in line with its pytest-homeassistant-custom-component.

That package pins one Home Assistant version; every other pin in the file is set to what that
HA version's requirements_all.txt pins. Run from the repo root; prints the HA version.
"""

from __future__ import annotations

import json
import re
import sys
import urllib.request
from pathlib import Path

FILE = Path("requirements_test.txt")
PHCC = "pytest-homeassistant-custom-component"
PIN = re.compile(r"^([A-Za-z0-9._-]+)==(\S+)", re.M)


def fetch(url: str) -> str:
    with urllib.request.urlopen(url, timeout=30) as reply:
        return reply.read().decode()


def norm(name: str) -> str:
    return re.sub(r"[-_.]+", "-", name).lower()


def main() -> int:
    text = FILE.read_text()
    pins = {norm(m[1]): m[2] for m in PIN.finditer(text)}
    phcc = pins[PHCC]
    info = json.loads(fetch(f"https://pypi.org/pypi/{PHCC}/{phcc}/json"))["info"]
    ha = next(
        r.split("==", 1)[1].split(";")[0].strip()
        for r in info["requires_dist"]
        if norm(r.split("==", 1)[0]) == "homeassistant"
    )
    tag = f"https://raw.githubusercontent.com/home-assistant/core/{ha}/"
    wanted = {
        norm(m[1]): m[2]
        for source in ("requirements_all.txt", "homeassistant/package_constraints.txt")
        for m in PIN.finditer(fetch(tag + source))
    }

    missing = []

    def repin(m: re.Match[str]) -> str:
        name = norm(m[1])
        if name == PHCC:
            return m[0]
        if name not in wanted:
            missing.append(m[1])
            return m[0]
        return f"{m[1]}=={wanted[name]}"

    text = PIN.sub(repin, text)
    text = re.sub(r"\(\d+\.\d+\.\d+ = HA [\d.]+,", f"({phcc} = HA {ha},", text)
    FILE.write_text(text)
    for name in missing:
        print(f"::warning::{name} isn't pinned by Home Assistant {ha}; left as it was")
    print(ha)
    return 0


if __name__ == "__main__":
    sys.exit(main())
