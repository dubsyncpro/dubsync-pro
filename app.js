// Deployment settings. Use public HTTPS URLs for the ZIP and both checkout pages.
const CHECKOUT_URL_INTL = "https://dubsyncpro.gumroad.com/l/studio";
const CHECKOUT_URL_BR = "https://mpago.la/1yVzCRk";
const DOWNLOAD_ZIP_URL = "https://github.com/dubsyncpro/dubsync-pro/releases/download/v1.0.0/DubSync-Pro-1.0.0-Windows-x64.zip";
const FFMPEG_SOURCE_URL = ""; // Optional mirror of the complete corresponding sources.
const email='dubsyncpro.support@gmail.com';
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const icons={
  move:'M2 12h20M6 8l-4 4 4 4m12-8 4 4-4 4',
  info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 16v-5M12 7v.3',
  plus:'M4 12h16M12 4v16',
  mic:'M8 6a4 4 0 0 1 8 0v5a4 4 0 1 1-8 0zM5 10v1a7 7 0 1 0 14 0v-1M12 18v4M8 22h8',
  fit:'M9 4H4v5M15 4h5v5M4 15v5h5M20 15v5h-5',
  up:'M5 19 19 5M6 5h13v13',down:'M12 4v16m-7-7 7 7 7-7',
  menu:'M3 6h18M3 12h18M3 18h18',close:'M5 5l14 14M19 5 5 19',
  wave:'M1 10v4m3-7v10m3-14v18m3-13v8m3-11v14m3-18v22m3-16v10m3-7v4',
  windows:'M2 2h9v9H2zm11 0h9v9h-9zM2 13h9v9H2zm11 0h9v9h-9z',
  play:'M5 3.8Q5 1 7.5 2.4L21 10.6q2.2 1.4 0 2.8L7.5 21.6Q5 23 5 20.2Z',
  film:'M3 4h18v16H3zM7 4v16M17 4v16M3 9h4m10 0h4M3 15h4m10 0h4',
  layers:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
  speed:'M3 18a10 10 0 1 1 18 0zM12 14l4-6M5 12h1m12 0h1M8 7l.5 1M12 5v1',
  shield:'M12 2c3 2 6 3 9 3v6c0 5-4 9-9 11-5-2-9-6-9-11V5c3 0 6-1 9-3zM8.5 12l2.5 2.5 5-5',
  movie:'M2 6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2zM10 9l5 3-5 3z',
  cut:'M9 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM8 8l12 12M8 16 20 4',
  replay:'M3 4v6h6M3 10a9 9 0 1 1 1 7',
  download:'M12 2v13m-5-5 5 5 5-5M3 15v5h18v-5',
  copy:'M9 9h12v12H9zM5 15H3V3h12v2',check:'M4 12l5 5L20 6'
};
function icon(name){
  const filled=['windows','play'].includes(name);
  return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="'+(filled?'currentColor':'none')+'" stroke="currentColor" stroke-width="'+(filled?0:1.85)+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[name]+'"/></svg>'
}
all('[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon));
let pt=false,manualMarket=false,market='INTL',selected=0;
const t=(en,br)=>pt?br:en;
const set=(s,v)=>$(s).textContent=v;
const textNodes=all('[data-pt]').map(el=>[el,el.textContent]);
const scenarios=[
  {
    title:['Cross-language GCC-PHAT','GCC-PHAT entre idiomas'],
    body:['The English original and Portuguese dub shared effects and background sounds. The engine matched those sounds across five windows, even with different voices.','O original em inglês e a dublagem em português têm efeitos e sons de fundo em comum. O motor alinhou esses sons em cinco janelas, mesmo com vozes diferentes.'],
    stats:[['Matching windows','Janelas concordantes','5 / 5'],['Applied delay','Atraso aplicado','+20.875 ms','+20,875 ms'],['Verified blocks','Blocos verificados','123 / 253']]
  },
  {
    title:['PAL 25 → 23.976 fps','PAL 25 → 23,976 fps'],
    body:['A PAL-speed dub with 9.5 s of added delay was matched to a 29.97 fps video. The exported WAV had the same residual at 65, 503 and 929 seconds.','A faixa em velocidade PAL com 9,5 s de atraso adicional foi alinhada ao vídeo de 29,97 fps. O WAV exportado apresentou o mesmo resíduo aos 65, 503 e 929 segundos.'],
    stats:[['Speed factor','Fator de velocidade','0.959041×','0,959041×'],['Trim after correction','Corte após correção','9.885 s','9,885 s'],['WAV residual','Resíduo no WAV','1.125 ms','1,125 ms']]
  },
  {
    title:['Incompatible cut protection','Proteção contra cortes incompatíveis'],
    body:['An internal edit changed the timing midway through the dub. A single shift could not align both sides of the cut, so the app withheld export and recommended review.','Um corte interno mudou o tempo da dublagem. Um deslocamento único não alinhou os dois lados do corte. O aplicativo bloqueou a exportação e recomendou revisão.'],
    stats:[['Matching windows','Janelas concordantes','0 / 5'],['Edition','Edição','Incompatible','Incompatível'],['Export','Exportação','Blocked','Bloqueada']]
  }
];
const questions=[
 ['Does DubSync Pro translate or generate voices?','O DubSync Pro traduz ou gera vozes?',
 'No. Bring a video with its original audio and an existing dub. The app compares the recordings for shared sounds and patterns. A completely new recording with no common cues may need manual alignment.',
 'Não. Use um vídeo com o áudio original e uma dublagem já gravada. O aplicativo procura sons e padrões em comum. Uma gravação sem referências compartilhadas pode exigir alinhamento manual.'],
 ['What if the two versions have different cuts?','E se as versões tiverem cortes diferentes?',
 'A constant offset and a global speed adjustment cannot restore missing scenes. If the engine detects incompatible timing, it recommends review. Sampling can miss local edits, so always check the beginning, middle and end.',
 'Um ajuste global de tempo e velocidade não recupera cenas ausentes. Se detectar tempos incompatíveis, o motor recomenda revisão. A análise por amostragem pode deixar passar cortes locais. Confira o início, o meio e o fim.'],
 ['Which files can I use and export?','Quais arquivos posso usar e exportar?',
 'Use a video at least two minutes long. Supported inputs include MP4, MKV, MOV, AVI, WAV, FLAC, AAC, MP3 and M4A, depending on the codecs. Export WAV or AAC, or copy compatible video to MKV or MP4 with the two selected audio tracks in AAC. Subtitles, chapters and extra tracks are omitted.',
 'Use um vídeo com pelo menos dois minutos. As entradas incluem MP4, MKV, MOV, AVI, WAV, FLAC, AAC, MP3 e M4A, dependendo dos codecs. Exporte WAV ou AAC, ou copie o vídeo compatível para MKV ou MP4 com as duas faixas selecionadas em AAC. Legendas, capítulos e faixas extras ficam de fora.'],
 ['Which speed differences can it correct?','Quais diferenças de velocidade ele corrige?',
 'The mix analysis tests 25 ↔ 23.976 and 25 ↔ 24 fps in both directions. It requires acoustic evidence across the recording. A timing result from one test is not a guarantee for other tracks.',
 'A análise da mixagem testa 25 ↔ 23,976 e 25 ↔ 24 fps nos dois sentidos. Ela exige evidências acústicas ao longo da gravação. A precisão medida em um teste pode variar em outras faixas.'],
 ['Do my files leave my computer?','Meus arquivos saem do computador?',
 'Analysis, export and license validation run locally on Windows x64. No upload is required. Downloading the app, paying and receiving the key by email require internet access.',
 'Análise, exportação e validação da licença ocorrem localmente no Windows x64, sem enviar sua mídia. Você usa a internet para baixar, pagar e receber a chave por e-mail.'],
 ['How do activation and refunds work?','Como funcionam a ativação e o reembolso?',
 'Once your payment is confirmed, you get immediate access to the instructions page. Your personal activation key (DSP1-...) is sent to the email address you used for your purchase. Paste it into DubSync Pro. One license covers one holder and up to two personal computers for version 1.x. Email support with your order number to request a refund. The policy provides 7 days in Brazil and 14 days in the EU, even after activation, without limiting more favorable rights.',
 'Após a confirmação do pagamento, você recebe a página de instruções imediatamente e sua chave de ativação pessoal (DSP1-...) é enviada para o e-mail da compra. Cole a chave no DubSync Pro. Uma licença cobre um titular e até dois computadores pessoais na versão 1.x. Para pedir reembolso, envie o número do pedido ao suporte. A política prevê 7 dias no Brasil e 14 dias na UE, mesmo após ativação, preservando direitos mais favoráveis.']
];
const documents=[
 ['EULA','EULA','EULA'],['PRIVACY-POLICY','Privacy Policy','Política de privacidade'],
 ['TERMS-OF-USE','Terms of Use','Termos de uso'],['REFUND-POLICY','Refund Policy','Política de reembolso'],
 ['THIRD-PARTY-NOTICES','Third-Party Notices · LGPL','Avisos de terceiros · LGPL']
];
function external(value){
  try{const url=new URL(value);return url.protocol==='https:'?url.href:null}catch{return null}
}
function offer(){
  const br=market==='BR',url=(br && external(CHECKOUT_URL_BR)) || external(CHECKOUT_URL_INTL);
  all('[data-country]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.country===market));
  set('#price',br?'R$ 99,90':'US$ 29');
  $('.amount del').hidden=$('.offer').hidden=br;
  $('#buy-header').href=$('#buy').href=url||'mailto:'+email+'?subject='+encodeURIComponent('DubSync Pro 1.x · '+market);
  set('#buy span',url?t('Get Pro','Comprar Pro'):t('Contact sales','Falar com a equipe'));
  set('#availability',url?'':t('Online checkout is unavailable. Email us for purchase details.','Checkout indisponível. Fale conosco por e-mail para saber como comprar.'));
}
function render(){
  document.documentElement.lang=t('en','pt-BR');
  document.title='DubSync Pro — Studio Edition | '+t('Offline dubbing sync for Windows','Sincronia de dublagem offline para Windows');
  textNodes.forEach(([el,en])=>el.textContent=t(en,el.dataset.pt));
  all('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===t('en','pt')));
  $('#exit-tour').ariaLabel=$('#close').ariaLabel=$('#stop').ariaLabel=t('Close','Fechar');
  $('#seek').ariaLabel=t('Position on the illustrated timeline','Posição na linha do tempo ilustrativa');
  selectStep(currentStep);
  const download=external(DOWNLOAD_ZIP_URL);
  $('#zip').href=download||'mailto:'+email+'?subject='+encodeURIComponent(t('Request free download','Solicitar download gratuito')+' · DubSync Pro 1.0.0 Windows x64');
  if(!download){
    set('.cta a span',t('Try for free','Testar grátis'));
    set('#zip span',t('Request download by email','Pedir download por e-mail'));
  }
  $('#watch').ariaLabel=t('Play official film, 35 seconds','Reproduzir comercial oficial de 35 segundos');
  const yes=icon('check')+'<span class="sr">'+t('Yes','Sim')+'</span>';
  const rows=[
    [t('Unlimited analyses','Análises ilimitadas'),yes,yes],
    [t('Offline processing','Processamento offline'),yes,yes],
    [t('PAL speed correction','Correção PAL'),yes,yes],
    [t('Export after confirmation','Exportação após confirmação'),t('First 30 s','Primeiros 30 s'),t('Full length','Integral')],
    [t('Video stream copy¹','Cópia de vídeo¹'),t('Preview','Prévia'),t('Full length','Integral')],
    [t('License','Licença'),t('Free','Grátis'),t('One-time · 1.x','Única · 1.x')]
  ];
  $('#compare').innerHTML=rows.map(r=>'<tr>'+r.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('');
  const open=all('details').map(el=>el.open);
  $('#questions').innerHTML=questions.map(([a,b,c,d],i)=>'<details '+(open[i]?'open':'')+'><summary>'+t(a,b)+'</summary><p>'+t(c,d)+'</p></details>').join('');
  $('#legal').innerHTML=documents.map(([k,a,b])=>'<a href="assets/legal/'+k+'.txt" data-doc="'+k+'">'+t(a,b)+'</a>').join('');
  offer();scenario(false)
}
function showDoc(id){
  if(!window.legalDocs?.[id])return;
  const [,a,b]=documents.find(d=>d[0]===id);
  set('#doc-title',t(a,b));
  const raw=window.legalDocs[id];
  const section=raw.split(t('[en-US]','[pt-BR]'))[1].split(/\n\[(?:en-US|es-419|common)\]/)[0];
  set('#text',section.trim()+(raw.includes('[common]')?'\n\n'+raw.split('[common]')[1].trim():''));
  $('#original').href='assets/legal/'+id+'.txt';
  const urls=id==='THIRD-PARTY-NOTICES'?[
    ['LGPL v3','assets/legal/LGPL-3.0.txt'],['GPL v3','assets/legal/GPL-3.0.txt'],
    ['FFmpeg · 8cae55430e','https://github.com/FFmpeg/FFmpeg/tree/8cae55430e'],
    [t('Build scripts','Scripts de compilação'),'https://github.com/FFmpeg-Builds/FFmpeg-Builds/tree/f9657781b2b015692f7de1cbb54cb5a8301eb323'],
    [external(FFMPEG_SOURCE_URL)?t('Corresponding source','Código-fonte correspondente'):t('Request source files by email','Solicitar fontes por e-mail'),external(FFMPEG_SOURCE_URL)||'mailto:'+email+'?subject=FFmpeg%208cae55430e%20source']
  ]:[];
  $('#source').replaceChildren(...urls.map(([label,url])=>{const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener';a.textContent=label;return a}));
  $('#legal-view').showModal();$('.paper').scrollTop=0;
}
document.addEventListener('click',e=>{
  const doc=e.target.closest('[data-doc]');
  if(doc&&window.legalDocs?.[doc.dataset.doc]){e.preventDefault();showDoc(doc.dataset.doc)}
  if(e.target instanceof HTMLDialogElement){
    const r=e.target.getBoundingClientRect();
    if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom)e.target.close()
  }
  const nav=$('nav');
  const menuPress=e.target.closest('#menu');
  if(menuPress)nav.classList.toggle('open');else nav.classList.remove('open');
  $('#menu').setAttribute('aria-expanded',nav.classList.contains('open'));
  $('#menu').innerHTML=icon(nav.classList.contains('open')?'close':'menu');
  if(menuPress&&nav.classList.contains('open'))nav.querySelector('a').focus({preventScroll:true});
});
document.addEventListener('focusin',e=>{
  if($('nav').classList.contains('open')&&!e.target.closest('header'))$('#menu').click()
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('nav').classList.contains('open')){$('#menu').click();$('#menu').focus()}});
all('[data-lang]').forEach(b=>b.onclick=()=>{pt=b.dataset.lang==='pt';if(!manualMarket)market=pt?'BR':'INTL';render()});
all('[data-country]').forEach(b=>b.onclick=()=>{manualMarket=true;market=b.dataset.country;offer()});
let timer;
$('#copy').onclick=async()=>{
  const el=$('#checksum'),value=el.textContent;
  let copied=true;
  try{await navigator.clipboard.writeText(value)}catch{
    const range=document.createRange();range.selectNodeContents(el);
    const selection=getSelection();selection.removeAllRanges();selection.addRange(range);
    try{copied=document.execCommand('copy')}catch{copied=false}
  }
  set('#copy span',copied?t('Copied','Copiado'):t('Press Ctrl+C','Use Ctrl+C'));
  clearTimeout(timer);timer=setTimeout(()=>set('#copy span',t('Copy','Copiar')),2800)
};

// The film is loaded only when requested. Closing it stops audio immediately.
const film=$('#film'), video=$('#video');
const pausedAnimations=[];
video.addEventListener('error',()=>$('#videoError').hidden=false);
$('#watch').onclick=async()=>{
  film.showModal();
  cancelAnimationFrame(navFrame);
  navFrame=0;
  cancelAnimationFrame(frame);
  for(const animation of document.getAnimations()){
    if(animation.playState==='running' && !film.contains(animation.effect?.target)){
      animation.pause();
      pausedAnimations.push(animation);
    }
  }
  $('#videoError').hidden=true;
  try{await video.play();if(film.open)video.focus({preventScroll:true})}catch{if(film.open)$('#videoError').hidden=false}
};
film.onclose=()=>{
  video.pause();
  if(video.readyState)video.currentTime=0;
  for(const animation of pausedAnimations.splice(0))if(animation.playState==='paused')animation.play();
  navState();drawSignal();
  if(resumeLab)resumeLab();else draw();
};
const navLinks=all('nav a');
let navFrame;
function navState(){
  navFrame=0;
  if(film.open)return;
  const y=document.documentElement.scrollTop;
  const range=Math.max(1,document.documentElement.scrollHeight-innerHeight);
  const active=(y>=range-2)?navLinks.at(-1):navLinks.filter(a=>$(a.hash).getBoundingClientRect().top<innerHeight*.36).at(-1);
  for(const a of navLinks){
    a.classList.toggle('current',a===active);
    if(a===active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')
  }
  $('#page-progress').style.transform='scaleX('+Math.max(0,Math.min(1,y/range))+')'
}
addEventListener('scroll',()=>{if(!film.open&&!navFrame)navFrame=requestAnimationFrame(navState)},{passive:true});
const steps=all('.steps [data-step]'), tour=$('#tour-view'), viewer=$('.viewer');
const product=$('#product'), fullProduct=$('#full-product');
let currentStep=0;
function selectStep(index){
  currentStep=index;
  const screen=$('.screen'), n=index||2;
  screen.dataset.step=index;
  steps.forEach((btn,i)=>btn.setAttribute('aria-pressed',index===i+1));
  product.height=pt?1528:1488;
  product.src='assets/tour/'+t('en','pt')+'-'+n+'.png';
  product.alt='DubSync Pro · '+steps[n-1].querySelector('strong').textContent;
  screen.ariaLabel=t('Enlarge ','Ampliar ')+product.alt;
}
function setZoom(large,x=.5,y=.5){
  viewer.classList.toggle('actual',large);
  $('#zoom').setAttribute('aria-pressed',large);
  $('#zoom').ariaLabel=large?t('Fit to screen','Ajustar à tela'):t('Actual size','Tamanho real');
  set('#zoom',large?t('Fit','Ajustar'):'100%');
  viewer.scrollLeft=large?x*viewer.scrollWidth-viewer.clientWidth/2:0;
  viewer.scrollTop=large?y*viewer.scrollHeight-viewer.clientHeight/2:0;
}
function openScreen(){
  fullProduct.style.aspectRatio='2880 / '+product.getAttribute('height');
  fullProduct.alt=product.alt;
  fullProduct.src=product.src;
  set('#tour-title',product.alt);
  setZoom(false);
  tour.showModal();
}
steps.forEach((btn,i)=>btn.onclick=()=>selectStep(currentStep===i+1?0:i+1));
$('#reset').onclick=$('.screen').onclick=openScreen;
$('#zoom').onclick=()=>setZoom(!viewer.classList.contains('actual'),currentStep===3 ? .84 : .36, currentStep===1 ? .26 : currentStep===2 ? .74 : .5);
viewer.onclick=e=>{
  if(e.target===viewer){tour.close();return}
  const rect=fullProduct.getBoundingClientRect();
  setZoom(!viewer.classList.contains('actual'),(e.clientX-rect.left)/rect.width,(e.clientY-rect.top)/rect.height);
};
const motion=matchMedia('(prefers-reduced-motion: reduce)');
function surface(id){
  const canvas=$(id),w=canvas.clientWidth,h=canvas.clientHeight,k=Math.min(2.5,Math.max(devicePixelRatio,1.5));
  if(canvas.width!==Math.round(w*k)||canvas.height!==Math.round(h*k)){
    canvas.width=Math.round(w*k);canvas.height=Math.round(h*k)
  }
  const g=canvas.getContext('2d');
  g.setTransform(k,0,0,k,0,0);g.clearRect(0,0,w,h);
  return {g,w,h,k}
}
// Deterministic, decorative waveforms. Shared transients and independent
// fine structure make the time relationship visible without using client audio.
const noise=n=>Math.abs(Math.sin(n*123.87+5.8)*7123.2)%1;
const bursts=[
  [.055,.03,.3],[.105,.01,.42],[.142,.026,.72],[.183,.015,.48],
  [.247,.009,.95],[.269,.017,.6],[.303,.012,.3],[.36,.023,.42],
  [.424,.01,.57],[.448,.019,.74],[.494,.006,.9],[.521,.02,.45],
  [.602,.008,.76],[.622,.02,.53],[.673,.011,.44],[.706,.022,.34],
  [.781,.015,.94],[.809,.01,.75],[.855,.02,.47],[.908,.013,.3],[.967,.025,.52]
];
function envelope(t,track){
  if(t<0||t>1)return 0;
  let magnitude=.022;
  for(let i=0;i<bursts.length;i++){
    const [x,r,a]=bursts[i];
    const u=(t-x)/(r*(track?1.12:1));
    if(u< -3||u>4)continue;
    magnitude+=a*Math.exp(-Math.abs(u)*(u<0?1.42:1.04))*(track ? .42+noise(i*4)*.85 : 1)
  }
  return Math.min(1,magnitude)
}
function waveform(g,w,y,height,track,warp,hero){
  const color=track?'#3af2b1':'#39d6ff';
  const grad=g.createLinearGradient(0,y-height,0,y+height);
  grad.addColorStop(0,color);grad.addColorStop(.5,track?'#42eab6':'#55e1ff');grad.addColorStop(1,color);
  g.strokeStyle=grad;
  const space=hero?1.65:2.05;
  const path=new Path2D();
  for(let x=0;x<w;x+=space){
    const t=warp(x/w),v=envelope(t,track);
    if(v<=0)continue;
    const n=Math.floor(870*t)+track*121;
    const a=v*height*(.29+.8*noise(n));
    path.moveTo(x,y-a);path.lineTo(x,y+a*(.62+.52*noise(n+9)));
  }
  g.save();
  if(hero){
    g.shadowColor=color;g.shadowBlur=7;
    g.globalAlpha=.5;g.lineWidth=1.45;g.stroke(path);
    g.shadowBlur=0
  }
  g.globalAlpha=.96;g.lineWidth=hero?1.08:1.46;g.stroke(path);
  g.globalAlpha=.5;g.fillStyle=color;g.fillRect(0,y,w,.8);g.restore()
}
function drawSignal(){
  if(film.open)return;
  const {g,w,h}=surface('#signal');
  const left=w*.064;
  g.fillStyle='#b7e5f45e';
  for(let i=0;i<100;i++)g.fillRect(i*w/100,0,1,i%10===0?10:i%5===0?7:3);
  g.fillStyle='#d5edff22';g.fillRect(0,0,w,1);
  g.translate(left,0);
  for(const track of [0,1])waveform(g,w-left,h*(track ? .77 : .34),h*.225,track,p=>p,true)
}
const head=$('.cursor');
const clock=pos=>{
  const frames=Math.floor(pos*30);
  return [0,Math.floor(frames/1800),Math.floor(frames/30)%60,frames%30].map(n=>String(n).padStart(2,'0')).join(':')
};
function moveCursor(proportion){
  if(film.open)return;
  head.style.left=proportion*100+'%';
  head.firstElementChild.textContent=clock(16.8*proportion)
}
const hero=$('.hero');
hero.addEventListener('pointermove',event=>{
  if(event.pointerType!=='mouse'||motion.matches)return;
  const box=$('#signal').getBoundingClientRect();
  if(event.clientX>box.left&&event.clientY>box.top-45&&event.clientY<=box.bottom){
    moveCursor(Math.max(.13,Math.min(.91,(event.clientX-box.left)/box.width)))
  }
});
hero.addEventListener('pointerleave',()=>moveCursor(.49));
let frame,alignment=1,resumeLab=null;
const seek=$('#seek');
const alignButtons=all('[data-align]');
function playhead(){
  const x=Number(seek.value)/1000;
  $('.scrub').style.left=x*100+'%';
  const label=clock(10*x).slice(3);
  seek.setAttribute('aria-valuetext',label);
  set('#timecode',label);
  $('#timecode').style.transform='translateX('+(-Math.max(0,Math.min(1,(x-.05)/.9))*100)+'%)'
}
seek.oninput=playhead;
function draw(){
  if(film.open)return;
  const {g,w,h}=surface('#scope');
  const rowH=(h-35)/2,base=28;
  const cue=selected===2;
  g.font='11px "JetBrains Mono",Consolas,monospace';
  g.fillStyle='#889ab0';
  for(let i=0;i<100;i++){
    const x=w*i/100;
    if(!(i%(w<375?25:20)))g.fillText((i/10).toFixed(1).replace('.',pt?',':'.')+'s',x,12);
    g.fillRect(x,base-2,1,i%10===0?-7:-3)
  }
  for(const track of [0,1]){
    const y=base+track*(rowH+7);
    g.fillStyle=track?'#09241f':'#0a2330';g.fillRect(0,y,w,rowH);
    for(let i=0;i<=50;i++){
      g.fillStyle=i%5?'#e5fbff08':'#e5fbff1a';
      g.fillRect(i*w/50,y,1,rowH)
    }
    const mapTime=p=>{
      if(!track)return p;
      const before=selected===1?(p-.116)/.94:p-.062;
      const shift=cue && p>.5 ? .083 : 0;
      return before*(1-alignment)+p*alignment+shift
    };
    waveform(g,w,y+rowH/2,rowH*.47,track,mapTime,false);
  }
  if(cue){
    g.fillStyle='#ffb15619';g.fillRect(w/2,base,w/2,h-base);
    g.fillStyle='#ffbb6b';g.fillRect(w/2-1,base,2,h-base);
  }
  playhead()
}
function markAlignment(end){
  alignButtons.forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.align)===end))
}
function animate(end,replay=false){
  cancelAnimationFrame(frame);
  resumeLab=null;
  if(motion.matches){alignment=end;markAlignment(end);draw();return}
  const from=replay?0:alignment;
  let start=performance.now();
  function tick(now){
    if(film.open)return;
    const p=Math.min(1,Math.max(0,(now-start-(replay?360:0))/(replay?1150:520)));
    alignment=from+(end-from)*(p*p*(3-2*p));
    if(p===0||(p>0&&alignButtons[end].getAttribute('aria-pressed')!=='true'))markAlignment(replay&&p===0?0:end);
    draw();
    if(p<1){
      resumeLab=()=>{start+=performance.now()-now;frame=requestAnimationFrame(tick)};
      frame=requestAnimationFrame(tick);
    }else resumeLab=null;
  }
  tick(start)
}
function tabSize(){
  const tab=$('.scenarios [aria-pressed=true]'),styles=$('.scenarios').style;
  styles.setProperty('--tab-width',tab.offsetWidth+'px');
  styles.setProperty('--tab-left',tab.offsetLeft+'px')
}
function scenario(run){
  all('[data-case]').forEach((btn,i)=>btn.setAttribute('aria-pressed',i===selected));
  const item=scenarios[selected],review=selected===2;
  $('#status').classList.toggle('review',review);
  set('#status',review?t('Manual review','Revisão manual'):t('Sync confirmed','Sincronia confirmada'));
  set('#case-title',t(...item.title));set('#case-body',t(...item.body));
  $('#metrics').innerHTML=item.stats.map(([a,b,c,d])=>'<div><dt>'+t(a,b)+'</dt><dd>'+t(c,d??c)+'</dd></div>').join('');
  tabSize();
  if(run){
    seek.value=review?690:500;
    animate(1,true);
    if(!motion.matches)$('article').animate([{opacity:.62,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:240})
  }else draw()
}
all('[data-case]').forEach((el,i)=>el.onclick=()=>{selected=i;scenario(true)});
alignButtons.forEach(btn=>btn.onclick=()=>animate(+btn.dataset.align));
$('#simulate').onclick=()=>animate(1,true);
render();navState();
document.fonts.ready.then(()=>{draw();tabSize()});
new ResizeObserver(drawSignal).observe($('#signal'));
new ResizeObserver(draw).observe($('#scope'));
new ResizeObserver(tabSize).observe($('.scenarios'));
new ResizeObserver(navState).observe(document.body);
