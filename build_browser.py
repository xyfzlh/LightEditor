"""Assemble the offline Light Editor browser edition with Python 3."""
from pathlib import Path
from hashlib import sha256

root = Path(__file__).resolve().parent
page = (root / "browser.html.part").read_bytes().replace(b"\r\n", b"\n")
page += b"".join((root / "models" / ("%02d.bin" % i)).read_bytes() for i in range(5))
if sha256(page).hexdigest() != "111b447822f837901ff88c20fe91e8b54603101eb7d38aebc86f4333c1472492":
    raise SystemExit("Unexpected source or model checksum. Check the release files.")
target = root / "LightEditor-CMOS.html"
target.write_bytes(page)
print(target)
