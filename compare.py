"""python compare.py R7.html test.jpg [--no-webgl]"""
import argparse
import pathlib
from playwright.sync_api import sync_playwright
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('reference', type=pathlib.Path)
parser.add_argument('photo', type=pathlib.Path)
parser.add_argument('--no-webgl', action='store_true')
args = parser.parse_args()
editor = pathlib.Path(__file__).parent / 'dist/editor/index.html'
with sync_playwright() as pw:
    flags = ['--disable-gpu'] if args.no_webgl else ['--enable-unsafe-swiftshader', '--use-angle=swiftshader']
    browser = pw.chromium.launch(args=flags)
    outputs = {}
    for name, path in [('web', args.reference), ('desktop', editor)]:
        page = browser.new_page(viewport={'width':1366,'height':710}, has_touch=name=='desktop')
        page.set_default_timeout(240000)
        page.goto(path.resolve().as_uri())
        page.set_input_files('#file', args.photo.resolve())
        page.wait_for_function('!busy')
        print(name, page.locator('#msg').inner_text())
        assert page.evaluate('!!img')
        for h in (0,50,100):
            page.evaluate('(h)=>{lamps[0].power=120;lamps[0].hard21=h;updateRig()}',h)
            with page.expect_download() as download:
                if name=='desktop':
                    page.keyboard.press('Control+s')
                else:
                    page.click('#save')
                page.select_option('#format17','png')
                page.click('#go17')
            data = download.value.path().read_bytes()
            page.wait_for_function('!busy')
            if name=='web':
                outputs[h]=data
            else:
                assert data==outputs[h], f'PNG mismatch at {h}'
                print(h, 'OK')
        page.close()
    assert len(set(outputs.values()))==3
    browser.close()
