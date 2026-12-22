"""Hourly public RSS sync. Run from the Pi's private deployment directory."""
import concurrent.futures, datetime as dt, email.utils, fcntl, html, json, os, re
import sys, urllib.parse, urllib.request, xml.etree.ElementTree as ET
from pathlib import Path

BASE = Path.cwd()
STATE = BASE/'state'
PUBLIC = BASE/'site'/'feed.json'
AI = 'https://dab-curator.kelompokseni.workers.dev/curate'
CHANNEL = 'UC4jXKzurnTYkkW-FKMudPzw'
SOURCES = [
    ('ANTARA', 'https://www.antaranews.com/rss/terkini.xml'),
    ('Good News Network', 'https://www.goodnewsnetwork.org/feed/'),
    ('NASA', 'https://www.nasa.gov/feed/'),
    ('ANTARA', 'https://www.antaranews.com/rss/top-news.xml'),

]
TOPICS = {'Satwa','Bumi','Sains','Kebaikan','Inspirasi'}
RISK = re.compile(r'\b(?:tewas|kanker|korban|trauma|perang|pemilu|presiden|militer|politik|meninggal|bencana|kebakaran|banjir|gemp[a]|penyakit|pasien|terapi|obat|investasi|saham|medis|kesehatan|penjara|teroris|bom|dokter|kecelakaan|polisi|pembunuhan|pelecehan|kekerasan|kriminal|diduga|berencana|anggaran|cancer|health|disease|therapy|patient|treatment|war|killed|death|died|disaster|murder|police|crime|study suggests|in history|outbreak|clinical|medical|abuse|gun|protest|tsunami|disease|drug|cholesterol|menyembuhkan|penelitian awal)\b', re.I)
GOOD = re.compile(r'berhasil|beasiswa|relawan|donasi|gratis|restorasi|konservasi|prestasi|juara|penghargaan|menang |temukan|penemuan|lepasliar|dilepas|pulih|menanam|selamatkan|bantuan|rehabilitasi|terbarukan|panen|daur ulang|lindungi|inovasi|membantu|pelestarian|energi bersih|gotong royong|disabilitas|sekolah|pendidikan|satwa|tukik|langka',re.I)

def log(*args):
    print(*args,flush=True)

def clean(value):
    return ' '.join(re.sub(r'<[^>]*>', ' ', html.unescape(value or '')).split())

def load(path, fallback):
    return json.loads(path.read_text()) if path.exists() else fallback

def write(path, data):
    tmp=path.with_suffix('.tmp')
    tmp.write_text(json.dumps(data, ensure_ascii=False))
    os.replace(tmp,path)

def request(url,data=None):
    headers={'User-Agent':'DuniaAdaBaiknya/1.0 (+https://duniaadabaiknya.com/)'}
    if data is not None:
        assert url in (AI,AI.replace('/curate','/publish'))
        headers.update({'Content-Type':'application/json','Authorization':'Bearer '+(BASE/'private/ai.key').read_text().strip()})
    req=urllib.request.Request(url, data, headers)
    with urllib.request.urlopen(req,timeout=35 if data else 14) as resp:
        return resp.read(2_500_000)

def feed(url):
    raw=request(url)
    if b'<!DOCTYPE' in raw[:1000].upper(): raise ValueError('Unexpected XML format')
    return ET.fromstring(raw)

def youtube():
    tree=feed('https://www.youtube.com/feeds/videos.xml?channel_id='+CHANNEL)
    if tree.findtext('{*}channelId') not in (CHANNEL,CHANNEL[2:]):raise ValueError('Wrong channel')
    result=[]
    for e in tree.findall('{*}entry'):
        link=e.find('{*}link[@rel="alternate"]')
        if link is None:continue
        m=re.fullmatch(r'https://www.youtube.com/shorts/([A-Za-z0-9_-]{11})',link.get('href',''))
        title=clean(e.findtext('{*}title'))[:120]
        if m and title and e.findtext('{*}channelId')==CHANNEL:
            result.append([m[1],title])
    if not result:raise ValueError('No Shorts')
    return result

def candidates(source):
    name, url=source
    items=[]
    for e in feed(url).findall('./channel/item')[:50]:
        link=e.findtext('link','').strip()
        if not link.startswith('https://'+urllib.parse.urlsplit(url).netloc+'/'):continue
        try:
            date=email.utils.parsedate_to_datetime(e.findtext('pubDate')).astimezone(dt.timezone.utc)
        except (ValueError,TypeError):continue
        if not 0 <= (now-date).total_seconds() <= 7*86400:continue
        title=clean(e.findtext('title'))[:150]
        desc=clean(e.findtext('description'))[:205]
        if not title or RISK.search(title+' '+desc):continue
        if name=='ANTARA' and not GOOD.search(title+' '+desc):continue
        if name=='NASA' and not re.search(r'first|launch|discover|reveals|science|student|milestone|breakthrough|image|detect|new view',title,re.I):continue
        items.append(dict(url=link.split('?')[0],source=name,original=title,desc=desc,published=date.isoformat()))
    return items

