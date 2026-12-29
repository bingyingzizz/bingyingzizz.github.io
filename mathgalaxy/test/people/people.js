const normalize = s => s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replaceAll('ß','ss').replaceAll('ł','l').replace(/[^\p{L}\p{N}]/gu,'')
// Supplement the field of the linked node with a major research area from the profile.
const otherFields={
  probability:['kolmogorov','chebyshev','steinhaus','laplace','tukey'],
  geometry:['euclid','archimedes','gauss','riemann','grothendieck','deligne','scholze','lie'],
  analysis:['euler','minkowski','hilbert','lebesgue','fourier','lax','plancherel'],
  algebra:['hilbert','noether','zorn','dedekind','jordan','grothendieck'],
  topology:['de-rham','hodge','chern','poincare','grothendieck','tukey'],
  number:['gauss','euler','dedekind','sierpinski','scholze'],
  logic:['schroeder','peano','brouwer'],
  physics:['newton','lagrange','fourier','poisson','laplace'],
  sets:['hausdorff','sierpinski']
}
const indexFields=p=>[p.field,...Object.keys(otherFields).filter(k=>k!==p.field && otherFields[k].includes(p.key))]
const century = p => p.years[0]==null ? 'unknown' : p.years[0]<0 ? 'ancient' : String(Math.ceil(p.years[0]/100))
export function filterPeople(people, {q='', era='', field=''}) {
  const term = normalize(q)
  return people.filter(p=>(!field || indexFields(p).includes(field)) && (!era || String(era)===century(p)) &&
    [p.native,p.zh,p.en,...p.aliases].some(name=>normalize(name).includes(term)))
}
export function mapURL(id,lang) {
  return '../mathgalaxy/?lang='+lang+(id ? '#n='+encodeURIComponent(id) : '')
}
const $ = id => document.getElementById(id)
const fetchJSON = async path => {
  const response = await fetch(path)
  if(!response.ok) throw Error(path)
  return response.json()
}
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const sourceHref=url=>url.startsWith('/people/refs/')?'.'+url.slice(7):url
const source = ([label,url]) => '<a href="'+esc(sourceHref(url))+'" target="_blank" rel="noopener noreferrer">'+esc(label)+' ↗</a>'
const lifespan = (p,extra,en) => extra?.period ? extra.period[+en] : p.period ? p.period[+en] : p.years[1]===null ? [p.years[0]+' 年生','Born '+p.years[0]][+en] : p.years.join(' — ')

export function profile(p, data, lang, selected) {
  const en = lang==='en'
  const tr = pair => pair[+en]
  const links = p.links
  const local = p[lang]===p.native ? (en ? '' : p.en) : p[lang]
  const addition=data.extra?.[p.personId]
  const years=lifespan(p,addition,en)
  const heading = en ? 'On the map' : '在星图上'
  const citations = [[p.bioLabel||'MacTutor',p.bio],...(p.origin?[p.origin]:[])]
  const rows = links.map(l=>{
    let num = citations.findIndex(c=>c[1]===l.source[1])+1
    if(!num) num = citations.push(l.source)
    return '<div class="relation'+(selected===l.id?' current':'')+'" style="--tone:'+l.color+'">'+
      '<a class="jump" href="'+mapURL(l.id,lang)+'" title="'+esc(l.id)+'">'+
      '<span class="point"></span><strong>'+esc(l[lang])+'</strong><span class="kind">'+tr(data.kinds[l.kind])+'</span>'+
      '<span class="arrow" aria-hidden="true">↗</span></a><p>'+esc(tr(l.text))+
      ' <a class="cite" href="'+esc(sourceHref(l.source[1]))+'" target="_blank" rel="noopener noreferrer" aria-label="'+esc(l.source[0])+'">['+num+']</a></p></div>'
  }).join('')
  let introHTML='<p class="intro">'+esc(tr(p.note))+'</p>'
  if(addition?.prose){
    const paragraphs=addition.prose[lang].split(/\n{2,}/)
    const sources=addition.paragraphSources
    const cite=url=>{
      const label=new URL(url).hostname.replace(/^www\./,'')
      let num=citations.findIndex(c=>c[1]===url)+1
      if(!num) num=citations.push([label,url])
      return ' <a class="cite" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer" aria-label="'+esc(label)+'">['+num+']</a>'
    }
    const mapped=Array.isArray(sources)&&sources.length===paragraphs.length
    introHTML='<div class="intro">'+paragraphs.map((paragraph,i)=>'<p>'+esc(paragraph)+(mapped?sources[i]:i===paragraphs.length-1?addition.citations:[]).map(cite).join('')+'</p>').join('')+'</div>'
  }
  const photo=addition?.portrait
  /* 肖像是面板的背景；出处、许可与改动说明照原样列在文末 */
  const art='<div class="art">'+(photo?'<img src="./'+esc(photo.src)+'" alt="'+esc(en?photo.credit:photo.creditZh)+'" decoding="sync">':'<canvas aria-hidden="true"></canvas>')+'</div><div class="art-gap"></div>'
  const credit='<div class="credit" data-portrait><span>'+tr(['肖像','Portrait'])+'</span>'+(photo?
    '<span>'+esc(en?photo.type:photo.typeZh)+'</span><span>'+esc(en?photo.credit:photo.creditZh)+'</span><span>'+esc(en?photo.changes:photo.changesZh)+'</span>'+
      source([photo.title,photo.source])+(photo.parent?source([tr(['原图','Parent image']),photo.parent]):'')+(l=>photo.licenseURL?source([l,photo.licenseURL]):'<span>'+esc(l)+'</span>')(en?photo.license:photo.licenseZh||photo.license):
    addition?.portraitLink?'<span>'+tr(['未获得授权，图片不在此展示','No permission obtained; the image is not shown here'])+'</span><span>'+esc(en?addition.portraitLink.holder:addition.portraitLink.holderZh)+'</span><span class="address">'+tr(['图片地址：','Image address: '])+source([addition.portraitLink.url,addition.portraitLink.url])+'</span>':
    '<span>'+tr(['暂无来源与许可均可核实的肖像。背景是星图上与此人相关的那片星空。','No portrait with a verifiable source and licence yet. The background shows the related region of the map.'])+'</span>')+'</div>'

  return art+'<div class="nameplate"><div class="dates"><span>'+years+'</span> · '+indexFields(p).map(k=>tr(data.fields[k])).join(' · ')+'</div>'+
    '<h2 id="who" lang="'+p.lang+'">'+esc(p.native)+'</h2>'+(local?'<div class="local">'+esc(local)+'</div>':'')+(photo?.note?'<div class="unsure">'+esc(en?photo.note:photo.noteZh)+'</div>':'')+'</div>'+
    introHTML+'<h3>'+heading+'</h3>'+rows+
    '<div class="sources"><span>'+(en?'Sources':'出处')+'</span>'+citations.map((c,i)=>'<span>['+(i+1)+'] '+source(c)+'</span>').join('')+'</div>'+credit
}

