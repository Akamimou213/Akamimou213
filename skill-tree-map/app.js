{
const $=id=>document.getElementById(id), TAU=Math.PI*2, PI=Math.PI;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const fmt=n=>n.toLocaleString('en-US'), clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), mix=(a,b,t)=>a+(b-a)*t;
const rnd=i=>{const x=Math.sin(i*127.1+11.7)*43758.5453;return x-Math.floor(x)};
const LEVEL=['','Beginner','Intermediate','Advanced','Expert'];
const SRC={'youtube.com':'YouTube','github.com':'GitHub','arxiv.org':'arXiv','x.com':'X','developer.mozilla.org':'MDN','huggingface.co':'Hugging Face'};
const LOOK={'ag-401':'freelanc','ad-301':'shopify'};
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cv=$('stage'), g=cv.getContext('2d');
const sprite=new Image(); sprite.src='icons.png';

let T, D=[], S={}, W=0, H=0, side=0, stageW=0, stageH=0;
let st={lens:'skills',disc:null,skill:null,focus:0,tool:null,cat:'All',type:'All',level:0,text:'',limit:40,pin:null};
let home0={x:0,y:0,R:200}, cam={x:0,y:0,R:200,rot:0,b2:0,b3:0,tl:0,tr:0}, spin=0, tspin=0, mouse=null, hover=null, hits=[], drag=null, ready=false;
let done; try{done=new Set(JSON.parse(localStorage.getItem('skillmap.done')||'[]'))}catch{done=new Set()}
const save=()=>{try{localStorage.setItem('skillmap.done',JSON.stringify([...done]))}catch{}};

const host=u=>{try{return new URL(u).hostname.replace(/^www\./,'')}catch{return ''}};
const srcName=u=>{const h=host(u);return SRC[h]||h};
function ico(dom,label){
  const i=T.icons[dom];
  if(i==null)return `<span class="ico no">${esc((label||dom||'?')[0].toUpperCase())}</span>`;
  return `<span class="ico" style="background-size:${T.cols*34}px ${T.rows*34}px;background-position:-${i%T.cols*34}px -${(i/T.cols|0)*34}px"></span>`;
}

/* Resources load one discipline at a time */
const jobs={};
function load(d){
  return jobs[d.id]??=fetch('data/'+d.id+'.json').then(r=>{if(!r.ok)throw Error(r.status);return r.json()}).then(rows=>{
    d.skills.forEach(s=>s.res=[]);
    rows.forEach(r=>d.skills[r[0]].res.push({title:r[1],type:r[2],find:(r[1]+' '+r[5]).toLowerCase(),level:r[3],top:r[4],author:r[5],url:r[6]}));
  }).catch(e=>{delete jobs[d.id];throw e});
}

/* ---------- state ---------- */
function go(p,push=true){
  Object.assign(st,p); hover=null; $('tip').hidden=true;
  if(push){const h=st.lens==='tools'?'tools':st.skill?.id||st.disc?.id||'map';if(location.hash.slice(1)!==h)location.hash=h}
  ui(); measure();
}
const openDisc=(d,focus=0)=>go({lens:'skills',disc:d,skill:null,focus,tool:null});
function openSkill(s,pin=null){
  go({lens:'skills',disc:s.disc,skill:s,focus:s.i,tool:null,type:'All',level:0,text:'',limit:40,pin});
  if(!s.res&&s.n)load(s.disc).then(()=>st.skill===s&&ui(),()=>{if(st.skill===s)$('list').innerHTML='<p>These resources did not load.</p><button class="more" id="retry">Try again</button>'});
}
const home=()=>go({lens:'skills',disc:null,skill:null,tool:null});
function back(){
  if(st.tool)go({tool:null}); else if(st.skill)go({skill:null}); else if(st.disc)home();
}
function route(){
  const h=location.hash.slice(1), d=D.find(d=>d.id===h);
  if(h==='tools'){if(st.lens!=='tools')go({lens:'tools',disc:null,skill:null,tool:null},false)}
  else if(S[h]){if(st.skill!==S[h])openSkill(S[h])}
  else if(d){if(st.disc!==d||st.skill)go({lens:'skills',disc:d,skill:null,focus:0,tool:null},false)}
  else if(st.disc||st.lens==='tools')go({lens:'skills',disc:null,skill:null,tool:null},false);
}

