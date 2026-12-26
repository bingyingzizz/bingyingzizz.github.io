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

export function profile(p, data, lang, selected) {
  const en = lang==='en'
  const tr = pair => pair[+en]
  const links = p.links
  const focus = links.find(l=>l.id===selected) || links[0]
  const local = p[lang]===p.native ? (en ? '' : p.en) : p[lang]
  const addition=data.extra?.[p.personId]
  const years=addition?.period ? tr(addition.period) : p.period?tr(p.period):p.years[1]===null ? tr([p.years[0]+' 年生','Born '+p.years[0]]) : p.years.join(' — ')
  const heading = en ? 'On the map' : '关联节点'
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
  let introHTML='<p class="intro">'+esc(tr(p.note))+'</p>',portrait=''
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
  if(photo){
    const credit=en?photo.credit:photo.creditZh,changes=en?photo.changes:photo.changesZh
    const width=Math.min(photo.width,240,Math.floor(310*photo.width/photo.height))
    const height=Math.round(width*photo.height/photo.width)
    const label=tr(['查看肖像','View portrait'])+' · '+(en?photo.type:photo.typeZh)
    portrait='<details data-portrait><summary>'+esc(label)+'</summary>'+
      '<img data-src="./'+esc(photo.src)+'" alt="'+esc(credit)+'" width="'+width+'" height="'+height+'" decoding="async" style="max-width:100%;height:auto">'+
      '<div class="sources" style="overflow-wrap:anywhere"><span>'+esc(credit)+'</span><span>'+esc(changes)+'</span>'+
      source([photo.title,photo.source])+(photo.parent?source([tr(['原图','Parent image']),photo.parent]):'')+
      source([photo.license,photo.licenseURL])+'</div></details>'
  }

  return '<div class="identity">'+
    '<a id="window" href="'+mapURL(focus.id,lang)+'" aria-label="'+esc(focus[lang])+'"><canvas aria-hidden="true"></canvas><i></i></a>'+
    '<div class="nameplate"><div class="dates"><span>'+years+'</span> · '+indexFields(p).map(k=>tr(data.fields[k])).join(' · ')+'</div>'+
    '<h2 lang="'+p.lang+'">'+esc(p.native)+'</h2>'+(local?'<div class="local">'+esc(local)+'</div>':'')+'</div></div>'+
    ''+introHTML+portrait+'<h3>'+heading+'</h3>'+rows+
    '<div class="sources"><span>'+(en?'Sources':'出处')+'</span>'+citations.map((c,i)=>'<span>['+(i+1)+'] '+source(c)+'</span>').join('')+'</div>'
}

// One static projection of R5's existing node positions. The central spark is the linked concept.
function drawSky(canvas,focus,sky) {
  const box = canvas.getBoundingClientRect()
  if(!box.width || !box.height) return
  const dpr = Math.min(2,devicePixelRatio||1)
  canvas.width = Math.round(box.width*dpr)
  canvas.height = Math.round(box.height*dpr)
  const ctx = canvas.getContext('2d')
  if(!ctx) return
  ctx.scale(dpr,dpr)
  const w=box.width, h=box.height, ox=w*.73, oy=h*.45, scale=Math.min(w,h)/1650
  ctx.globalCompositeOperation='lighter'
  for(const [x,y,color] of sky) {
    const u=ox+(x-focus.xy[0])*scale, v=oy+(y-focus.xy[1])*scale
    if(u<0 || u>w || v<0 || v>h) continue
    const light = (Math.abs(x*17+y*3)%37)/37
    ctx.fillStyle=color
    ctx.globalAlpha=.24+.56*light
    ctx.beginPath()
    ctx.arc(u,v,.42+light*.85,0,Math.PI*2)
    ctx.fill()
    if(light>.94) {
      ctx.globalAlpha=.13
      ctx.beginPath()
      ctx.arc(u,v,3.4,0,Math.PI*2)
      ctx.fill()
    }
  }
  const spark=window.MG?.starlight?.spark({dark:true})
  ctx.globalAlpha=1
  if(spark) ctx.drawImage(spark,ox-30,oy-30,60,60)
}

