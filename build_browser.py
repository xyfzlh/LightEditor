"""Assemble the offline Light Editor browser edition with Python 3."""
from pathlib import Path
from hashlib import sha256

root = Path(__file__).resolve().parent
page = (root / "browser.html.part").read_bytes().replace(b"\r\n", b"\n")
page += b"".join((root / "models" / ("%02d.bin" % i)).read_bytes() for i in range(5))
if sha256(page).hexdigest() != "2bda96f68a6e2e3c0592f9d30286998b8aeb2e6c5e99de38e62a62d4026f8756":
    raise SystemExit("Unexpected source or model checksum. Check the release files.")
target = root / "LightEditor001_Multi.html"
target.write_bytes(page)
print(target)
