import json, math
RK = {'Amazonas':'아마존강','Amur':'아무르강','Heilong Jiang':'헤이룽강(아무르강)','Chang Jiang':'창장강(양쯔강)','Yangtze':'창장강(양쯔강)','Huang':'황허강','Mekong':'메콩강','Lancang':'란창강(메콩강 상류)',
'Ganges':'갠지스강','Brahmaputra':'브라마푸트라강','Indus':'인더스강','Euphrates':'유프라테스강','Al Furat':'유프라테스강','Firat':'유프라테스강','Tigris':'티그리스강','Dicle':'티그리스강',
'Nile':'나일강','El Bahr el Abyad':'백나일강','El Bahr el Azraq':'청나일강','Albert Nile':'나일강','Victoria Nile':'나일강','Bahr el Jebel':'나일강','Congo':'콩고강','Niger':'니제르강','Zambezi':'잠베지강','Orange':'오렌지강',
'Mississippi':'미시시피강','Missouri':'미주리강','Ohio':'오하이오강','Columbia':'컬럼비아강','Rio Grande':'리오그란데강','Mackenzie':'매켄지강','Yukon':'유콘강','St. Lawrence':'세인트로렌스강','Colorado':'콜로라도강',
'Paraná':'파라나강','Orinoco':'오리노코강','Madeira':'마데이라강','Negro':'네그루강','Danube':'다뉴브강','Donau':'다뉴브강','Rhine':'라인강','Rhein':'라인강','Rhin':'라인강','Volga':'볼가강','Seine':'센강','Dnipro':'드니프로강','Dnepre':'드니프로강','Oder':'오데르강',
'Ob':'오비강','Yenisey':'예니세이강','Lena':'레나강','Irtysh':'이르티시강','Ertis':'이르티시강','Ayeyarwady':'에야워디강','Salween':'살윈강','Murray':'머리강','Darling':'달링강','Ural':'우랄강','Kolyma':'콜리마강','Xi':'시장강',
'Tumen':'두만강','Yalu':'압록강','Han':'한강','Namhan':'남한강','Nakdong':'낙동강','Thames':'템스강','Loire':'루아르강','Tagus':'타호강','Elbe':'엘베강','Po':'포강','Jordan':'요르단강','Okavango':'오카방고강','Senegal':'세네갈강','Sénégal':'세네갈강'}
KRB=(122,32,132,44)
def inb(c,b): return b[0]<c[0]<b[2] and b[1]<c[1]<b[3]
def dp(pts,eps):
    if len(pts)<3: return pts
    a,b=pts[0],pts[-1]; dx,dy=b[0]-a[0],b[1]-a[1]; L=math.hypot(dx,dy) or 1e-9
    i,dm=0,0
    for k in range(1,len(pts)-1):
        d=abs(dy*pts[k][0]-dx*pts[k][1]+b[0]*a[1]-b[1]*a[0])/L
        if d>dm: i,dm=k,d
    if dm>eps: return dp(pts[:i+1],eps)[:-1]+dp(pts[i:],eps)
    return [a,b]
R=lambda v: round(v,3)
# rivers
rv=[]
for f in json.load(open('ne_10m_rivers_lake_centerlines.geojson'))['features']:
    p=f['properties']; g=f['geometry']
    if not g or p['featurecla']!='River': continue
    lines=[g['coordinates']] if g['type']=='LineString' else g['coordinates']
    kr=any(inb(c,KRB) for l in lines for c in l)
    if p['scalerank']>6 and not kr: continue
    eps=0.01 if kr else (0.04 if p['scalerank']<=4 else 0.06)
    for l in lines:
        s=dp(l,eps)
        if len(s)<2: continue
        rv.append([int(p['scalerank']), RK.get(p['name'] or '',''), [[R(c[0]),R(c[1])] for c in s]])
# places
pl=[]
for f in json.load(open('ne_10m_populated_places.geojson'))['features']:
    p=f['properties']; kr=p['ADM0NAME'] in ('South Korea','North Korea')
    if p['SCALERANK']>4 and not kr: continue
    nm=p['NAME_KO'] or p['NAME']
    pl.append([R(p['LONGITUDE']),R(p['LATITUDE']),nm,p['SCALERANK'],1 if p['ADM0CAP'] else 0])
pl.sort(key=lambda x:x[3])
# peaks
pk=[]
for f in json.load(open('ne_10m_geography_regions_elevation_points.geojson'))['features']:
    p=f['properties']
    if p['scalerank']>5 or not p.get('name_ko'): continue
    c=f['geometry']['coordinates']; pk.append([R(c[0]),R(c[1]),p['name_ko'],int(p['elevation'] or 0),p['scalerank']])
# lakes
lk=[]
for f in json.load(open('ne_50m_lakes.geojson'))['features']:
    p=f['properties']; g=f['geometry']
    polys=[g['coordinates']] if g['type']=='Polygon' else g['coordinates']
    out=[]
    for poly in polys:
        r0=poly[0]; h=len(r0)//2; ring=dp(r0[:h+1],0.03)[:-1]+dp(r0[h:],0.03)
        if len(ring)>=4: out.append([[R(c[0]),R(c[1])] for c in ring])
    if out: lk.append([int(p.get('scalerank') or 9), p.get('name_ko') or '', out])
muni=json.load(open('skorea_municipalities_topo_simple.json'))
js='window.GEO_DETAIL='+json.dumps({'rivers':rv,'places':pl,'peaks':pk,'lakes':lk,'muni':muni},ensure_ascii=False,separators=(',',':'))+';\n'
open('/home/user/ffhfddbhj/hs-prep/geo/data/detail.js','w').write(js)
print(len(rv),len(pl),len(pk),len(lk),len(js)//1024,'KB')
