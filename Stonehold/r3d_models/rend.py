import sys,asyncio,base64,json
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    br=await p.chromium.launch(args=['--allow-file-access-from-files','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=await br.new_page(viewport={'width':1000,'height':1000})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else None)
    for job in sys.argv[1:]:
      b,t=(job.split(':')+['1'])[:2]
      await pg.goto(f'file:///home/claude/r3d/render.html?b={b}&t={t}')
      await pg.wait_for_function('window.OUT',timeout=300000)
      d=await pg.evaluate('window.OUT');name=f'{b}_{t}'
      open(f'/home/claude/r3d/out/{name}.png','wb').write(base64.b64decode(d['url'].split(',')[1]));json.dump(d['dia'],open(f'/home/claude/r3d/out/{name}.json','w'));print('ok',name,flush=True)
    print(errs[:5]);await br.close()
asyncio.run(main())
