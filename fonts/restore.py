"""Restore two split font files and check all assets. Requires Python 3.8+."""
from pathlib import Path
from hashlib import sha256
import argparse
import json

ROOT = Path(__file__).resolve().parent


def verify(path, data, entry):
    if len(data) != entry["bytes"] or sha256(data).hexdigest() != entry["sha256"]:
        raise ValueError(f"Checksum mismatch in {path}")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Verify without writing")
    args = parser.parse_args()
    catalog = json.loads((ROOT / "catalog.json").read_text(encoding="utf-8"))
    count = 0
    for family in catalog["families"]:
        folder = ROOT / family["group"] / family["id"]
        for item in family["faces"] + family["notices"]:
            path = folder / item["name"]
            if item.get("parts") and (not path.exists() or any((folder / p).exists() for p in item["parts"])):
                raw = b"".join((folder / part).read_bytes() for part in item["parts"])
                verify(path, raw, item)
                if not (path.exists() or args.check):
                    with path.open("xb") as stream:
                        stream.write(raw)
                    print("Restored", path.relative_to(ROOT))
                if not path.exists():
                    count += 1
                    continue
            verify(path, path.read_bytes(), item)
            count += 1
    print(f"Verified {count} files across {len(catalog['families'])} font families.")


if __name__ == "__main__":
    main()
