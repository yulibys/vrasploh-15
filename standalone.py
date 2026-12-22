from pathlib import Path
import re,base64,json
dist=Path('dist')
s=(dist/'index.html').read_text()
def embed(f,mime):return 'data:'+mime+';base64,'+base64.b64encode(f.read_bytes()).decode()
css=next((dist/'assets').glob('*.css')).read_text()
for f in (dist/'fonts').glob('*.ttf'):css=css.replace('/fonts/'+f.name,embed(f,'font/ttf'))
js=next((dist/'assets').glob('*.js')).read_text()
assets={p.stem:embed(p,'image/webp') for p in (dist/'photos').glob('*.webp')}
assert len(assets)==29
s=s.replace('src="/photos/keys.webp"', 'src="'+assets['keys']+'"')
js,n=re.subn(r'"/photos/"\+(\w+)\+"\.webp"',r'window.embeddedPhotos[\1]',js)
assert n==1
s=re.sub('<script [^>]+></script>','',s)
s=re.sub('<link [^>]*stylesheet[^>]*>',lambda m:'<style>'+css+'</style>',s)
s=s.replace('</body>','<script>window.embeddedPhotos='+json.dumps(assets)+'</script><script type="module">'+js.replace('</script','<\\/script')+'</script></body>')
s=s.replace('<body>','<body><script>window.panoramaSource="'+embed(dist/'video/restaurant.mp4','video/mp4')+'";window.gloveDoorSource="'+embed(dist/'video/glove-door.mp4','video/mp4')+'"</script>')
Path('../vrasploh-ux.html').write_text(s)
