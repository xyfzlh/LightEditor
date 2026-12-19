from pathlib import Path
from hashlib import sha256
root=Path(__file__).resolve().parent
html=(root/'index.html').read_bytes()
packed=b''.join((root/'models'/f'0{i}.bin').read_bytes() for i in range(5))
assets=packed[:35050867]
assert assets.count(b'</script>')==4
if sha256(assets).hexdigest() != 'dd3ebd0b4902909842319ea6993ac72065690ae0ad8a8e968304a1d2d597f06c':
    raise ValueError('Invalid segmentation assets')
guide=packed[35050867:-7]
if sha256(guide).hexdigest() != 'fea6263bba78e4317ce2ff4747032cc66ce916dbf20898b9e436392bfbf3f489':
    raise ValueError('Invalid geometry assets')
assets+=guide
anchor=b"<script>\n'use strict';"
html=html.replace(b'\r\n',b'\n')
assert html.count(anchor)==1
html=html.replace(anchor,assets+b'\n'+anchor)
html=html.replace(b'<link rel="manifest" href="manifest.webmanifest">',b'')
html=html.replace(b"if('serviceWorker'in navigator)" ,b"if(location.protocol!=='file:'&&'serviceWorker'in navigator)")
out=root/'dist'/'LightEditor-Offline.html'
out.parent.mkdir(exist_ok=True)
out.write_bytes(html)
print(out,out.stat().st_size)
