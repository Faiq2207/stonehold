import sys,asyncio,base64,json
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    br=await p.chromium.launch(args=['--allow-file-access-from-files','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for part,w,h in [('land',3200,1800),('board',3000,1660)]:
      pg=await br.new_page(viewport={'width':800,'height':600});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
      await pg.goto(f'file:///home/claude/r3d/rterrain.html?p={part}&w={w}&h={h}');await pg.wait_for_function('window.OUT',timeout=600000)
      d=await pg.evaluate('window.OUT');open(f'out/terr_{part}.png','wb').write(base64.b64decode(d['url'].split(',')[1]));del d['url'];json.dump(d,open(f'out/terr_{part}.json','w'));print(part,d,errs[:3],flush=True);await pg.close()
    await br.close()
asyncio.run(main())
