const API='/portfolio/api/projects';
const $=id=>document.getElementById(id);
const year=$('year'); if(year) year.textContent=new Date().getFullYear();
function ytId(url){try{const u=new URL(url);if(u.hostname.includes('youtu.be'))return u.pathname.slice(1);if(u.hostname.includes('youtube.com'))return u.searchParams.get('v')||u.pathname.split('/').filter(Boolean).pop();}catch(e){}return ''}
function safe(s=''){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function card(p){return `<article class="project-card"><div class="project-image">${p.image_url?`<img src="${safe(p.image_url)}" alt="${safe(p.title)}" loading="lazy" onerror="this.style.display='none'">`:`<div class="image-placeholder">A.</div>`}</div><div class="project-info"><div class="tag">${safe(p.category||'Project')}${p.featured?' · Featured':''}</div><h3>${safe(p.title)}</h3><p>${safe(p.description||'A featured AdCypherByte project.')}</p>${p.project_url?`<a class="text-link" href="${safe(p.project_url)}" target="_blank" rel="noopener noreferrer">View project ↗</a>`:''}</div></article>`}
function videoCard(p,id){return `<article class="video-card"><div class="video-frame"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}" title="${safe(p.title)}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div><div class="video-meta"><h3>${safe(p.title)}</h3><p>${safe(p.description||'Featured video')}</p></div></article>`}
async function load(){const projectsEl=$('projects'),videosEl=$('videos-grid');if(!projectsEl&&!videosEl)return;try{const r=await fetch(API);if(!r.ok)throw Error();const data=await r.json();const projects=data.filter(p=>!p.youtube_url);const videos=data.filter(p=>p.youtube_url&&ytId(p.youtube_url));if(projectsEl)projectsEl.innerHTML=projects.length?projects.map(card).join(''):'<div class="empty-state">Projects will be added here as they are published.</div>';if(videosEl)videosEl.innerHTML=videos.length?videos.map(p=>videoCard(p,ytId(p.youtube_url))).join(''):'<div class="empty-state">Featured videos will appear here when published.</div>'}catch(e){if(projectsEl)projectsEl.innerHTML='<div class="empty-state">Portfolio content could not load. Please check the site API and database configuration.</div>';if(videosEl)videosEl.innerHTML='<div class="empty-state">Video content is temporarily unavailable.</div>'}}
load();

// Accessible pause/play control for the homepage technology logo marquee.
const technologyPause=document.getElementById('technology-pause');
const technologyMarquee=document.getElementById('technology-marquee');
if(technologyPause&&technologyMarquee){
  technologyPause.addEventListener('click',()=>{
    const paused=technologyPause.getAttribute('aria-pressed')==='true';
    technologyPause.setAttribute('aria-pressed',String(!paused));
    technologyPause.setAttribute('aria-label',paused?'Pause technology logo movement':'Play technology logo movement');
    technologyMarquee.closest('.technology-strip').classList.toggle('is-paused',!paused);
  });
}