def similar(a,b):
    words=lambda t:set(re.findall(r'\w{4,}',t.lower()))-{'yang','dengan','dari','untuk','setelah','dalam','berhasil','this','with','from','their','that'}
    x,y=words(a),words(b)
    return a.casefold()==b.casefold() or len(x&y)/max(1,min(len(x),len(y)))>=.68

def acceptable(row,item):
    if not isinstance(row,dict) or type(row.get('score')) is not int or not 85<=row['score']<=100:return False
    if row.get('topic') not in TOPICS:return False
    title,text=row.get('title'),row.get('text')
    if not isinstance(title,str) or not isinstance(text,str) or len(title.split())<5 or not 18<=len(title)<=98 or not 30<=len(text)<=250:return False
    output=title+' '+text
    if RISK.search(output) or re.search(r'[<>{}]|https?:|www\.|[\r\n]',output,re.I):return False
    return set(re.findall(r'\d+',output))<=set(re.findall(r'\d+',item['original']+' '+item['desc']))

def update():
    state=load(STATE/'sync.json',{'seen':[],'news':[],'videos':[]})
    if state.get('day')!=now.date().isoformat():
        state.update(day=now.date().isoformat(),calls=0,count=0)
    def save():
        write(STATE/'sync.json',state)
    with concurrent.futures.ThreadPoolExecutor(max_workers=5) as pool:
        tasks={pool.submit(candidates,s):s for s in SOURCES}
        try:
            latest=youtube()
            known=dict(latest)
            state['videos']=latest+[v for v in state['videos'] if v[0] not in known]
            state['shortsChecked']=now.isoformat()
            log('Shorts feed',len(latest),'cached',len(state['videos']))
        except Exception as e:log('Shorts unavailable',str(e)[:100])
        pending=[]
        for task,source in tasks.items():
            try:
                rows=task.result()
                log(source[1],len(rows))
                pending.extend(rows)
            except Exception as e:log('RSS unavailable',source[0],str(e)[:100])
    save()
    chosen=[]
    for item in sorted(pending,key=lambda i:i['published'],reverse=True):
        if item['url'] in state['seen'] or any(similar(item['original'],s['original']) for s in chosen+state['news']):continue
        if sum(s['source']==item['source'] for s in chosen)>=4:continue
        chosen.append(item)
        if len(chosen)==4:break
    # Reserve each attempt before using AI. A failed response never clears good stories.
    failed=False
    for candidate in chosen:
        if state['calls']>=48 or state['count']>=10:break
        payload=json.dumps([dict(i=0,title=candidate['original'],description=candidate['desc'])],ensure_ascii=False).encode()
        if len(payload)>1100:continue
        state['calls']+=1
        save()
        try:
            rows=json.loads(request(AI,payload))['items']
            if not isinstance(rows,list):raise ValueError('AI schema')
            for row in rows[:1]:
                if state['count']>=10:break
                n=row.get('i') if isinstance(row,dict) else None
                if type(n) is not int or n!=0:continue
                item=candidate
                if isinstance(row.get('text'),str) and row['text'] and row['text'][-1].isalnum():
                    row['text']+='.'
                if not acceptable(row,item):continue
                if any(s['url']==item['url'] or similar(row['title'],s['title']) for s in state['news']):continue
                state['news'].append({k:v for k,v in item.items() if k!='desc'}|{k:row[k] for k in ['title','text','topic']})
                state['count']+=1
                log('Added',row['title'])
            state['seen']=(state['seen']+[candidate['url']])[-1500:]
            state['newsChecked']=now.isoformat()
        except Exception as e:
            log('Curator unavailable',str(e)[:120]);failed=True;break
    corrections=load(STATE/'corrections.json',{})
    for article in state['news']:
        override=corrections.get(article['url'],{})
        article.update({k:v for k,v in override.items() if k in ('title','text','topic')})
    state['news']=sorted(state['news'],key=lambda x:x['published'],reverse=True)[:80]
    save()
    data={k:state.get(k) for k in ('shortsChecked','newsChecked','videos')}
    data['news']=[{k:v for k,v in s.items() if k!='original'} for s in state['news'] if not corrections.get(s['url'],{}).get('hide')]
    if data['videos'] or data['news']:
        write(PUBLIC,data)
        request(AI.replace('/curate','/publish'),json.dumps(data,ensure_ascii=False).encode())
    log('Published feed',len(data['news']),'articles. Daily calls',state['calls'],'articles',state['count'])
    if failed:sys.exit(1)

if __name__=='__main__':
    now=dt.datetime.now(dt.timezone.utc)
    with (STATE/'update.lock').open('w') as lock:
        fcntl.flock(lock,fcntl.LOCK_EX|fcntl.LOCK_NB)
        update()
