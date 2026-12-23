const http=require('node:http');
const fs=require('node:fs');
const types={'.json':'application/json','.css':'text/css','.js':'text/javascript','.html':'text/html','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.ttf':'font/ttf','.txt':'text/plain'};
const {extname}=require('node:path');
http.createServer((req,res)=>{
  const path=req.url.split('?')[0];
  const file=path==='/'?'/index.html':path;
  const crawlerFile=path==='/sitemap.xml'||path==='/robots.txt';
  const allowed=crawlerFile||/^\/(?:index\.html|app\.js|style\.css|feed\.json|assets\/[\w-]+\.[a-z0-9]+)$/.test(file);
  const type=path==='/sitemap.xml'?'application/xml; charset=utf-8':types[extname(file)];
  if(!allowed||!type||!['HEAD','GET'].includes(req.method))return res.writeHead(404).end();
  if(file==='/feed.json')res.setHeader('Access-Control-Allow-Origin','https://dansus021.github.io');
  const headers={'Content-Type':type,'Cache-Control':file.startsWith('/assets/')?'public, max-age=86400':'no-cache',
    'X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin',
    'Content-Security-Policy':"default-src 'self'; object-src 'none'; frame-ancestors 'none'; base-uri 'none'; style-src 'self' 'unsafe-inline'; img-src 'self' https://i.ytimg.com; frame-src https://www.youtube-nocookie.com"};
  const stream=fs.createReadStream('site'+file);
  stream.on('error',()=>res.headersSent?res.destroy():res.writeHead(404).end());
  stream.once('open',()=>{res.writeHead(200,headers);stream.pipe(res)});
}).listen(8157,'127.0.0.1');
