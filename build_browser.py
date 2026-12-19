"""Assemble the offline Light Editor browser edition with Python 3."""
from pathlib import Path
from hashlib import sha256

root = Path(__file__).resolve().parent
page = (root / "browser.html.part").read_bytes().replace(b"\r\n", b"\n")
page += b"".join((root / "models" / ("%02d.bin" % i)).read_bytes() for i in range(5))
if sha256(page).hexdigest() != "cd3e8adba0576560bfc1f1e081aa5c95765d3952ee912942bc6bd81b75042d39":
    raise SystemExit("Unexpected source or model checksum. Check the release files.")
target = root / "LightEditor-Volume.html"
target.write_bytes(page)
print(target)