/* ================================================= 挂画：纯计算，不碰页面
   画心同高（美术馆的挂法），大小按固定节奏变，小画两幅一叠；大小不表示名次。
   间距随真实的年份差变宽。原图小的不硬放大，改用宽衬边。 */
const RHYTHM='LMPMLPMM'
export function hang(people, art, W, H) {
  const small=W<=820, items=[], marks=[], cols=[]
  const LABEL=small?60:64, big=Math.min(430,Math.max(110,H*(small?.52:.6))), maxW=Math.min(W*(small?.66:.42),big*1.5)
  const floor=small?116:140, stack=H>=(small?430:470)
  const introW=small?Math.min(230,W*.5):Math.min(430,W*.3)
  const make=(i,ih,cap,room)=>{                                 // room：连框带衬边最多能有多高
    const q=art(people[i]), a=q?q.w/q.h:.76, t=Math.max(7,Math.min(17,ih*.045))
    let h=Math.min(ih,room-2*t-ih*.06,cap/a,q?q.h*1.6:1e4,q?q.w*1.6/a:1e4), w=h*a
    const m=Math.min((room-h)/2-t,Math.max(ih*.03,(floor-w)/2,(Math.min(floor*1.1,ih)-h)/2))
    return {i,iw:w,ih:h,t,m,w:w+2*(t+m),h:h+2*(t+m)}
  }
  let x=Math.max(introW+(small?46:110),W/2-big*.5), step=0, i=0, last=null, sect=null
  while(i<people.length) {
    const p=people[i], c=century(p)
    if(c!==sect) { if(sect!==null) x+=small?58:120; marks.push({x,c,n:people.filter(z=>century(z)===c).length}); sect=c; x+=small?28:34 }
    else if(last!==null && p.years[0]!==null) x+=Math.min(small?70:120,Math.max(0,p.years[0]-last)*(small?3:5))
    let kind=RHYTHM[step++%RHYTHM.length]
    if(kind==='P' && !(stack && people[i+1] && century(people[i+1])===c)) kind='M'
    if(kind==='L' && !art(p)) kind='M'
    const col=[]
    if(kind==='P') {
      const room=(H-50)/2-LABEL, ih=Math.min(room/1.15,big*.56)
      col.push(make(i,ih,maxW*.62,room),make(i+1,ih,maxW*.62,room))
    } else col.push(make(i,big*(kind==='L'?1:.78),maxW,H-36-LABEL))
    const w=Math.max(...col.map(o=>o.w)), total=col.reduce((s,o)=>s+o.h+LABEL,0)+(col.length-1)*18
    const slot=Math.max(w,small?128:150)
    let y=Math.max(20,(H-total)/2+(small?2:6))
    for(const o of col) { o.x=x+(slot-o.w)/2; o.y=y; o.lw=slot+(small?26:44); y+=o.h+LABEL+18; items.push(o) }
    cols.push({x:x+slot/2,from:i,n:col.length})
    x+=slot+(small?44:74)
    last=people[i+col.length-1].years[0]
    i+=col.length
  }
  const end=cols.length?cols[cols.length-1].x:0
  return {items,marks,cols,introW,width:Math.max(W,end+W/2)}
}
/* ================================================= 年代轴：真实刻度。1600 年以前只有古希腊两位，中间断开，断口画明 */
export function scale(people, W) {
  const old=people.some(p=>p.years[0]!==null && p.years[0]<1500), late=people.filter(p=>p.years[0]>=1500), lost=people.some(p=>p.years[0]===null)
  const L=8, R=W-8-(lost?Math.max(34,W*.035):0), cut=old&&late.length?L+Math.max(46,W*.085):L
  const lo=late.length?Math.min(1700,Math.floor(late[0].years[0]/50)*50-10):1600, hi=2000
  const at=y=>y===null?W-14:y<1500?L+8+(y+340)/160*(Math.max(46,W*.085)-24):cut+(y-lo)/(hi-lo)*(R-cut)
  const bin={}, dots=people.map(p=>{ const x=at(p.years[0]), b=Math.round(x/5.4), k=bin[b]=(bin[b]??-1)+1; return {x:b*5.4,k} })
  return {at,dots,cut:old&&late.length?cut:null,lo,hi,end:R,top:Math.max(0,...dots.map(d=>d.k)),lost,old,late:late.length>0}
}
/** 分段线性：画廊里的位置 ⇄ 年代轴上的位置 */
export function interp(a,b,v) {
  const n=a.length
  if(!n) return 0
  if(n===1 || v<=a[0]) return b[0]
  if(v>=a[n-1]) return b[n-1]
  let l=0,r=n-1
  while(r-l>1) { const m=(l+r)>>1; if(a[m]<=v) l=m; else r=m }
  return b[l]+(b[r]-b[l])*(v-a[l])/((a[r]-a[l])||1)
}

/* ================================================= 场记：谁开着、下一个要谁
   只认最后一次要的那个人。开到一半改主意就从那一刻倒回去，绝不把别人的画贴到这个人身上。
   h.begin(opening,k) 起一段开合并等它放完，h.flip() 把正在放的整段倒过来，h.end(shown,k) 收尾，h.swap(from,to) 换人 */