/* ---------- panels ---------- */
function ui(){
  const {disc:d,skill:s,tool:t}=st, tools=st.lens==='tools', deep=!!(d||t);
  document.body.classList.toggle('deep',deep);
  $('tabs').hidden=!!d; $('crumb').hidden=!d; $('back').hidden=!deep; $('intro').hidden=$('stats').hidden=deep||tools;
  $('chips').hidden=tools||deep; $('cats').hidden=!tools; $('side').hidden=!deep;
  $('tabSkills').setAttribute('aria-pressed',!tools); $('tabTools').setAttribute('aria-pressed',tools);
  if(d)$('crumb').innerHTML=`<button data-home>Map</button><i>/</i>${s?`<button data-disc="${d.id}">${esc(d.name)}</button><i>/</i>${esc(s.title)}`:esc(d.name)}`;
  const known=T.skills.filter(x=>done.has(x.id)).length;
  $('stats').innerHTML=[['disciplines',D.length],['skills',T.skills.length],['resources',fmt(T.total)],['learned',known],['est. tuition value','$'+fmt(T.tuition)]].map(x=>`<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join('');
  $('cats').innerHTML=['All',...new Set(T.tools.map(x=>x.category))].map(c=>`<button data-cat="${esc(c)}" aria-pressed="${c===st.cat}">${c==='All'?`All (${T.tools.length})`:esc(c)}</button>`).join('');
  $('side').style.setProperty('--c',d?d.color:'#17181a');
  if(t)toolPanel(t); else if(s)skillPanel(s); else if(d)discPanel(d);
}
const pill=d=>`<button data-disc="${d.id}"><b style="background:${d.color}"></b>${esc(d.name)}</button>`;
const toolCard=t=>`<div class="res"><button class="card" data-tool="${esc(t.id)}">${ico(t.domain,t.name)}<span>${esc(t.name)}<small>${esc(t.kind)}</small></span><em>${esc(t.badge)}</em></button></div>`;
function discPanel(d){
  const k=d.skills.filter(s=>done.has(s.id)).length, all=k===d.skills.length;
  const tl=T.tools.filter(t=>t.disciplines.includes(d.id));
  $('body').innerHTML=`<h2><b style="background:${d.color}"></b>${esc(d.name)}</h2><p><b>${k} of ${d.skills.length}</b> learned, <b>${fmt(d.n)}</b> free materials</p><p>${esc(d.summary)}</p>
  <h3>Skills</h3>${d.skills.map(s=>`<div class="item"><input type="checkbox" id="k-${s.id}" data-done="${s.id}" aria-label="Learned ${esc(s.title)}" ${done.has(s.id)?'checked':''}><button data-skill="${s.id}">${esc(s.title)}<small>${fmt(s.n)} materials</small></button></div>`).join('')}
  <h3>Connected disciplines</h3><div class="pills">${d.links.map(i=>pill(D.find(x=>x.id===i))).join('')}</div>
  ${tl.length?`<h3>Tools for ${esc(d.name)}</h3><div style="padding-top:10px">${tl.map(toolCard).join('')}</div>`:''}`;
  $('body').scrollTop=0;
  $('foot').innerHTML=`<button data-all="${all?0:1}">${all?'Clear all':`Mark all ${d.skills.length} learned`}</button>`;
}
function skillPanel(s){
  const types=s.res?['All',...new Set(s.res.map(r=>r.type))]:[];
  $('body').innerHTML=`<h2>${esc(s.title)}</h2><p><b>${fmt(s.n)} free materials</b></p><p>${esc(s.desc)}</p>
  ${s.n&&s.res?`<input id="filter" type="search" placeholder="Filter ${fmt(s.n)} materials" aria-label="Filter materials"><div class="pills f" id="types">${types.map(t=>`<button data-type="${esc(t)}" aria-pressed="${t===st.type}">${esc(t)}</button>`).join('')}</div><div class="pills f" id="levels">${LEVEL.map((l,i)=>`<button data-level="${i}" aria-pressed="${i===st.level}">${l||'Any level'}</button>`).join('')}</div>`:''}<div id="list"></div>`;
  if($('filter'))$('filter').value=st.text;
  $('foot').innerHTML=`<button data-mark="${s.id}">${done.has(s.id)?'Learned. Undo':'Mark as learned'}</button>`;
  $('body').scrollTop=0; list();
}
function list(){
  const s=st.skill; if(!s.n){$('list').innerHTML='<p>The original site lists no materials for this skill yet. Search the whole map for related ones.</p><button class="more" data-look="'+esc(LOOK[s.id]||s.disc.name)+'">Search related materials</button>';return}
  if(!s.res){$('list').innerHTML='<p>Loading materials…</p>';return}
  const q=st.text.toLowerCase();
  let r=s.res.filter(r=>(st.type==='All'||r.type===st.type)&&(!st.level||r.level===st.level)&&(!q||(r.title+' '+r.author+' '+r.url).toLowerCase().includes(q)));
  if(st.pin&&r.includes(st.pin))r=[st.pin,...r.filter(x=>x!==st.pin)];
  $('list').innerHTML=r.slice(0,st.limit).map(x=>`<div class="res${x===st.pin?' on':''}"><input type="checkbox" data-done="${esc(x.url)}" aria-label="Done: ${esc(x.title)}" ${done.has(x.url)?'checked':''}><a class="card" href="${esc(x.url)}" target="_blank" rel="noopener">${ico(host(x.url))}<span>${esc(x.title)}<small>${esc(x.author||srcName(x.url))}, ${LEVEL[x.level]}</small></span><em>${esc(x.type)}</em></a></div>`).join('')
   +(r.length>st.limit?`<button class="more" id="more">Show more (${fmt(r.length-st.limit)} left)</button>`:'')+(r.length?'':'<p>Nothing matches. Clear a filter to see more.</p>');
}
function toolPanel(t){
  $('body').innerHTML=`<h2>${ico(t.domain,t.name)}${esc(t.name)}</h2><p><b>${esc(t.kind)}</b>, ${esc(t.badge)}</p><p>${esc(t.desc)}</p><a class="go" href="${esc(t.url)}" target="_blank" rel="noopener">Open ${esc(host(t.url))}</a>
  <h3>Used in</h3><div class="pills">${t.disciplines.map(i=>D.find(x=>x.id===i)).filter(Boolean).map(pill).join('')}</div>`;
  $('foot').innerHTML='';
}

/* ---------- layout ---------- */
function measure(){
  W=innerWidth;H=innerHeight;const dpr=Math.min(devicePixelRatio||1,2);
  if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr)}
  g.setTransform(dpr,0,0,dpr,0,0);
  const open=!!(st.disc||st.tool), sheet=W<=640;
  side=sheet?0:W>1100?424:W>860?360:Math.min(330,W*.47);
  $('side').style.setProperty('--side',side+'px');
  if(sheet)home0={x:W/2,y:(H-166)/2,R:Math.max(70,Math.min((W-56)/2,(H-330)/2))};
  else if(H<700){const R=Math.max(80,Math.min((H-84)/2.42,(W-590)/2.23)),e=R*1.115+140;home0={x:Math.min(Math.max(W/2,300+e),W-e),y:H/2+4,R}}
  else home0={x:W/2,y:H*(W>1100?.505:.45),R:Math.min(H*.338,(W-(W>800?330:290))/2)};
  stageW=open?W-side:W; stageH=open&&sheet?H*.42:H;
}
/* Angles: the open discipline and its focused skill get more room */
function layout(){
  const w=D.map(d=>1+d.o*1.7), tot=w.reduce((a,b)=>a+b), step=TAU/tot; let a=-PI/2;
  D.forEach((d,i)=>{
    const span=w[i]*step; d.a=a+span/2; const use=span*.7;
    const sw=d.skills.map(s=>1+s.f*4), st_=sw.reduce((x,y)=>x+y); let b=d.a-use/2;
    d.skills.forEach((s,j)=>{s.w=sw[j]/st_*use;s.a=b+s.w/2;b+=s.w});
    d.span=span; a+=span;
  });
}
const near=(t,c)=>t+Math.round((c-t)/TAU)*TAU;

/* ---------- drawing ---------- */
const P=(r,a)=>[cam.x+Math.cos(a)*r,cam.y+Math.sin(a)*r];
function txt(s,x,y,font,col,al='center'){g.font=font+' Inter,sans-serif';g.fillStyle=col;g.textAlign=al;g.textBaseline='middle';g.fillText(s,x,y)}
function wrap(s,font,max){g.font=font+' Inter,sans-serif';const o=[];let l='';for(const w of s.split(' ')){if(l&&g.measureText(l+' '+w).width>max){o.push(l);l=w}else l=l?l+' '+w:w}o.push(l);return o}
function cut(s,font,max){g.font=font+' Inter,sans-serif';if(g.measureText(s).width<=max)return s;while(s&&g.measureText(s+'…').width>max)s=s.slice(0,-1);return s.trimEnd()+'…'}
function circle(x,y,r,fill,stroke){g.beginPath();g.arc(x,y,Math.max(0,r),0,TAU);if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.stroke()}}
function icon(t,x,y,r){
  const i=T.icons[t.domain]; circle(x,y,r,'#fff');
  if(i==null||!sprite.complete||!sprite.naturalWidth)return txt(t.name[0],x,y,`600 ${r}px`,'#17181a');
  g.save();g.beginPath();g.arc(x,y,r,0,TAU);g.clip();const k=r*.98;g.drawImage(sprite,i%T.cols*64,(i/T.cols|0)*64,64,64,x-k,y-k,k*2,k*2);g.restore();
}
function arcText(s,r,a,span,col,size){
  g.font=size+"px 'JetBrains Mono',monospace";g.fillStyle=col;g.textAlign='center';g.textBaseline='middle';
  const cw=g.measureText('M').width/r, n=Math.min(s.length,Math.floor(span*.8/cw)), flip=Math.sin(a)>.25; s=s.slice(0,n);
  for(let i=0;i<n;i++){const t=a+(i-(n-1)/2)*cw*(flip?-1:1),[x,y]=P(r,t);g.save();g.translate(x,y);g.rotate(t+(flip?-PI/2:PI/2));g.fillText(s[i],0,0);g.restore()}
}
function link(a,b){const [x1,y1]=a.p,[x2,y2]=b.p,k=.72;return[x1,y1,mix(x1,cam.x,k),mix(y1,cam.y,k),mix(x2,cam.x,k),mix(y2,cam.y,k),x2,y2]}
const bez=(c,t)=>{const u=1-t,a=u*u*u,b=3*u*u*t,d=3*u*t*t,e=t*t*t;return[a*c[0]+b*c[2]+d*c[4]+e*c[6],a*c[1]+b*c[3]+d*c[5]+e*c[7]]};

function wheel(now,al){
  const R=cam.R,b=cam.b2,rn=R*mix(.454,.5,b);
  g.globalAlpha=al; g.lineWidth=1; circle(cam.x,cam.y,R,null,'#d4d2c9');
  if(b<.98){g.globalAlpha=al*(1-b);circle(cam.x,cam.y,rn,null,'#e6e3da');g.strokeStyle='#b5b2a8';g.beginPath();g.moveTo(cam.x-5,cam.y);g.lineTo(cam.x+5,cam.y);g.moveTo(cam.x,cam.y-5);g.lineTo(cam.x,cam.y+5);g.stroke()}
  if(b>.02){g.globalAlpha=al*b*.7;g.strokeStyle='#dedbd1';g.beginPath();g.moveTo(0,cam.y);g.lineTo(stageW,cam.y);g.moveTo(cam.x-rn,0);g.lineTo(cam.x-rn,stageH);g.stroke()}
  D.forEach(d=>d.p=P(rn,d.a+cam.rot));
  const hot=hover?.d||null;
  for(const [i,[x,y]] of T.links.entries()){
    const c=link(x,y), on=x.o>.5||y.o>.5||hot===x||hot===y;
    g.globalAlpha=al*(on?1:mix(1,.25,b))*(hot&&!on?.35:1);g.strokeStyle=on?'#4b4c4e':'#cdcac0';g.lineWidth=on?1.2:.9;
    g.beginPath();g.moveTo(c[0],c[1]);g.bezierCurveTo(...c.slice(2));g.stroke();
    if(!still&&b<.5&&i%4===0){ // coloured pulse
      const t=(now/5200+i*.37)%1.4; if(t<1){g.strokeStyle=x.color;g.lineWidth=1.6;g.globalAlpha=al*(1-b*2)*Math.sin(t*PI);g.beginPath();for(let k=0;k<=8;k++){const q=bez(c,clamp(t-.1+k*.0125,0,1));k?g.lineTo(...q):g.moveTo(...q)}g.stroke()}
    }
  }
  for(const d of D){
    const fade=mix(1,mix(.28,1,d.o),b)*(hot&&hot!==d?.45:1);
    for(const s of d.skills){
      const a=s.a+cam.rot,r0=R*.63,r1=R*(.63+.29*s.len),c=Math.cos(a),n=Math.sin(a);
      g.globalAlpha=al*fade*.55;g.strokeStyle='#c9c6bc';g.lineWidth=.8;
      const q0=d.p,[qx,qy]=P(R*.55,a),[ex,ey]=P(r0,a),[mx,my]=P(R*.52,d.a+cam.rot);
      g.beginPath();g.moveTo(...q0);g.bezierCurveTo(mx,my,qx,qy,ex,ey);g.stroke();
      const f=s.f;
      if(f<.98){g.globalAlpha=al*fade*(1-f)*.62;g.strokeStyle=d.color;g.lineWidth=clamp(s.w*R*.72*.62,2,R*.034);g.setLineDash([R*.0042,R*.0052]);g.beginPath();g.moveTo(cam.x+c*r0,cam.y+n*r0);g.lineTo(cam.x+c*r1,cam.y+n*r1);g.stroke();g.setLineDash([])}
      if(f>.02){ // focused skill opens into a grid of dots, one per material up to the grid's size
        const cols=26,rows=Math.max(6,Math.round(s.w*R*.78/(R*.0115))),N=Math.min(s.n,cols*rows),z=R*.0068;
        for(let k=0;k<cols*rows;k++){
          if(rnd(k)*cols*rows>=N)continue;
          const rr=mix(R*.66,R*.945,(k%cols)/(cols-1)),aa=a+((Math.floor(k/cols)+.5)/rows-.5)*s.w*.94,[x,y]=P(rr,aa);
          g.globalAlpha=al*f*[.28,.5,.8][rnd(k+999)*3|0];g.fillStyle=rnd(k+555)<.1?d.color:'#55565a';g.fillRect(x-z/2,y-z/2,z,z);
        }
      }
      if(b>.6&&d.o>.6)hits.push({x:P(R*.79,a)[0],y:P(R*.79,a)[1],r:Math.max(12,s.w*R*.4),s,d});
    }
    // node
    const [x,y]=d.p,nr=R*mix(.03,mix(.028,.034,d.o),b)*(hot===d?1.25:1);
    g.globalAlpha=al; circle(x,y,nr+2,'#f8f6f0'); circle(x,y,nr,b>.5&&d.o<.5&&hot!==d?'#cfcdc6':d.color);
    if(d.o>.05){g.globalAlpha=al*d.o*.5;g.lineWidth=1.2;circle(x,y,nr*1.45,null,d.color)}
    hits.push({x,y,r:nr*1.5+4,d});
    if(b<.98){
      const an=d.a+cam.rot; g.globalAlpha=al*(1-b)*(hot&&hot!==d?.4:1);
      if(R>150)arcText(d.ring,R*1.028,an,d.span,'#77756e',clamp(R*.026,6,9));
      if(W>640){
        const [lx,ly]=P(R*1.115+6,an),c=Math.cos(an),m=clamp(c/.34,-1,1)/2,fs=clamp(R*.041,10,13),n=d.skills.filter(s=>done.has(s.id)).length;
        for(const [t,f,col,dy] of[[d.name,`500 ${fs}px`,'#33332f',-.55],[`${n}/${d.skills.length} · ${fmt(d.n)}${R>190?' materials':''}`,`400 ${fs*.8}px`,'#75736c',.6]]){g.font=f+' Inter,sans-serif';txt(t,lx+g.measureText(t).width*m,ly+fs*dy,f,col)}
      }
    }
    if(d.o>.5&&b>.5&&stageW>520){g.globalAlpha=al*(b-.5)*2;const [px,py]=d.p;const ls=wrap(d.name,'600 14px',130);ls.forEach((l,i)=>txt(l,Math.min(px,stageW-62),py+nr*1.5+16+i*17,'600 14px','#17181a'))}
  }
  const s=st.disc?.skills[st.focus];
  if(s&&b>.5){
    const x=cam.x-R*1.0, y=cam.y; g.globalAlpha=al*(b-.5)*2*s.f; g.strokeStyle=s.disc.color;g.lineWidth=2;
    g.beginPath();g.moveTo(x+8,y-13);g.lineTo(x,y-13);g.lineTo(x,y+13);g.lineTo(x+8,y+13);g.stroke();
    const fs=stageW<520?13:15,ls=wrap(s.title,`600 ${fs}px`,Math.max(90,x-24));
    txt(fmt(s.n)+' materials',x-12,y-9-(ls.length-1)*9,'400 13px','#5d5c57','right');ls.forEach((l,i)=>txt(l,x-12,y+9+(i-(ls.length-1)/2)*18,`600 ${fs}px`,'#17181a','right'));
    hits.push({x:x-70,y,r:40,s,d:s.disc});
  }
}

function sideTools(now,al){
  if(W<1180||H<700||al<.02)return;
  const L=T.tools.filter(t=>t.orbit);
  for(const sd of[-1,1]){
    const A=L.filter(t=>t.side===sd),r=W*.352,cy=H*.44;
    g.globalAlpha=al*.8;g.setLineDash([1,6]);g.strokeStyle='#c4c1b6';g.lineWidth=1;g.beginPath();const m=sd>0?0:PI;g.arc(W/2,cy,r,m-.56,m+.56);g.stroke();g.setLineDash([]);
    A.forEach((t,i)=>{
      const u=((i+.5)/A.length+(still?0:now/90000))%1,a=m+sd*mix(-.54,.54,u),x=W/2+Math.cos(a)*r,y=cy+Math.sin(a)*r;
      g.globalAlpha=al*clamp(Math.min(u,1-u)*7,0,1);icon(t,x,y,hover?.t===t?19:16);txt(t.name,x+sd*26,y,'500 11px','#5d5c57',sd>0?'left':'right');hits.push({x,y,r:20,t});
    });
  }
}
function rings(al){
  const cx=mix(W/2,stageW/2,1),cy=stageH*(W>640||st.tool?.475:.46),R=Math.min(stageH*.4,stageW/2-22,H*.4);
  g.lineWidth=1;g.globalAlpha=al;circle(cx,cy,R,null,'#dedbd1');circle(cx,cy,R*.27,null,'#dedbd1');
  g.strokeStyle='#c9c6bc';g.beginPath();for(let i=0;i<72;i++){const a=i/72*TAU,k=i%6?4:8;g.moveTo(cx+Math.cos(a)*R,cy+Math.sin(a)*R);g.lineTo(cx+Math.cos(a)*(R-k),cy+Math.sin(a)*(R-k))}g.stroke();
  const vis=T.tools.filter(t=>st.cat==='All'||t.category===st.cat);
  if(R>150){txt('AI stack',cx,cy-9,`300 ${R*.075}px`,'#17181a');txt(st.cat==='All'?`${T.tools.length} tools`:`${vis.length} in ${st.cat}`,cx,cy+R*.05,'400 11px','#5d5c57')}
  [1,2,3].forEach((tier,k)=>{
    const A=T.tools.filter(t=>t.tier===tier),r=R*[.43,.685,.92][k],z=R*[.048,.038,.032][k];
    g.globalAlpha=al;circle(cx,cy,r,null,'#e6e3da');
    A.forEach((t,i)=>{const a=-PI/2+i/A.length*TAU+cam.tr*(k%2?-1:1)*(1-k*.2),x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r,on=vis.includes(t);
      g.globalAlpha=al*(on?1:.13);const h=hover?.t===t||st.tool===t;icon(t,x,y,z*(h?1.35:1));if(st.tool===t){g.lineWidth=2;circle(x,y,z*1.35+4,null,'#a51c30')}if(on)hits.push({x,y,r:Math.max(z,9)+3,t})});
  });
}
function burst(now,al){
  const s=st.skill||burst.s; if(!s)return; burst.s=s;
  const cx=stageW/2,wide=stageW>680,cy=stageH*(W>640?.53:.57),R=Math.min(stageW*(wide?.155:.36),stageH*(W>640?.19:.3))*mix(.6,1,al),d=s.disc;
  g.globalAlpha=al*.7;g.lineWidth=1;circle(cx,cy+R*3.5,R*2.8,null,'#dedbd1');
  g.globalAlpha=al;g.strokeStyle='#55565a';g.lineWidth=1.4;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx,stageH);g.stroke();
  const n=Math.min(s.n,170),top=s.res;
  for(let i=0;i<n;i++){
    const a=i*2.39996+cam.tr+spin,r=R*(.2+.8*Math.sqrt(rnd(i))),x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r,x0=top?.[i],h=hover?.res&&hover.res===x0,p=x0&&st.pin===x0,hi=i%9===0||h||p,z=h||p?9:hi?5.5:i%3?2.6:3.8;
    g.globalAlpha=al*(h?1:.5);g.strokeStyle=h?d.color:'#d0cdc3';g.lineWidth=.7;g.beginPath();g.moveTo(cx,cy);g.lineTo(x,y);g.stroke();
    g.globalAlpha=al*(hi?1:i%2?.65:.35);g.fillStyle=hi?d.color:'#55565a';g.fillRect(x-z/2,y-z/2,z,z);
    if(x0&&al>.8)hits.push({x,y,r:8,res:x0});
  }
  g.globalAlpha=al;circle(cx,cy,11,'#f8f6f0');circle(cx,cy,8.5,d.color);
  const ls=wrap(s.title,'600 17px',Math.min(420,stageW-40)),y0=cy-R-34-(ls.length-1)*21;
  if(W>640)txt(d.name,cx,y0-21,'400 13px','#75736c'),ls.forEach((l,i)=>txt(l,cx,y0+i*21,'600 17px','#17181a'));
  if(wide&&top)top.slice(0,6).forEach((r,i)=>{
    const sd=i%2?1:-1,y=cy+((i>>1)-1)*R*.62-10,x=cx+sd*(R+16),mx=stageW/2-R-86,al2=sd>0?'left':'right';
    g.strokeStyle='#c9c6bc';g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.lineTo(x+sd*36,y);g.stroke();
    txt(`${srcName(r.url)}, ${r.type}`,x+sd*46,y-9,'400 11px','#75736c',al2);txt(cut(r.title,'500 13px',mx),x+sd*46,y+7,'500 13px',hover?.res===r?d.color:'#17181a',al2);
    if(al>.8)hits.push({box:[sd>0?x+36:x-36-mx,y-18,mx,36],res:r});
  });
}

let last=0, busy=0, drawn=0, moving=false;
for(const e of['pointermove','pointerdown','pointerup','wheel','keydown','click','resize','hashchange','mouseover'])addEventListener(e,()=>{busy=performance.now()+400},{capture:true,passive:true});
sprite.onload=()=>{busy=performance.now()+400};document.fonts?.ready.then(()=>{busy=performance.now()+400});
function turn(k){if(spin===tspin)return;spin+=(tspin-spin)*k;if(Math.abs(tspin-spin)<2e-4)spin=tspin;else moving=true}
function frame(now){
  requestAnimationFrame(frame);
  // Idle: the wheel's drifting pulses run at 30 a second, still views are not redrawn
  const pulses=!still&&st.lens==='skills'&&!st.disc;
  if(!moving&&now>busy&&(!pulses||now-drawn<32))return;
  drawn=now;moving=false;
  const dt=Math.min(.05,(now-last)/1000||.016);last=now;
  const k=still||!frame.ran?1:1-Math.exp(-dt*7.5),to=(o,p,v)=>{if(o[p]===v)return;o[p]+=(v-o[p])*k;if(Math.abs(v-o[p])<(p==='x'||p==='y'||p==='R'?.05:2e-4))o[p]=v;else moving=true};
  frame.ran=true;
  D.forEach(d=>{to(d,'o',st.disc===d?1:0);d.skills.forEach(s=>to(s,'f',st.disc===d&&st.focus===s.i?1:0))});
  layout(); to(cam,'b2',st.disc?1:0);to(cam,'b3',st.skill?1:0);to(cam,'tl',st.lens==='tools'?1:0);
  if(st.disc){const f=st.disc.skills[st.focus];to(cam,'x',stageW*(W>640?1.12:1.08));to(cam,'y',stageH*(W>640?.505:.6));to(cam,'R',Math.min(H*.527,stageW*(stageW<520?.56:.48)));to(cam,'rot',near(PI-f.a,cam.rot))}
  else{const nar=W<=640;to(cam,'x',home0.x);to(cam,'y',home0.y);to(cam,'R',home0.R);if(!drag)turn(k);to(cam,'rot',near(spin,cam.rot))}
  if(st.disc)turn(k); if(st.lens==='tools')to(cam,'tr',tspin);
  hits=[];g.globalAlpha=1;g.clearRect(0,0,W,H);
  const wa=(1-cam.b3)*(1-cam.tl);
  if(wa>.01){wheel(now,wa);sideTools(now,wa*(1-cam.b2))}
  if(cam.tl>.01)rings(cam.tl);
  if(cam.b3>.01)burst(now,cam.b3);
  g.globalAlpha=1; if(W>640)for(const [x,y] of[[20,20],[W-20,20],[20,H-20],[W-20,H-20]])txt('+',x,y,'300 13px','#a3a096');
}

/* ---------- pointer ---------- */
function pick(x,y){
  for(let i=hits.length;i--;){const h=hits[i];if(h.box?x>=h.box[0]&&x<=h.box[0]+h.box[2]&&y>=h.box[1]&&y<=h.box[1]+h.box[3]:Math.hypot(x-h.x,y-h.y)<=h.r)return h}
  if(st.lens==='skills'&&!st.skill){ // anywhere in a wedge counts
    const r=Math.hypot(x-cam.x,y-cam.y)/cam.R,a=Math.atan2(y-cam.y,x-cam.x)-cam.rot;
    if(r>.5&&r<(st.disc?1:W>640?1.32:1.08))for(const d of D){const q=near(a,d.a)-d.a;if(Math.abs(q)<d.span/2){let s=null;if(r<.95&&r>.6)for(const k of d.skills)if(Math.abs(near(a,k.a)-k.a)<k.w/2)s=k;return{d,s}}}
  }
  return null;
}
function tip(h,x,y){
  const t=$('tip'); let a,b;
  if(h?.res){a=h.res.title;b=`${srcName(h.res.url)}, ${h.res.type}, ${LEVEL[h.res.level]}`}
  else if(h?.t){a=h.t.name;b=h.t.desc}
  else if(h?.s){a=h.s.title;b=`${fmt(h.s.n)} materials in ${h.s.disc.name}`}
  else if(h?.d){a=h.d.name;b=`${h.d.skills.length} skills, ${fmt(h.d.n)} materials`}
  t.hidden=!a; if(!a)return; t.innerHTML=`<b>${esc(a)}</b><span>${esc(b)}</span>`;
  t.style.left=clamp(x+14,8,W-t.offsetWidth-8)+'px';t.style.top=clamp(y+16,8,H-t.offsetHeight-8)+'px';
}
cv.addEventListener('pointerdown',e=>{if(!ready)return;cv.setPointerCapture(e.pointerId);drag={x:e.clientX,y:e.clientY,s:tspin,moved:false,a:Math.atan2(e.clientY-cam.y,e.clientX-cam.x)}});
cv.addEventListener('pointermove',e=>{
  if(!ready)return;
  if(drag){
    if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>6)drag.moved=true;
    if(drag.moved&&(!st.disc||st.skill)){const x=st.lens==='tools'||st.skill?stageW/2:cam.x,y=st.lens==='tools'||st.skill?stageH/2:cam.y,a=Math.atan2(e.clientY-y,e.clientX-x);tspin+=near(a-(drag.l??a),0);drag.l=a;spin=tspin}
    $('tip').hidden=true;return;
  }
  hover=pick(e.clientX,e.clientY);cv.style.cursor=hover?'pointer':st.disc?'default':'grab';tip(hover,e.clientX,e.clientY);
});
cv.addEventListener('pointerleave',()=>{hover=null;$('tip').hidden=true});
cv.addEventListener('pointercancel',()=>drag=null);
cv.addEventListener('pointerup',e=>{
  const d=drag;drag=null;if(!d||d.moved||!ready)return;const h=pick(e.clientX,e.clientY);
  if(!h){if(st.disc||st.tool)back();return}
  if(h.res){Object.assign(st,{pin:h.res,type:'All',level:0,text:''});skillPanel(st.skill);$('list').scrollIntoView({block:'start'});}
  else if(h.t)go({tool:h.t});
  else if(st.disc&&h.d===st.disc&&h.s)openSkill(h.s);
  else openDisc(h.d,0);
});
let acc=0;
cv.addEventListener('wheel',e=>{e.preventDefault();const v=Math.abs(e.deltaY)>Math.abs(e.deltaX)?e.deltaY:e.deltaX;
  if(st.disc&&!st.skill){acc+=v;if(Math.abs(acc)>50){step(Math.sign(acc));acc=0}}else tspin+=v*.0013},{passive:false});
function step(n){const l=st.disc.skills.length;st.focus=(st.focus+n+l)%l}

/* ---------- controls ---------- */
const mark=(id,on)=>{on?done.add(id):done.delete(id);save()};
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b||!ready)return;const d=b.dataset;
  if('home' in d)home(); else if(d.disc){$('dlg').close();openDisc(D.find(x=>x.id===d.disc))}
  else if(d.skill){$('dlg').close();openSkill(S[d.skill])} else if(d.tool){$('dlg').close();const t=T.tools.find(x=>x.id===d.tool);go({lens:'tools',disc:null,skill:null,tool:t,cat:'All'})}
  else if(d.cat)go({cat:d.cat}); else if(d.type){st.type=d.type;st.limit=40;press('types',b);list()} else if(d.level){st.level=+d.level;st.limit=40;press('levels',b);list()}
  else if(d.all){st.disc.skills.forEach(s=>mark(s.id,d.all==='1'));ui()} else if(d.mark){mark(d.mark,!done.has(d.mark));b.textContent=done.has(d.mark)?'Learned. Undo':'Mark as learned'}
  else if(d.look){openFind();$('q').value=d.look;search()} else if(b.id==='more'){st.limit+=40;list()} else if(b.id==='retry')openSkill(st.skill);
  else if(b.id==='tabSkills')home(); else if(b.id==='tabTools')go({lens:'tools',tool:null}); else if(b.id==='back')back(); else if(b.id==='find')openFind(); else if(b.id==='close')$('dlg').close();
});
const press=(id,b)=>$(id).querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));
document.addEventListener('change',e=>{const i=e.target.dataset.done;if(i){mark(i,e.target.checked);if(st.disc&&!st.skill){const y=$('body').scrollTop;ui();$('body').scrollTop=y;$('k-'+i)?.focus()}}});
document.addEventListener('input',e=>{if(e.target.id==='filter'){st.text=e.target.value;st.limit=40;list()}if(e.target.id==='q'){clearTimeout(wait);wait=setTimeout(search,120)}});
document.addEventListener('mouseover',e=>{const s=e.target.closest?.('.item')?.querySelector('[data-skill]');if(s&&st.disc&&!st.skill)st.focus=S[s.dataset.skill].i});
document.addEventListener('keydown',e=>{
  if(!ready||$('dlg').open||e.metaKey||e.ctrlKey||e.altKey)return;
  if(e.key==='Escape')return back(); if(/INPUT/.test(e.target.tagName)&&e.target.type!=='checkbox')return;
  if(e.key.toLowerCase()==='f'){e.preventDefault();openFind()}
  const n={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];
  if(n&&!$('body').contains(e.target)){if(st.disc&&!st.skill)step(n);else tspin-=n*TAU/17}
  if(e.key==='Enter'&&st.disc&&!st.skill&&e.target===document.body)openSkill(st.disc.skills[st.focus]);
});

/* ---------- find ---------- */
let all=false, wait=0;
function openFind(){
  $('dlg').showModal();$('q').focus();search();
  if(!all){let n=0,bad=0;Promise.all(D.map(d=>load(d).catch(()=>bad++).finally(()=>{n++;$('note').textContent=`Loading resources, ${n} of ${D.length} disciplines`}))).then(()=>{all=!bad;search()})}
}
function search(){
  const q=$('q').value.trim().toLowerCase().split(/\s+/).filter(Boolean),ok=s=>q.every(w=>s.toLowerCase().includes(w));
  if(!q.length){$('note').textContent='Type a topic such as MCP, ComfyUI, Ollama or filmmaking.';$('hits').innerHTML=`<div class="pills">${D.map(pill).join('')}</div>`;return}
  const sk=T.skills.filter(s=>ok(s.title+' '+s.desc+' '+s.disc.name)),tl=T.tools.filter(t=>ok(t.name+' '+t.kind+' '+t.desc)),rs=[];
  for(const s of T.skills)for(const r of s.res||[])if(q.every(w=>r.find.includes(w)))rs.push([r,s]);
  rs.sort((a,b)=>b[0].top-a[0].top);
  $('note').textContent=`${sk.length} skill${sk.length===1?'':'s'}, ${tl.length} tool${tl.length===1?'':'s'}, ${fmt(rs.length)} resources${rs.length>60?', first 60 shown':''}${all?'':', still loading'}`;
  $('hits').innerHTML=sk.slice(0,12).map(s=>`<button class="card" data-skill="${s.id}"><span>${esc(s.title)}<small>${esc(s.disc.name)}, ${fmt(s.n)} materials</small></span><em>Skill</em></button>`).join('')
   +tl.slice(0,8).map(t=>`<button class="card" data-tool="${esc(t.id)}">${ico(t.domain,t.name)}<span>${esc(t.name)}<small>${esc(t.kind)}</small></span><em>Tool</em></button>`).join('')
   +rs.slice(0,60).map(([r,s])=>`<a class="card" href="${esc(r.url)}" target="_blank" rel="noopener">${ico(host(r.url))}<span>${esc(r.title)}<small>${esc(s.title)}</small></span><em>${esc(r.type)}</em></a>`).join('');
}

/* ---------- start ---------- */
fetch('data/tree.json').then(r=>r.json()).then(t=>{
  T=t;D=t.disciplines;T.skills=[];const seen=new Set();T.links=[];
  D.forEach(d=>{d.o=0;d.n=0;d.skills.forEach((s,i)=>{s.disc=d;s.i=i;s.f=0;s.len=clamp((Math.log10(s.n)-1)/1.75,.3,1);d.n+=s.n;S[s.id]=s;T.skills.push(s)})});
  D.forEach(d=>d.links.forEach(i=>{const e=D.find(x=>x.id===i),k=[d.id,i].sort().join();if(e&&!seen.has(k)){seen.add(k);T.links.push([d,e])}}));
  T.total=T.skills.reduce((a,s)=>a+s.n,0);
  $('chips').innerHTML=D.map(pill).join('');
  ready=true;ui();measure();route();requestAnimationFrame(frame);
}).catch(()=>{$('intro').querySelector('p').textContent='The map data did not load. Reload the page to try again.'});
addEventListener('resize',()=>ready&&measure());addEventListener('hashchange',()=>ready&&route());
}
