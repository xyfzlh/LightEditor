from pathlib import Path
from hashlib import sha256
from gzip import decompress
from base64 import b64encode
from json import JSONDecoder
import re

root = Path(__file__).resolve().parent
html = (root / "index.html").read_text(encoding="utf-8")
manifest = JSONDecoder().raw_decode(re.search(r"const partsWeb=(.+)", html)[1])[0]
checksums = JSONDecoder().raw_decode(re.search(r"const runtimeHashesWeb=(.+)", html)[1])[0]
blocks = []
for asset, (size, parts) in manifest.items():
    pieces = []
    for key, length in parts:
        data = (root / "runtime11" / (key + ".bin")).read_bytes()
        if len(data) != length or sha256(data).hexdigest() != checksums[key]:
            raise ValueError("Invalid runtime chunk: " + key)
        pieces.append(data)
    packed = b"".join(pieces)
    if len(decompress(packed)) != size:
        raise ValueError("Invalid asset size: " + asset)
    blocks.append(f'<script type="application/octet-stream" id="gpu7-offline-{asset}">' +
                  b64encode(packed).decode("ascii") + "</script>")
html = html.replace("</html>", "\n".join(blocks) + "</html>", 1)
out = root / "dist" / "LightEditor-Offline.html"
out.parent.mkdir(exist_ok=True)
out.write_bytes(html.encode("utf-8"))
print(out, out.stat().st_size)