export function director(h) {
  let open=-1, want=-1, phase='', flipped=false
  const me={ get open(){return open}, get want(){return want}, get phase(){return phase},
    set(i) { open=i; if(!phase) want=i },
    async request(i) {
      want=i
      if(phase) {
        const heading=phase==='swap'?null:(phase==='open')!==flipped?open:-1
        if(heading!==null && (i===open)!==(heading===open)) { flipped=!flipped; h.flip() }
        return
      }
      while(open!==want) {
        const next=want
        if(open>=0 && next>=0) { phase='swap'; const old=open; await h.swap(old,next,()=>{ open=next }); open=next; phase=''; continue }
        const opening=open<0, k=opening?next:open
        open=k; phase=opening?'open':'close'; flipped=false
        await h.begin(opening,k)
        const shown=opening!==flipped
        if(!shown) open=-1
        phase=''
        h.end(shown,k)
      }
    } }
  return me
}

// One static projection of R5's existing node positions. The central spark is the linked concept.
function drawSky(canvas,focus,sky,soft) {
  const w=canvas.offsetWidth, h=canvas.offsetHeight
  if(!w || !h) return
  const dpr = Math.min(2,devicePixelRatio||1), ctx = canvas.getContext('2d')
  canvas.width = Math.round(w*dpr); canvas.height = Math.round(h*dpr)
  if(!ctx) return
  ctx.scale(dpr,dpr)
  const ox=w*(soft?.6:.5), oy=h*.42, k=Math.min(w,h)/1500, grow=Math.max(1,Math.min(w,h)/300)
  ctx.globalCompositeOperation='lighter'
  for(const [x,y,color] of sky) {
    const u=ox+(x-focus.xy[0])*k, v=oy+(y-focus.xy[1])*k
    if(u<0 || u>w || v<0 || v>h) continue
    const light = (Math.abs(x*17+y*3)%37)/37
    ctx.fillStyle=color
    ctx.globalAlpha=.3+.6*light
    ctx.beginPath(); ctx.arc(u,v,(.45+light*.9)*grow,0,Math.PI*2); ctx.fill()
  }
  ctx.globalAlpha=1
  const spark=window.MG?.starlight?.spark({dark:true}), s=26*grow
  if(spark) ctx.drawImage(spark,ox-s,oy-s,2*s,2*s)
}

