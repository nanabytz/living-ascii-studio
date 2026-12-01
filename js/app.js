const $=id=>document.getElementById(id);
const cv=$('cv'),ctx=cv.getContext('2d'),stage=$('stage');
const small=document.createElement('canvas'),sctx=small.getContext('2d',{willReadFrequently:true});
const RAMPS={classic:' .:-=+*#%@',code:' .,:;i1tfLCG08@',blocks:' ░▒▓█',dots:' ·•●',binary:' 01'};
let img=null,B=null,cols=innerWidth<600?60:100,rows=1,cw=6,ch=10,t=0,last=0,paused=false,grabbing=false;
const mouse={x:0,y:0,on:false};
const hash=(a,b)=>{const s=Math.sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s)};
const sw=()=>img.naturalWidth||img.width,sh=()=>img.naturalHeight||img.height;

function layout(){
  if(!img)return;
  const W=stage.clientWidth-4,rowsEst=cols*(sh()/sw())*.6;
  const fs=Math.max(5,Math.floor(Math.min(W/(cols*.6),(innerHeight*.78)/(rowsEst*1.02))));
  const font=fs+'px "Courier New",monospace';
  ctx.font=font;cw=ctx.measureText('M').width;ch=fs*1.02;
  rows=Math.max(8,Math.round(cols*(sh()/sw())*(cw/ch)));
  const dpr=Math.min(devicePixelRatio||1,2);
  cv.width=Math.ceil(cols*cw*dpr);cv.height=Math.ceil(rows*ch*dpr);
  cv.style.width=cols*cw+'px';cv.style.height=rows*ch+'px';
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.font=font;ctx.textBaseline='top';
  small.width=cols;small.height=rows;
  sctx.imageSmoothingQuality='high';sctx.drawImage(img,0,0,cols,rows);
  B=sctx.getImageData(0,0,cols,rows).data;
  draw();
}

function draw(){
  if(!B)return;
  const W=cols,H=rows,ramp=RAMPS[$('ramp').value],n=ramp.length-1,mode=$('mode').value,col=$('col').value,
    A=+$('amt').value,C=+$('con').value,inv=$('inv').checked,cx=W/2,cy=H/2,asp=ch/cw,R=Math.max(8,W*.12);
  const T=grabbing?Array.from({length:H},()=>Array(W).fill(' ')):null;
  ctx.fillStyle='#05070a';ctx.fillRect(0,0,W*cw,H*ch);
  for(let y=0;y<H;y++){
    let rs=0;
    if(mode==='glitch'&&hash(y,Math.floor(t*5))>.94)rs=(hash(y,t|0)-.5)*30*A;
    for(let x=0;x<W;x++){
      let sx=x+rs,sy=y,bo=0,m=1,head=false;
      if(mode==='wave'){sx+=Math.sin(y*.25+t*2.2)*3*A;sy+=Math.cos(x*.18+t*1.7)*1.6*A}
      else if(mode==='ripple'){const dx=x-cx,dy=(y-cy)*asp,d=Math.hypot(dx,dy)+.01,o=Math.sin(d*.45-t*4)*2.5*A;sx+=dx/d*o;sy+=dy/d*o/asp}
      else if(mode==='swirl'){const dx=x-cx,dy=(y-cy)*asp,d=Math.hypot(dx,dy),a=Math.sin(t*.8)*.9*A*Math.exp(-d/(W*.35)),c=Math.cos(a),s=Math.sin(a);sx=cx+dx*c-dy*s;sy=cy+(dx*s+dy*c)/asp}
      else if(mode==='rain'){const s=(((y*.06+hash(x,1)*9-t*1.4)%1)+1)%1;m=.2+1.1*s*s;head=s>.96}
      if(mouse.on){const dx=x-mouse.x,dy=(y-mouse.y)*asp,d=Math.hypot(dx,dy);if(d<R){const f=1-d/R;sx+=dx/(d+.01)*f*5;sy+=dy/(d+.01)*f*5/asp;bo+=f*.45}}
      sx=sx<0?0:sx>=W?W-1:sx|0;sy=sy<0?0:sy>=H?H-1:sy|0;
      const i=(sy*W+sx)*4,r=B[i],g=B[i+1],b=B[i+2];
      let l=(.299*r+.587*g+.114*b)/255;l=(l-.5)*C+.5;if(inv)l=1-l;
      l=l*m+bo+Math.sin(t*3+x*.6+y*1.1)*.05;
      if(l<=.04)continue;if(l>1)l=1;
      const ci=Math.round(l*n);if(!ci)continue;
      let f;
      if(col==='orig'){const k=(.5+.5*l)*255/Math.max(r,g,b,30);f='rgb('+(r*k|0)+','+(g*k|0)+','+(b*k|0)+')'}
      else if(col==='rainbow')f='hsl('+((x*3+y*4+t*70)%360|0)+',95%,'+(35+l*35|0)+'%)';
      else if(col==='neon')f='hsl('+((300+l*130+t*25)%360|0)+',100%,'+(38+l*38|0)+'%)';
      else if(col==='matrix')f=head?'#d8ffd8':'rgb(0,'+(90+l*165|0)+',50)';
      else{const v=70+l*185|0;f='rgb('+v+','+v+','+v+')'}
      ctx.fillStyle=f;ctx.fillText(ramp[ci],x*cw,y*ch);
      if(T)T[y][x]=ramp[ci];
    }
  }
  if(T){grabbing=false;const txt=T.map(r=>r.join('')).join('\n');
    try{navigator.clipboard.writeText(txt).then(()=>say('Copied.'),()=>say('Clipboard unavailable in this browser.'))}catch(e){say('Clipboard unavailable in this browser.')}}
}
function say(s){$('msg').textContent=s}

