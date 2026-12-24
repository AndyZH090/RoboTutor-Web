"""Build a fresh Pages tree with the same URLs and lighter archive poster fallbacks."""
from pathlib import Path
import shutil
import subprocess
import sys


def stage(destination):
    files = subprocess.check_output(["git", "ls-files", "--stage", "-z"]).decode()
    blobs = {}
    for record in files.split("\0"):
        if not record:
            continue
        entry, path = record.split("\t", 1)
        mode, oid, stage_number = entry.split()
        if path.startswith(".github/"):
            continue
        if stage_number != "0" or mode not in {"100644", "100755"}:
            raise ValueError(f"Unexpected index entry for {path}")
        blobs[path] = oid

    # The archive already uses the preview versions of these posters. Keep the
    # fallback URLs live too. New or edited assets default to the original file.
    substitutes = {}
    for row in Path(".github/poster-previews.tsv").read_text().splitlines():
        poster, preview, original_oid = row.split("\t")
        if not poster.endswith("/poster.webp"):
            raise ValueError(f"Unexpected poster mapping for {poster}")
        if not preview.endswith(".webp"):
            continue  # Preserve the original when the player switched to a JPEG.
        if blobs.get(poster) == original_oid and preview in blobs:
            substitutes[poster] = preview

    destination.mkdir()
    size = 0
    for path in blobs:
        source = Path(substitutes.get(path, path))
        target = destination / path
        target.parent.mkdir(exist_ok=True, parents=True)
        with source.open("rb") as src, target.open("xb") as dst:
            shutil.copyfileobj(src, dst)
        size += target.stat().st_size
    print(f"{len(blobs)} URLs, {len(substitutes)} archive previews, {size:,} bytes")
    if size >= 1024**3:
        raise ValueError("Pages bundle is too large")


if __name__ == "__main__":
    stage(Path(sys.argv[1]))