async function init() {
  const [data,extra] = await Promise.all([fetchJSON('./catalog.json'), fetchJSON('./approved.json').catch(()=>({}))])
  data.extra=extra
  const q=$('q'), era=$('era'), field=$('field'), names=$('names'), detail=$('detail')
  let lang,sky,watch,focusNode
  const tr = pair => pair[+(lang==='en')]
  const params = () => new URLSearchParams(location.search)
  const readFilters = () => ({q:q.value,era:era.value,field:field.value})
  const personURL = person => {
    const args = new URLSearchParams({lang})
    if(person) args.set('person',person.personId)
    for(const [k,v] of Object.entries(readFilters())) if(v) args.set(k,v)
    return '?'+args
  }
  function show(p,from) {
    watch?.disconnect()
    focusNode=null
    detail.hidden=false
    if(!p) {
      const term = normalize(q.value)
      const pending = term && data.pending.some(group=>group.some(s=>normalize(s).includes(term)))
      detail.textContent = pending ? tr(['此姓名仍待核验，暂未收录人物资料。','This name is awaiting verification. No profile is available yet.']) :
        tr(['没有符合条件的人物，请调整姓名或筛选条件。','No matches. Try a different name or filter.'])
      detail.className='empty'
      document.title=tr(['数学人物','Mathematicians'])+' · MathGalaxy'
      return
    }
    document.title=p.native+' · MathGalaxy'
    const focus=p.links.find(l=>l.id===from)||p.links[0]
    detail.style.setProperty('--tone',focus.color)
    detail.className=''
    detail.innerHTML=profile(p,data,lang,from)
    bindPortrait(detail)
    focusNode=focus
    attachSky()
  }
  function attachSky() {
    const canvas=detail.querySelector('canvas'), focus=focusNode
    if(!sky || !focus || !canvas) return
    const redraw=()=>drawSky(canvas,focus,sky)
    if('ResizeObserver' in window) {
      watch=new ResizeObserver(redraw)
      watch.observe(canvas)
    } else redraw()
  }
  function render(filterChange=false) {
    const args=params()
    const matches=filterPeople(data.people,readFilters())
    const chosen=args.get('person')
    const found=matches.find(p=>p.personId===chosen)
    const invalid=!filterChange && chosen && !found
    const active=invalid ? null : found || (!chosen && matches.find(p=>p.personId==='person.pavel-urysohn')) || matches[0]
    if(filterChange) history.replaceState(null,'',personURL(active))
    $('count').textContent=tr(['按年代 · '+matches.length+' 人','By period · '+matches.length])
    $('reset').hidden=!(q.value||field.value||era.value)
    names.innerHTML=matches.map(p=>{
      const label=lang==='zh'?p.zh:(p.en===p.native?tr(data.fields[p.field]):p.en)
      const compact=p.lang==='uk'?p.native.split(' ')[0] : p.native.length>22 && p.native.includes(' ')?p.native.split(' ').map((s,i,a)=>i<a.length-1?s[0]+'.':s).join(' '):p.native
      return '<a data-person="'+p.personId+'" href="'+personURL(p).replaceAll('&','&amp;')+'"'+
        (active===p?' aria-current="page"':'')+' style="--tone:'+p.links[0].color+'"><time>'+(p.years[0]===null?'—':p.years[0]<0?tr(['约前','c. '])+Math.abs(p.years[0]):p.years[0])+'</time>'+
        '<span><b lang="'+p.lang+'"><span class="full">'+esc(p.native)+'</span><span class="short">'+esc(compact)+'</span></b><small>'+esc(label)+'</small></span></a>'
    }).join('')
    const current=names.querySelector('[aria-current]')
    if(current && names.scrollWidth>names.clientWidth) names.scrollLeft=current.offsetLeft-(names.clientWidth-current.offsetWidth)/2
    if(current && names.scrollHeight>names.clientHeight && (current.offsetTop<names.scrollTop || current.offsetTop+current.offsetHeight>names.scrollTop+names.clientHeight)) names.scrollTop=current.offsetTop-(names.clientHeight-current.offsetHeight)/2
    show(active,filterChange?null:args.get('node'))
    if(invalid) {
      detail.textContent=tr(['未找到指定人物，请从目录中选择。','Profile unavailable. Choose a name from the index.'])
    }
  }
  function restore() {
    lang=window.MGLang.get()
    const a=params()
    $('map').href=mapURL(null,lang)
    document.querySelector('.brand').href='../?lang='+lang
    q.value=a.get('q')||''
    era.replaceChildren(new Option(tr(['全部年代','All periods']),''))
    for(const n of new Set(data.people.map(century))) {
      const label=n==='ancient'?['古代','Antiquity']:n==='unknown'?['生年待查','Birth year unknown']:[n+' 世纪出生','Born in '+n+'th c.']
      era.add(new Option(tr(label),n))
    }
    field.replaceChildren(new Option(tr(['全部领域','All fields']),''))
    for(const [key,label] of Object.entries(data.fields)) field.add(new Option(tr(label),key))
    era.value=a.get('era')||''
    field.value=a.get('field')||''
    if(era.selectedIndex<0) era.selectedIndex=0
    if(field.selectedIndex<0) field.selectedIndex=0
    $('meta').textContent=tr(['收录 '+data.people.length+' 人 · 仅列已选关联'+(data.pending.length?' · 另有 '+data.pending.length+' 组姓名线索待核验':''),
      data.people.length+' profiles · Selected links only'+(data.pending.length?' · '+data.pending.length+' other name matches pending review':'')])
    if(!a.has('lang')) {
      a.set('lang',lang)
      history.replaceState(null,'','?'+a)
    }
    render()
  }
  names.addEventListener('click',e=>{
    const link=e.target.closest('a[data-person]')
    if(!link || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button) return
    e.preventDefault()
    history.pushState(null,'',link.href)
    render()
    names.querySelector('[aria-current]').focus({preventScroll:true})
  })
  q.oninput=era.onchange=field.onchange=event=>{if(!event.isComposing) render(true)}
  q.oncompositionend=()=>render(true)
  $('reset').onclick=()=>{q.value=era.value=field.value='';render(true);q.focus()}
  document.addEventListener('mg:lang',restore)
  window.addEventListener('popstate',()=>{
    const l=params().get('lang')
    if((l==='zh'||l==='en') && l!==window.MGLang.get()) window.MGLang.set(l)
    else restore()
  })
  restore()
  try {
    sky=await fetchJSON('./sky.json')
    attachSky()
  } catch { /* The index and direct links also work without canvas or the sky resource. */ }
}
if(typeof document!=='undefined') init().catch(error=>{
  $('detail').textContent='人物索引加载失败，请刷新。Could not load the index. Please reload.'
  console.error(error)
})

export function bindPortrait(container){
 const el=container.querySelector('details[data-portrait]')
 if(!el)return
 el.addEventListener('toggle',()=>{
   const img=el.querySelector('img[data-src]')
   if(!el.open||!img)return
   img.onerror=()=>el.remove()
   img.src=img.dataset.src
   img.removeAttribute('data-src')
 })
}
