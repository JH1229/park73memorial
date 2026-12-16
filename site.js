(function(){
const P=tributes;
function esc(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function byline(p){return '<b>'+esc(p.name)+'</b> · '+esc(p.role)}
var fl=document.getElementById('feat-list');
fl.innerHTML=['khatib','ieee','sh-park','kimdh'].map(function(id){return P.filter(function(p){return p.id===id})[0]}).filter(Boolean).map(function(p){
 var img=p.cardimg?'<img alt="'+esc(p.cardalt||'')+'" src="'+p.cardimg+'">':'';
 return '<a class="card" href="#/post/'+p.id+'">'+img+'<div class="cb">'+(p.keyen?'<p class="qe">“'+(p.leaden?esc(p.leaden)+' ':'')+esc(p.keyen)+'”</p>':'')+(p.leaden?'<p class="q" style="margin-bottom:10px">'+esc(p.leadko)+'</p>':'')+'<p class="q">'+esc(p.key)+'</p><p class="by">'+byline(p)+'</p><span class="more">전문 읽기 →'+(p.pdf?' · PDF 원문 첨부':'')+'</span></div></a>';
}).join('');
var groups=['전체'].concat(P.map(function(p){return p.group}).filter(function(g,i,a){return a.indexOf(g)===i}));
var cur='전체';
function drawBoard(){
 document.getElementById('chips').innerHTML=groups.map(function(g){return '<button class="chip'+(g===cur?' on':'')+'" data-g="'+g+'">'+g+'</button>'}).join('');
 var items=P.filter(function(p){return cur==='전체'||p.group===cur});
 document.getElementById('blist').innerHTML=items.map(function(p){var n=P.indexOf(p)+1;
  return '<a class="row" href="#/post/'+p.id+'"><span class="n">'+n+'</span><p class="t">'+esc(p.key)+'</p><p class="m">'+byline(p)+'</p></a>'}).join('');
 Array.prototype.forEach.call(document.querySelectorAll('.chip'),function(b){b.onclick=function(){cur=b.getAttribute('data-g');drawBoard()}});
}
function drawPost(id){
 var i=P.findIndex(function(p){return p.id===id});if(i<0){location.hash='#/board';return}
 var p=P[i],h='';
 h+='<p class="eyebrow sans" style="font-size:12px;letter-spacing:.24em;color:var(--green);margin:0 0 14px">'+esc(p.group)+'</p>';
 h+='<h1>'+esc(p.key)+'</h1><p class="who">'+byline(p)+'</p><p class="src">'+(p.link&&p.link.indexOf('convergence.snu.ac.kr')>=0?'<a href="'+p.link+'" target="_blank" rel="noopener" style="color:inherit;text-decoration:underline;text-underline-offset:3px">'+esc(p.source)+'</a>':esc(p.source))+'</p>';
 if(p.photo)h+='<img alt="오사마 카팁 교수와 박재흥 교수" src="'+p.cardimg+'"><p class="cap">오사마 카팁 교수와 함께, 서울대 DYROS 연구실에서</p>';
 if(p.video)h+='<a href="https://www.youtube.com/watch?v='+p.video+'" target="_blank" rel="noopener" style="display:block;position:relative;width:100%;aspect-ratio:16/9;margin:0 0 24px;'+(p.videoposter?'background:#000 url('+p.videoposter+') center/cover':'background:linear-gradient(135deg,#1b2a2f,#0e1417)')+';text-decoration:none;color:#fff;border:1px solid #2a3a40"><span style="position:absolute;left:50%;top:46%;width:72px;height:72px;margin:-36px 0 0 -36px;border-radius:50%;background:rgba(255,255,255,.92)"></span><span style="position:absolute;left:50%;top:46%;margin:-14px 0 0 -9px;border-style:solid;border-width:14px 0 14px 24px;border-color:transparent transparent transparent #111"></span><span style="position:absolute;left:0;right:0;bottom:16px;text-align:center;font-size:14px;letter-spacing:.04em">'+esc(p.videolabel||'영상 보기 (YouTube)')+'</span></a>';
 if(p.pending){h+='<div class="pend">'+esc(p.body[0])+'</div>'}
 else if(p.lang==='both'){p.body.forEach(function(b){h+='<p class="en">'+esc(b[0])+'</p><p class="ko">'+esc(b[1])+'</p>'});}
 else{p.body.forEach(function(b){h+='<p class="pp">'+esc(b)+'</p>'});}
 if(p.sign)h+='<p class="sg">'+esc(p.sign)+'</p>';
 if(p.note)h+='<p class="nt">'+esc(p.note)+'</p>';
 if(p.letter)h+='<p class="nt" style="margin-top:28px">'+(p.letterlabel||'편지 전문 (원문 이미지)')+'</p><img alt="'+(p.letteralt||'오사마 카팁 교수의 추모 편지 전문')+'" src="'+p.letter+'" style="width:100%;height:auto;border:1px solid #ddd">';
 if(p.link&&p.link.indexOf('convergence.snu.ac.kr')<0)h+='<p style="margin:20px 0 0"><a class="btn2" href="'+p.link+'" target="_blank" rel="noopener">'+esc(p.linklabel||'스탠퍼드 로보틱스연구소 홈페이지')+'</a></p>';
 if(p.pdf)h+='<p style="margin:20px 0 0"><a class="btn2" href="'+p.pdf+'" target="_blank" rel="noopener">전문 PDF 열기 (IEEE 추모글 원문)</a></p>';
 var pv=P[i-1],nx=P[i+1];
 h+='<div class="pn"><span>'+(pv?'<a href="#/post/'+pv.id+'">← '+esc(pv.name)+'</a>':'')+'</span><span style="text-align:right">'+(nx?'<a href="#/post/'+nx.id+'">'+esc(nx.name)+' →</a>':'')+'</span></div>';
 document.getElementById('post').innerHTML=h;
}
const views = Array.from(document.querySelectorAll('main[id^="view-"]'));
const robotVideos = [...document.querySelectorAll('.robot-video[data-video-id]')];
const robotPage = document.getElementById('view-robots');
let activeRobotFrame = null;
let videoUpdatePending = false;

function playVisibleRobotVideo() {
 let video;
 let closestDistance = Infinity;
 if (robotPage && !robotPage.hidden && ['http:', 'https:'].includes(location.protocol)) {
  const viewportHeight = window.innerHeight;
  const focusLine = window.scrollY === 0 ? 0 : viewportHeight * 0.6;
  for (const slot of robotVideos) {
   const {top, bottom, height} = slot.getBoundingClientRect();
   const visibleHeight = Math.min(bottom, viewportHeight) - Math.max(top, 0);
   const distance = Math.abs((top + bottom) / 2 - focusLine);
   if (visibleHeight > height / 2 && distance < closestDistance) {
    video = slot;
    closestDistance = distance;
   }
  }
 }
 if (activeRobotFrame?.parentElement === video) return;
 activeRobotFrame?.remove();
 activeRobotFrame = null;
 if (!video) return;

 const frame = document.createElement('iframe');
 frame.src = 'https://www.youtube-nocookie.com/embed/' + video.dataset.videoId + '?autoplay=1&mute=1&playsinline=1';
 frame.title = video.dataset.videoTitle;
 frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
 frame.allowFullscreen = true;
 frame.referrerPolicy = 'strict-origin-when-cross-origin';
 video.append(frame);
 activeRobotFrame = frame;
}

function queueRobotVideoUpdate() {
 if (!robotPage || robotPage.hidden || videoUpdatePending) return;
 videoUpdatePending = true;
 window.requestAnimationFrame(() => {
  videoUpdatePending = false;
  playVisibleRobotVideo();
 });
}

window.addEventListener('scroll', queueRobotVideoUpdate, {passive: true});
window.addEventListener('resize', queueRobotVideoUpdate);

function show(view) {
 views.forEach(function(page) {
  const active = page.id === 'view-' + view;
  page.hidden = !active;
  page.classList.toggle('on', active);
 });
 playVisibleRobotVideo();
}
function route(){
 var h=location.hash||'#/';
 if(h.indexOf('#/post/')===0){show('post');drawPost(h.slice(7));window.scrollTo({top:0,behavior:'instant'})}
 else if(h==='#/schedule' && document.getElementById('view-schedule')){show('schedule');window.scrollTo({top:0,behavior:'instant'})}
 else if(h==='#/robots'){window.scrollTo({top:0,behavior:'instant'});show('robots')}
 else if(h==='#/board'){show('board');drawBoard();window.scrollTo({top:0,behavior:'instant'})}
 else{show('main');if(h.length>2&&h.charAt(1)!=='/'){var el=document.getElementById(h.slice(1));if(el)el.scrollIntoView()}else{window.scrollTo({top:0,behavior:'instant'})}}
}
window.addEventListener('hashchange',route);route();
if (location.hash && !location.hash.startsWith('#/')) {
 window.addEventListener('load', function () {
  const section = document.getElementById(location.hash.slice(1));
  if (section) section.scrollIntoView({behavior:'instant'});
 }, {once:true});
}
})();