function frame(ts){
  requestAnimationFrame(frame);
  if(paused||ts-last<33)return;
  t+=.033*(+$('spd').value);last=ts;draw();
}

function demo(){
  const c=document.createElement('canvas');c.width=800;c.height=500;const g=c.getContext('2d');
  const s=g.createLinearGradient(0,0,0,500);s.addColorStop(0,'#150a40');s.addColorStop(.5,'#ff3d7f');s.addColorStop(1,'#ffc15a');
  g.fillStyle=s;g.fillRect(0,0,800,500);
  const r=g.createRadialGradient(400,280,10,400,280,170);r.addColorStop(0,'#fff6c9');r.addColorStop(1,'rgba(255,200,90,0)');
  g.fillStyle=r;g.fillRect(0,0,800,500);
  g.fillStyle='#fff3b0';g.beginPath();g.arc(400,280,95,0,7);g.fill();
  g.fillStyle='#2a0f4d';g.beginPath();g.moveTo(0,500);g.lineTo(0,360);g.lineTo(150,280);g.lineTo(280,350);g.lineTo(430,250);g.lineTo(600,370);g.lineTo(720,300);g.lineTo(800,360);g.lineTo(800,500);g.fill();
  g.fillStyle='#0a0620';g.fillRect(0,400,800,100);
  for(let i=0;i<12;i++){g.fillStyle='rgba(255,180,90,.55)';g.fillRect(320+i*6,405+i*8,160-i*12,3)}
  img=c;layout();
}
function load(f){
  if(!f||!f.type.startsWith('image/'))return;
  const r=new FileReader();
  r.onload=()=>{const i=new Image();i.onload=()=>{img=i;layout();say('Loaded '+f.name)};i.src=r.result};
  r.readAsDataURL(f);
}

$('file').onchange=e=>load(e.target.files[0]);
$('demo').onclick=demo;
$('copy').onclick=()=>{grabbing=true;draw()};
$('save').onclick=()=>{cv.toBlob(b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='ascii-art.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)})};
$('pause').onclick=()=>{paused=!paused;$('pause').textContent=paused?'Play':'Pause'};
$('det').oninput=e=>{cols=+e.target.value;layout()};
document.addEventListener('input',()=>{if(paused)draw()});
stage.addEventListener('dragover',e=>{e.preventDefault();stage.classList.add('drag')});
stage.addEventListener('dragleave',()=>stage.classList.remove('drag'));
stage.addEventListener('drop',e=>{e.preventDefault();stage.classList.remove('drag');load(e.dataTransfer.files[0])});
cv.addEventListener('pointermove',e=>{const b=cv.getBoundingClientRect();mouse.x=(e.clientX-b.left)/b.width*cols;mouse.y=(e.clientY-b.top)/b.height*rows;mouse.on=true;if(paused)draw()});
cv.addEventListener('pointerleave',()=>{mouse.on=false});
let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(layout,150)});

$('det').value=cols;
if(matchMedia('(prefers-reduced-motion:reduce)').matches){paused=true;$('pause').textContent='Play'}
demo();requestAnimationFrame(frame);