async function init() {
  const A=window.MGArt, arrive=window.MGArrive||null, root=document.documentElement
  const [data,extra] = await Promise.all([fetchJSON('./catalog.json'), fetchJSON('./approved.json').catch(()=>({}))])
  data.extra=extra
  const q=$('q'), era=$('era'), field=$('field'), names=$('names'), rail=$('rail'), track=$('track'), axis=$('axis'), detail=$('detail'), sheet=$('sheet'), card=$('card'), shade=$('shade'), room=$('room')
  const lens=$('lens'), needle=$('needle'), life=$('life'), now=$('now'), stars=$('stars')
  const photo=p=>{ const x=extra[p.personId]?.portrait; return x?{src:'./'+x.src,w:x.width,h:x.height}:null }
  let lang, sky=null, list=[], plan=null, ruler=null, works=[], colX=[], colA=[], itemCol=[], here=-1, VW=0, sig=''
  const isEn=()=>lang==='en', tr=pair=>pair[+isEn()]
  const params=()=>new URLSearchParams(location.search)
  const filters=()=>({q:q.value,era:era.value,field:field.value})
  const urlOf=(person,node)=>{
    const a=new URLSearchParams({lang})
    if(person) a.set('person',person.personId)
    if(person && node) a.set('node',node)
    for(const [k,v] of Object.entries(filters())) if(v) a.set(k,v)
    return '?'+a
  }
  /* lang.js 换语言时会把 history.state 写成空：另记一份，随时补回去，「回到星图」的来路才不会丢 */
  let memo={d:0}
  const state=()=>{ if(history.state&&typeof history.state.d==='number') memo=history.state; else history.replaceState(memo,''); return memo }
  if(arrive) history.replaceState({d:0,o:{id:arrive.id,from:arrive.from}},'')
  state()
  const origin=()=>state().o||null

  /* ---------------------------------------------------------- 挂画与年代轴 */
  function build(keep) {
    const centred=rail.scrollLeft>8
    const held=dir.open>=0?list[dir.open]:null, active=keep?held||list[here]:null
    list=filterPeople(data.people,filters()); sig=JSON.stringify(filters())+lang
    VW=rail.clientWidth
    plan=hang(list,photo,VW,rail.clientHeight)
    track.style.width=plan.width+'px'
    root.style.setProperty('--intro',plan.introW+'px')
    names.innerHTML=plan.marks.map(m=>{
      const old=m.c==='ancient', lost=m.c==='unknown'
      const label=old?tr(['古希腊','Ancient Greece']):lost?tr(['生年待查','Birth year unknown']):tr([m.c+' 世纪','Born in the '+m.c+'th century'])
      return '<div class="era" style="left:'+m.x.toFixed(1)+'px"><b aria-hidden="true">'+(old?'':lost?'':m.c)+'</b><span>'+label+' · '+tr([m.n+' 人',String(m.n)])+'</span></div>'
    }).join('')+plan.items.map(o=>{
      const p=list[o.i], pic=photo(p), local=isEn()?(p.en===p.native?'':p.en):p.zh
      return '<a class="work" data-person="'+p.personId+'" draggable="false" tabindex="-1" href="'+urlOf(p).replaceAll('&','&amp;')+'" style="left:'+o.x.toFixed(1)+'px;top:'+o.y.toFixed(1)+'px;width:'+o.w.toFixed(1)+'px;height:'+o.h.toFixed(1)+'px;--t:'+o.t.toFixed(1)+'px;--m:'+o.m.toFixed(1)+'px;--lw:'+o.lw.toFixed(0)+'px">'+
        '<span class="lamp"></span><span class="frame" style="width:'+o.w.toFixed(1)+'px;height:'+o.h.toFixed(1)+'px"><span class="mat">'+
        (pic?'<img alt="" draggable="false" decoding="async" data-src="'+esc(pic.src)+'">':'<canvas aria-hidden="true"></canvas>')+'</span></span>'+
        '<span class="label" style="top:'+(o.h+13).toFixed(1)+'px"><b lang="'+p.lang+'">'+esc(p.native)+'</b>'+(local?'<small>'+esc(local)+'</small>':'')+'<time>'+lifespan(p,extra[p.personId],isEn())+'</time></span></a>'
    }).join('')
    if(!list.length) {
      const term=normalize(q.value), pending=term && data.pending.some(g=>g.some(s=>normalize(s).includes(term)))
      names.innerHTML='<p id="none" style="--none:'+(plan.introW+90)+'px">'+(pending?tr(['此姓名仍待核验，暂未收录人物资料。','This name is awaiting verification. No profile is available yet.']):tr(['没有符合条件的人物，请调整姓名或筛选条件。','No matches. Try a different name or filter.']))+'</p>'
    }
    works=[...names.querySelectorAll('.work')]
    itemCol=[]; plan.cols.forEach((c,k)=>{ for(let j=0;j<c.n;j++) itemCol[c.from+j]=k })
    watch()
    drawAxis()
    here=-1
    const i=active?list.indexOf(active):-1
    if(i>=0 && (held || centred)) jump(i); else rail.scrollLeft=0
    if(held) { dir.set(list.indexOf(held)); if(dir.open>=0) works[dir.open].classList.add('out'); else modal(false) }
    walk()
    $('count').textContent=tr([list.length+' 位数学家',list.length+(list.length===1?' mathematician':' mathematicians')])
    $('reset').hidden=!(q.value||field.value||era.value)
  }
  let io=null
  function watch() {
    io?.disconnect()
    const load=el=>{
      const img=el.querySelector('img[data-src]'), cv=el.querySelector('canvas')
      if(img) { img.onload=()=>img.classList.add('on'); img.src=img.dataset.src; img.removeAttribute('data-src'); if(img.complete && img.naturalWidth) img.classList.add('on') }
      if(cv && sky) drawSky(cv,list[works.indexOf(el)].links[0],sky)
      return !cv || sky
    }
    io=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting && load(e.target)) io.unobserve(e.target) }),{root:rail,rootMargin:'0px 90% 0px 90%'})
    works.forEach(w=>io.observe(w))
  }
  function drawAxis() {
    const w=axis.clientWidth, s=ruler=scale(list,w), base=82, gap=Math.min(5.4,62/Math.max(1,s.top+1)), out=[]
    if(s.late) {
      out.push('<path class="ln" d="M'+(s.cut??8)+' '+base+'H'+s.end+'"/>')
      const every=(s.end-(s.cut??8))/(s.hi-s.lo)*50<38?100:50
      for(let y=Math.ceil(s.lo/10)*10;y<=s.hi;y+=10) {
        const x=s.at(y).toFixed(1), c=y%50===0
        if(w<600 && !c) continue
        out.push('<path class="tk'+(c?' c':'')+'" d="M'+x+' '+base+'v'+(c?7:4)+'"/>')
        if(y%every===0) out.push('<text x="'+x+'" y="'+(base+20)+'">'+y+'</text>')
      }
    }
    if(s.old) {
      const e=(s.cut??w)-12, x=s.at(-300)
      out.push('<path class="ln" d="M8 '+base+'H'+e+'"/><path class="tk c" d="M'+x.toFixed(1)+' '+base+'v7"/><text x="'+x.toFixed(1)+'" y="'+(base+20)+'">'+tr(['前300','300 BC'])+'</text>')
      if(s.cut!==null) out.push('<path class="tk c" d="M'+(e-2)+' '+(base+5)+'l5-10M'+(e+5)+' '+(base+5)+'l5-10"/>')
    }
    if(s.lost) out.push('<text x="'+(w-14)+'" y="'+(base+20)+'">?</text>')
    s.dots.forEach((d,i)=>out.push('<circle cx="'+d.x.toFixed(1)+'" cy="'+(base-8-d.k*gap).toFixed(1)+'" r="'+(gap<3.6?1.3:1.75)+'" fill="'+list[i].links[0].color+'" style="filter:brightness(1.5)"/>'))
    $('scale').innerHTML='<svg aria-hidden="true">'+out.join('')+'</svg>'
    colX=plan.cols.map(c=>c.x); colA=[]
    plan.cols.forEach((c,k)=>{ let a=0; for(let j=0;j<c.n;j++) a+=s.at(list[c.from+j].years[0]); a/=c.n; colA.push(k?Math.max(a,colA[k-1]+.35):a) })
  }

  /* ---------------------------------------------------------- 走动 */
  const centre=()=>rail.scrollLeft+VW/2
  const goal=i=>Math.max(0,Math.min(plan.width-VW,plan.cols[itemCol[i]].x-VW/2))
  let walkRaf=0, tween=0
  function walk() {
    walkRaf=0
    if(!plan) return
    const s=centre(), x=rail.scrollLeft
    stars.style.transform='translate3d('+(-x/Math.max(1,plan.width-VW)*VW*.22).toFixed(1)+'px,0,0)'
    if(!list.length) { [lens,needle,life].forEach(e=>e.style.opacity=0); now.textContent=''; return }
    const a=interp(colX,colA,s), l=interp(colX,colA,x), r=interp(colX,colA,x+VW)
    lens.style.opacity=needle.style.opacity=1
    lens.style.transform='translate3d('+(l-4).toFixed(1)+'px,0,0) scaleX('+(Math.max(8,r-l+8)/100).toFixed(4)+')'
    needle.style.transform='translate3d('+a.toFixed(1)+'px,0,0)'
    let k=0
    for(let j=1;j<colX.length;j++) if(Math.abs(colX[j]-s)<Math.abs(colX[k]-s)) k=j
    const i=x<4 && k>0 ? 0 : plan.cols[k].from
    if(i!==here) { here=i; lightUp(k) }
  }
  function lightUp(k) {
    const c=plan.cols[k], p=list[c.from], y=p.years
    works.forEach((w,j)=>{ const on=j>=c.from && j<c.from+c.n; if(w.classList.contains('lit')!==on) w.classList.toggle('lit',on); if((w.tabIndex===0)!==(j===c.from)) w.tabIndex=j===c.from?0:-1 })
    const local=isEn()?p.en:p.zh, text=(y[0]===null?tr(['生年待查','Birth year unknown']):y[0]<0?tr(['约前 '+-y[0],'c. '+-y[0]+' BC']):y[0])+' · '+local
    now.textContent=text
    const x=ruler.at(y[0]), w=now.offsetWidth, W=axis.clientWidth
    now.style.transform='translate3d('+Math.max(0,Math.min(W-w,colA[k]-w/2)).toFixed(1)+'px,0,0)'
    if(y[0]!==null) { const e=y[1]===null?ruler.end:Math.min(ruler.end,ruler.at(y[1])); life.style.opacity=.95; life.style.transform='translate3d('+x.toFixed(1)+'px,0,0) scaleX('+(Math.max(3,e-x)/100).toFixed(4)+')'; life.style.background=y[1]===null?'linear-gradient(90deg,var(--brass),transparent)':'' }
    else life.style.opacity=0
    axis.setAttribute('aria-valuemin',0); axis.setAttribute('aria-valuemax',list.length-1); axis.setAttribute('aria-valuenow',c.from); axis.setAttribute('aria-valuetext',text)
  }
  rail.addEventListener('scroll',()=>{ if(!walkRaf) walkRaf=requestAnimationFrame(walk) },{passive:true})
  function stop() { cancelAnimationFrame(tween); tween=0 }
  function jump(i) { stop(); rail.scrollLeft=goal(i) }
  function glide(to,ms) {
    stop()
    to=Math.max(0,Math.min(plan.width-VW,to))
    const from=rail.scrollLeft, d=to-from
    if(A.still() || Math.abs(d)<2) { rail.scrollLeft=to; return }
    const T=ms||Math.min(900,320+Math.abs(d)*.14), t0=performance.now()
    tween=requestAnimationFrame(function f(t){ const v=Math.min(1,Math.max(0,(t-t0)/T)); rail.scrollLeft=from+d*(1-Math.pow(1-v,3.2)); tween=v<1?requestAnimationFrame(f):0 })
  }
  /* 鼠标左键拖画廊：带惯性。手指用浏览器自己的横向滚动，松手的惯性与回弹都是系统的 */
  let drag=null, dragged=false
  rail.addEventListener('pointerdown',e=>{
    stop(); dragged=false
    if(e.pointerType!=='mouse' || e.button) return
    drag={x:e.clientX,s:rail.scrollLeft,v:0,lx:e.clientX,lt:e.timeStamp,on:false,id:e.pointerId}
  })
  addEventListener('pointermove',e=>{
    if(!drag || e.pointerId!==drag.id) return
    if(!(e.buttons&1)) { release(); return }
    const d=e.clientX-drag.x
    if(!drag.on) { if(Math.abs(d)<5) return; drag.on=dragged=true; rail.classList.add('drag') }
    rail.scrollLeft=drag.s-d
    const dt=Math.max(1,e.timeStamp-drag.lt); drag.v=drag.v*.7+(e.clientX-drag.lx)/dt*.3; drag.lx=e.clientX; drag.lt=e.timeStamp
  })
  function release(e) {
    const d=drag; drag=null
    if(!d || !d.on) return
    rail.classList.remove('drag')
    if(e && e.timeStamp-d.lt>70 || A.still()) return
    let v=-d.v, last=performance.now(), pos=rail.scrollLeft
    if(Math.abs(v)<.05) return
    stop()
    tween=requestAnimationFrame(function f(t){ const dt=Math.min(40,t-last); last=t; pos+=v*dt; v*=Math.pow(.996,dt); rail.scrollLeft=pos; tween=Math.abs(v)>.02 && pos>0 && pos<plan.width-VW?requestAnimationFrame(f):0 })
  }
  addEventListener('pointerup',release); addEventListener('pointercancel',release); addEventListener('blur',()=>release())
  rail.addEventListener('dragstart',e=>e.preventDefault())
  let wheelTo=null, wheelT=0
  rail.addEventListener('wheel',e=>{
    if(e.ctrlKey || Math.abs(e.deltaX)>=Math.abs(e.deltaY)) { stop(); return }
    e.preventDefault()
    const d=e.deltaMode===1?e.deltaY*34:e.deltaMode===2?e.deltaY*VW:e.deltaY
    if(Math.abs(d)<40) { stop(); rail.scrollLeft+=d*1.4; return }
    wheelTo=Math.max(0,Math.min(plan.width-VW,(tween&&wheelTo!==null&&performance.now()-wheelT<400?wheelTo:rail.scrollLeft)+d*2.2)); wheelT=performance.now(); glide(wheelTo,420)
  },{passive:false})
  /* 时间轴：按下就去那一年，拖着走 */
  let axDrag=null, axRaf=0, axTo=0
  const axX=e=>e.clientX-axis.getBoundingClientRect().left
  axis.addEventListener('pointerdown',e=>{
    if(e.button || !list.length) return
    axis.setPointerCapture(e.pointerId); axDrag={id:e.pointerId,x:e.clientX,on:false}
    glide(interp(colA,colX,axX(e))-VW/2,420)
  })
  axis.addEventListener('pointermove',e=>{
    if(!axDrag || axDrag.id!==e.pointerId) return
    if(!axDrag.on) { if(Math.abs(e.clientX-axDrag.x)<3) return; axDrag.on=true; stop() }
    axTo=interp(colA,colX,axX(e))-VW/2
    if(!axRaf) axRaf=requestAnimationFrame(()=>{ axRaf=0; rail.scrollLeft=axTo })
  })
  const axEnd=()=>{ axDrag=null }
  axis.addEventListener('pointerup',axEnd); axis.addEventListener('pointercancel',axEnd); axis.addEventListener('lostpointercapture',axEnd)
  function stepTo(key,focus) {
    if(!list.length) return false
    let i=focus?works.indexOf(document.activeElement):here
    if(i<0) i=here
    const n=key==='ArrowRight'||key==='ArrowUp'?i+1:key==='ArrowLeft'||key==='ArrowDown'?i-1:key==='PageDown'?i+10:key==='PageUp'?i-10:key==='Home'?0:key==='End'?list.length-1:null
    if(n===null) return false
    let j=Math.max(0,Math.min(list.length-1,n))
    if(!focus && itemCol[j]===itemCol[i] && j!==i) j=Math.max(0,Math.min(list.length-1,j+(j>i?1:-1)))
    glide(goal(j),380)
    if(focus) works[j].focus({preventScroll:true})
    return true
  }
  axis.addEventListener('keydown',e=>{ if(stepTo(e.key,false)) e.preventDefault() })
  names.addEventListener('keydown',e=>{ if(stepTo(e.key,true)) e.preventDefault() })
  names.addEventListener('focusin',e=>{ const i=works.indexOf(e.target); if(i>=0 && e.target.matches(':focus-visible')) glide(goal(i),380) })

  /* ================================================= 第二套动画：画框 ⇄ 面板右上方
     所有动画写在同一个时长里，任何一刻都能整体倒放：开到一半点关闭，就从那一刻退回去。 */
  let node=null, group=[], seen=null, watchArt=null, leaving=false
  const T=760
  const run=(el,kf,o)=>{ console.assert((o.delay||0)+o.duration<=T,'动画超出总时长'); const a=el.animate(kf,{fill:'both',easing:A.EASE,...o,endDelay:Math.max(0,T-(o.delay||0)-o.duration)}); group.push(a); return a }
  const artBox=()=>card.querySelector('.art')
  function fitArt() {
    const box=artBox(), img=box?.querySelector('img'), p=list[dir.open]
    if(!box || !p) return null
    const raw=img && photo(p)
    const slim=innerWidth<=820, plate=A.plates[p.personId], near=plate && plate[2]-plate[0]<.62      // 合照：取近一些，看得出是哪一位
    if(raw) {      // 头最多占画高的四成：原图极小或本来就是大头照的，画也小一些，四边淡出
      const f=A.faces[p.personId], most=Math.min(4.2,(slim?.4*Math.min(innerHeight*.62,560):.42*Math.min(innerHeight*.86,700))/((f[3]-f[1])*raw.h))
      const tiny=raw.w*most<box.parentNode.clientWidth*(slim?.98:.53)
      box.classList.toggle('tiny',tiny); box.style.maxWidth=raw.w*most+'px'; box.style.maxHeight=(tiny&&slim?Math.min(raw.h*most,innerHeight*.46):raw.h*most)+'px'
    }
    const W=box.offsetWidth, H=box.offsetHeight
    if(!img) { if(sky) drawSky(box.querySelector('canvas'),p.links.find(l=>l.id===node)||p.links[0],sky,true); return null }
    const x=raw, c=A.crop(p.personId,x.w,x.h,W,H,near?(slim?.35:.4):slim?.25:.27,near?(slim?.35:.42):slim?.32:.34)
    if(innerWidth>820 && !box.classList.contains('tiny')) c.x=A.clamp(c.x-c.w*.1,0,1-c.w)      // 左边一截淡出，脸往看得清的那边让
    A.fill(img,c)
    return c
  }
  function write(i) {
    const p=list[i]
    detail.style.setProperty('--tone',(p.links.find(l=>l.id===node)||p.links[0]).color)
    card.innerHTML=profile(p,data,lang,node)
    detail.setAttribute('aria-labelledby','who')
    $('prev').disabled=i<=0; $('next').disabled=i>=list.length-1
    document.title=p.native+' · MathGalaxy'
    watchArt?.disconnect()
    watchArt=new ResizeObserver(()=>{ if(!dir.phase) fitArt() }); watchArt.observe(artBox())
  }
  const frameRect=i=>{ const img=works[i]?.querySelector('.mat img'); return img?A.pose(img.getBoundingClientRect(),null):null }
  function stage(i) {
    /* 面板从画框的位置裂开：框在面板之外的部分按最近的边算 */
    const b=detail.getBoundingClientRect(), f=works[i].querySelector('.frame').getBoundingClientRect(), c=(v,m)=>Math.max(0,Math.min(m,v))
    const l=c(f.left-b.left,b.width-4), t=c(f.top-b.top,b.height-4), r=c(b.right-f.right,b.width-l-4), d=c(b.bottom-f.bottom,b.height-t-4)
    run(shade,[{opacity:0},{opacity:1}],{duration:460,easing:'ease'})
    run(detail,[{clipPath:'inset('+t+'px '+r+'px '+d+'px '+l+'px round 6px)'},{clipPath:'inset(0px 0px 0px 0px round '+(innerWidth>820?26:0)+'px)'}],{duration:660,delay:60,easing:'cubic-bezier(.5,.02,.12,1)'})
    run(detail,[{opacity:0},{opacity:1}],{duration:160,delay:40,easing:'linear'})
    const crop=fitArt(), from=frameRect(i), box=artBox(), pic=photo(list[i]), reach=sheet.scrollTop<box.offsetHeight*.7
    let fly=null
    if(crop && from && reach && works[i].querySelector('img.on')) {
      fly=A.flyer(document,pic.src)
      fly.fly(run,from,A.pose(box.getBoundingClientRect(),crop),{ms:660,delay:60,frame:[1,0],easing:'cubic-bezier(.5,.02,.12,1)'})
      run(fly.el,[{opacity:1},{opacity:0}],{duration:190,delay:T-190,easing:'linear'})
      run(box,[{opacity:0},{opacity:1}],{duration:150,delay:T-240,easing:'linear'})
    } else run(box,[{opacity:0},{opacity:1}],{duration:360,delay:260,easing:'ease'})
    ;[...card.children].filter(e=>!e.matches('.art,.art-gap')).slice(0,7).forEach((e,k)=>run(e,[{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'none'}],{duration:350,delay:220+k*28}))
    run(detail.querySelector('.tools'),[{opacity:0},{opacity:1}],{duration:220,delay:T-220,easing:'ease'})
    return fly
  }
  const settle=()=>Promise.all(group.map(a=>a.finished.catch(()=>{})))
  function modal(on) {
    detail.hidden=shade.hidden=!on
    room.inert=on
  }
  let flight=null
  const dir=director({
    async begin(opening,k) {
      if(opening) { write(k); modal(true); sheet.scrollTop=0; seen=list[k].personId }
      if(A.still()) return
      group=[]; flight=stage(k); works[k].classList.add('out')
      if(!opening) group.forEach(a=>{ a.currentTime=T; a.playbackRate=-1.15; a.play() })
      await settle()
    },
    flip() { group.forEach(a=>a.reverse()) },
    end(shown,k) {
      works.forEach((w,j)=>w.classList.toggle('out',shown && j===k))
      if(!shown) modal(false)
      group.forEach(a=>a.cancel()); group=[]; flight?.remove(); flight=null
      if(shown) { fitArt(); if(dir.want===k) detail.focus({preventScroll:true}) }
      else { document.title=tr(['数学人物','Mathematicians'])+' · MathGalaxy'; if(dir.want<0 && !leaving) works[k]?.focus({preventScroll:true}) }
    },
    /* 切换人物：旧的退、新的从同一侧进，画廊在后面同时走到那幅画 */
    async swap(old,i,now) {
      const by=i>old?1:-1, move=!A.still()
      if(move) { const a=card.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateX('+-26*by+'px)'}],{duration:170,easing:'ease-in',fill:'both'}); await a.finished.catch(()=>{}); a.cancel() }
      works[old]?.classList.remove('out')
      now(); seen=list[i].personId; write(i); sheet.scrollTop=0; fitArt(); jump(i); works[i].classList.add('out')
      if(move) await card.animate([{opacity:0,transform:'translateX('+30*by+'px)'},{opacity:1,transform:'none'}],{duration:360,easing:A.EASE}).finished.catch(()=>{})
    }
  })
  const request=i=>dir.request(i)

  /* ---------------------------------------------------------- 点画、关闭、切换：地址跟着走 */
  names.addEventListener('click',e=>{
    const a=e.target.closest('a[data-person]')
    if(!a) return
    if(dragged && e.detail) { e.preventDefault(); dragged=false; return }
    if(e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button) return
    e.preventDefault()
    const i=works.indexOf(a), s=state()
    if(dir.phase || dir.open>=0) return
    stop(); node=null
    history.pushState({d:s.d+1,o:s.o,g:true},'',urlOf(list[i]))
    request(i)
  })
  const shut=()=>{ if(dir.want<0) return; if(state().g) history.back(); else { history.replaceState(state(),'',urlOf(null)); request(-1) } }
  const turn=by=>{ const i=dir.want+by; if(dir.want<0 || i<0 || i>=list.length) return; node=null; history.replaceState(state(),'',urlOf(list[i])); request(i) }
  $('close').onclick=shade.onclick=shut
  $('prev').onclick=()=>turn(-1); $('next').onclick=()=>turn(1)
  addEventListener('keydown',e=>{
    if(dir.open<0) return
    if(e.key==='Escape') { e.preventDefault(); shut() }
    else if(e.key==='ArrowLeft') turn(-1)
    else if(e.key==='ArrowRight') turn(1)
    else if(e.key==='Tab') {                                   // 焦点留在面板里
      const f=[...detail.querySelectorAll('a[href],button:not(:disabled)')], first=f[0], last=f[f.length-1], at=document.activeElement
      if(e.shiftKey && (at===first || at===detail)) { e.preventDefault(); last.focus() } else if(!e.shiftKey && at===last) { e.preventDefault(); first.focus() }
    }
  })

  /* ================================================= 回星图：两套动画倒着接 */
  let veil=[]
  const wipe=()=>{ leaving=false; veil.forEach(x=>x.remove()); veil=[]; room.getAnimations().forEach(a=>a.cancel()); $('wall').getAnimations().forEach(a=>a.cancel()); works.forEach((w,j)=>w.classList.toggle('out',j===dir.open)) }
  $('map').addEventListener('click',toMap); $('tomap').addEventListener('click',toMap)
  async function toMap(e) {
    const o=origin()
    if(!o || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    if(leaving) return
    leaving=true; stop()
    if(dir.open>=0) { await request(-1); while(dir.phase) await new Promise(r=>setTimeout(r,40)) }
    const go=()=>{ A.store.put(A.LAST,seen||o.id); history.go(-(state().d+1)); setTimeout(()=>{ if(leaving) location.href=o.from },1200) }
    if(A.still()) { go(); return }
    const i=list.findIndex(p=>p.personId===o.id), same=(!seen || seen===o.id) && i>=0, pic=same && photo(list[i]), L=[]
    const play=(el,kf,opt)=>{ const a=el.animate(kf,{fill:'both',easing:A.EASE,...opt}); L.push(a.finished.catch(()=>{})); return a }
    if(pic) {
      if(Math.abs(goal(i)-rail.scrollLeft)>VW*.8) jump(i)
      const fly=A.flyer(document,pic.src), to=A.seat(pic.w,pic.h,innerWidth,innerHeight), h=A.halo(document,to)
      veil.push(fly,h); works[i].classList.add('out')
      fly.fly(play,frameRect(i),to,{ms:520,frame:[1,1],easing:'cubic-bezier(.45,.05,.15,1)'})
      play(h,[{opacity:0},{opacity:.8}],{duration:520,easing:'ease'})
    }
    play(room,[{opacity:1},{opacity:0}],{duration:420,easing:'ease'}); play($('wall'),[{opacity:1},{opacity:0}],{duration:480,easing:'ease'})
    await Promise.all(L); go()
  }
  addEventListener('pageswap',e=>{ if(leaving && e.viewTransition) { e.viewTransition.ready.catch(()=>{}); e.viewTransition.skipTransition() } })
  addEventListener('pagehide',()=>{ if(origin()) A.store.put(A.LAST,seen||origin().id) })
  addEventListener('pageshow',e=>{ if(e.persisted) { wipe(); sync() } })

  /* ---------------------------------------------------------- 语言、筛选、前进后退 */
  function words() {
    lang=window.MGLang.get()
    const o=origin(), m=$('map')
    m.className=o?'back':''
    m.href=o?o.from:mapURL(null,lang)
    m.textContent=o?tr(['← 回到星图','← Back to the map']):tr(['打开星图 ↗','Open map ↗'])
    $('tomap').hidden=!o; if(o) $('tomap').href=o.from
    document.querySelector('.brand').href='../?lang='+lang
    const a=params(), keep=[a.get('era')||'',a.get('field')||'']
    era.replaceChildren(new Option(tr(['全部年代','All periods']),''))
    for(const n of new Set(data.people.map(century))) era.add(new Option(tr(n==='ancient'?['古代','Antiquity']:n==='unknown'?['生年待查','Birth year unknown']:[n+' 世纪出生','Born in '+n+'th c.']),n))
    field.replaceChildren(new Option(tr(['全部领域','All fields']),''))
    for(const [key,label] of Object.entries(data.fields)) field.add(new Option(tr(label),key))
    q.value=a.get('q')||''; era.value=keep[0]; field.value=keep[1]
    if(era.selectedIndex<0) era.selectedIndex=0
    if(field.selectedIndex<0) field.selectedIndex=0
    $('meta').textContent=tr(['仅列已核验的关联'+(data.pending.length?' · 另有 '+data.pending.length+' 组姓名线索待核验':'')+'。预览版，点击验收进行中。',
      'Verified links only'+(data.pending.length?' · '+data.pending.length+' other name matches pending review':'')+'. Preview, click testing in progress.'])
    if(!a.has('lang')) { a.set('lang',lang); history.replaceState(state(),'','?'+a) }
  }
  /** 地址 → 画面。返回地址里那个人的序号；-1 没有，-2 找不到 */
  function target() {
    const id=params().get('person')
    if(!id) return -1
    const i=list.findIndex(p=>p.personId===id)
    return i<0?-2:i
  }
  function lost(i) { if(i===-2) $('count').textContent=tr(['未找到指定人物，请从画廊中选择。','Profile unavailable. Choose from the gallery.']) }
  function sync() {
    if(dir.phase && params().get('lang')!==lang) { setTimeout(sync,260); return }
    words()
    if(JSON.stringify(filters())+lang!==sig) build(true)
    const i=target(); node=params().get('node')
    lost(i)
    if(i>=0 && dir.open<0 && !dir.phase) jump(i)
    if(i<0 && dir.open<0 && !dir.phase) return
    request(Math.max(-1,i))
  }
  function refilter() {
    const s=state()
    history.replaceState(s,'',urlOf(null)); build(false); rail.scrollLeft=0; walk()
  }
  q.oninput=era.onchange=field.onchange=e=>{ if(!e.isComposing) refilter() }
  q.oncompositionend=refilter
  $('reset').onclick=()=>{ q.value=era.value=field.value=''; refilter(); q.focus() }
  document.addEventListener('mg:lang',relang)
  function relang() {
    if(dir.phase) { setTimeout(relang,260); return }
    words(); build(true)
    if(dir.open>=0) { write(dir.open); fitArt() }
  }
  addEventListener('popstate',()=>{
    memo=history.state&&typeof history.state.d==='number'?history.state:{d:0}
    const l=params().get('lang')
    if((l==='zh'||l==='en') && l!==window.MGLang.get()) window.MGLang.set(l)
    sync()
  })
  let rz=0
  addEventListener('resize',()=>{ clearTimeout(rz); rz=setTimeout(async()=>{
    while(dir.phase) await new Promise(r=>setTimeout(r,60))
    /* 手机软键盘弹出来只压矮了窗口：不重挂 */
    if(rail.clientWidth!==VW || Math.abs(rail.clientHeight-lastH)>40 && document.activeElement!==q) { lastH=rail.clientHeight; build(true); drawWall() }
    if(dir.open>=0) fitArt()
  },140) })
  let lastH=0

  /* 墙上的星空：真图的坐标，画一次；走动时只平移 */
  function drawWall() {
    if(!sky) return
    const w=Math.round(innerWidth*1.24), h=innerHeight, d=Math.min(1.5,devicePixelRatio||1), c=stars.getContext('2d')
    stars.width=w*d; stars.height=h*d; stars.style.width=w+'px'; stars.style.height=h+'px'
    if(!c) return
    c.scale(d,d); c.globalCompositeOperation='lighter'
    let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9
    for(const [x,y] of sky) { x0=Math.min(x0,x); x1=Math.max(x1,x); y0=Math.min(y0,y); y1=Math.max(y1,y) }
    const k=Math.max(w/(x1-x0),h/(y1-y0))*1.04, ox=w/2-(x0+x1)/2*k, oy=h/2-(y0+y1)/2*k
    for(const [x,y,col] of sky) {
      const u=x*k+ox, v=y*k+oy, s=(Math.abs(x*17+y*3)%37)/37
      if(u<0||u>w||v<0||v>h) continue
      c.fillStyle=col; c.globalAlpha=.16+.4*s; c.beginPath(); c.arc(u,v,.5+s*.75,0,6.3); c.fill()
    }
  }

  /* ================================================= 开场 */
  words(); build(false); lastH=rail.clientHeight
  const first=target(); node=params().get('node'); lost(first)
  if(first>=0) jump(first)
  here=-1; walk()
  const skyReady=fetchJSON('./sky.json').then(s=>{ sky=s; drawWall(); watch(); if(dir.open>=0 && !dir.phase) fitArt() }).catch(()=>{ /* The gallery also works without the sky resource. */ })
  if(arrive && first>=0) {
    /* 第一套动画的后半：正中的画落到自己的画框上，墙与别的画亮起来，接着自动展开 */
    const w=works[first], img=w.querySelector('img')
    if(img) { img.onload=null; if(img.dataset.src) { img.src=img.dataset.src; img.removeAttribute('data-src') } img.classList.add('on'); await Promise.race([img.decode().catch(()=>{}),new Promise(r=>setTimeout(r,900))]) }
    root.classList.remove('arriving')
    const L=[], play=(el,kf,o)=>{ const a=el.animate(kf,{fill:'both',easing:A.EASE,...o}); L.push(a); return a }
    play($('wall'),[{opacity:0},{opacity:1}],{duration:620,easing:'ease'})
    play(room,[{opacity:0},{opacity:1}],{duration:560,delay:80,easing:'ease'})
    if(arrive.fly && img) {
      w.classList.add('out')
      arrive.fly.fly(play,arrive.seat,frameRect(first),{ms:600,delay:60,frame:[1,1],easing:'cubic-bezier(.45,.05,.15,1)'})
      play(arrive.halo,[{opacity:.8},{opacity:0}],{duration:600,easing:'ease'})
    }
    await Promise.all(L.map(a=>a.finished.catch(()=>{})))
    w.classList.remove('out'); L.forEach(a=>a.cancel()); arrive.fly?.remove(); arrive.halo?.remove()
    if(target()===first) request(first)
  } else {
    root.classList.remove('arriving'); arrive?.fly?.remove(); arrive?.halo?.remove()
    if(first>=0) request(first)
  }
  await skyReady
}
if(typeof document!=='undefined') init().catch(error=>{
  document.documentElement.classList.remove('arriving')
  window.MGArrive?.fly?.remove(); window.MGArrive?.halo?.remove()
  const c=document.getElementById('count'); if(c) c.textContent='人物画廊加载失败，请刷新。Could not load the gallery. Please reload.'
  console.error(error)
})
