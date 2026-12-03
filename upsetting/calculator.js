(function(){'use strict';
const root=document.getElementById('upset-tool');if(!root)return;
const $=name=>root.querySelector('#up-'+name);
const defaults={width:1,start:4,final:3};
let drawing=null;
const inch=x=>Number.isFinite(x)?x.toFixed(3)+'"':'—';
// Final length is constrained by the original length; never erase the drawing
// for an otherwise valid upsetting adjustment.
function syncLengthLimits(changed){
 const start=$('start'),final=$('final'),finalSlider=$('final-r');
 const L0=Number(start.value);
 if(!Number.isFinite(L0)||L0<=0)return;
 final.max=String(L0);
 finalSlider.max=String(L0);
 if(changed==='final' && Number(final.value)>L0)final.value=String(L0);
 if(Number(final.value)>L0){final.value=String(L0);finalSlider.value=String(L0)}
 else if(Number(final.value)>0)finalSlider.value=final.value;
}
Object.keys(defaults).forEach(id=>{
 const n=$(id),r=$(id+'-r');
 r.addEventListener('input',()=>{n.value=r.value;syncLengthLimits(id);calculate()});
 n.addEventListener('input',()=>{
  if(n.value===''||!Number.isFinite(Number(n.value)))return;
  if(id==='final' && Number(n.value)>Number($('start').value))n.value=$('start').value;
  r.value=n.value;syncLengthLimits(id);calculate();
 });
 n.addEventListener('change',()=>{
  if(!(Number(n.value)>0)){n.value=id==='final'?String(Math.min(defaults.final,Number($('start').value)||defaults.start)):String(defaults[id]);r.value=n.value}
  syncLengthLimits(id);calculate();
 });
});
syncLengthLimits('start');
$('shape').addEventListener('change',calculate);$('mode').addEventListener('change',calculate);
const resetDialog=document.getElementById('upset-reset-dialog');
$('reset').addEventListener('click',()=>{
 resetDialog.returnValue='';
 resetDialog.showModal();
});
resetDialog.addEventListener('close',()=>{
 if(resetDialog.returnValue!=='reset')return;
 Object.keys(defaults).forEach(id=>{$(id).value=defaults[id];$(id+'-r').value=defaults[id]});$('shape').value='round';$('mode').value='localized';syncLengthLimits('start');calculate()});
$('print').addEventListener('click',()=>window.print());
// Broad-shouldered barrel profile. Area is normalized numerically so the
// final modeled section has exactly the same volume as the starting section.
function barrelWeight(t){
 const edge=Math.min(t,1-t), shoulder=0.22;
 const u=Math.max(0,Math.min(1,edge/shoulder));
 return u*u*(3-2*u);
}
const barrelAverage=(()=>{let sum=0,N=1000;for(let i=0;i<=N;i++)sum+=(i===0||i===N?1:i%2?4:2)*barrelWeight(i/N);return sum/(3*N)})();
function upsetWidth(w,ratio,mode,t){
 if(mode==='uniform')return w*Math.sqrt(ratio);
 return w*Math.sqrt(1+(ratio-1)*barrelWeight(t)/barrelAverage);
}
function peakWidth(w,ratio,mode){return upsetWidth(w,ratio,mode,0.5)}
const drawingWidth=900,drawingHeight=660;

function prepareDrawing(canvas){
 const bounds=canvas.getBoundingClientRect();
 const density=Math.min(window.devicePixelRatio,2);
 const width=Math.max(1,Math.round(bounds.width*density));
 const height=Math.max(1,Math.round(bounds.height*density));
 if(canvas.width!==width)canvas.width=width;
 if(canvas.height!==height)canvas.height=height;
 const ctx=canvas.getContext('2d');
 if(!ctx)return null;
 ctx.setTransform(width/drawingWidth,0,0,height/drawingHeight,0,0);
 ctx.clearRect(0,0,drawingWidth,drawingHeight);
 return ctx;
}

function draw(w,L0,Lf,ratio,mode){
 const canvas=$('canvas'),ctx=prepareDrawing(canvas);if(!ctx)return;
 const palette=getComputedStyle(canvas);
 const fill=palette.getPropertyValue('--up-profile-fill').trim();
 const outline=palette.getPropertyValue('--up-profile-outline').trim();
 const cw=drawingWidth;
 const peak=peakWidth(w,ratio,mode);
 const scale=Math.min(700/L0,155/w,300/peak);
 const cx=cw/2, beforeY=140, afterY=450;
 const pixelsPerUnit=Math.max(1,canvas.clientWidth)/cw;
 const fontSize=11/pixelsPerUnit;

 function line(x1,y1,x2,y2){
  ctx.beginPath();
  ctx.moveTo(x1,y1);
  ctx.lineTo(x2,y2);
  ctx.stroke();
 }
 function profile(length,y,widthAt){
  ctx.beginPath();
  for(const side of [-1,1]){
   for(let i=0;i<=200;i++){
    const at=(side===-1?i:200-i)/200;
    ctx.lineTo(cx+(at-.5)*length*scale,y+side*widthAt(at)*scale/2);
   }
  }
  ctx.closePath();
  ctx.fillStyle=fill;
  ctx.fill();
  ctx.strokeStyle=outline;
  ctx.lineWidth=1.6;
  ctx.stroke();
 }
 function label(text,x,y){
  ctx.fillStyle='#354239';
  ctx.font='500 '+fontSize+'px "Helvetica Neue", Helvetica, Arial, sans-serif';
  ctx.fillText(text,x,y);
 }

 ctx.strokeStyle='#8DAF96';
 ctx.lineWidth=1;
 ctx.setLineDash([6,6]);
 line(cx,52,cx,608);
 ctx.setLineDash([]);

 label('Before · '+L0.toFixed(2)+' in',30,42);
 profile(L0,beforeY,()=>w);
 label('After · '+Lf.toFixed(2)+' in',30,272);
 profile(Lf,afterY,t=>upsetWidth(w,ratio,mode,t));

 // The dimension uses the same peak and scale as the profile. Its label
 // occupies the bottom margin, clear of the profile at every stock size.
 const end=cx+Lf*scale/2;
 const xDim=end+44;
 const yTop=afterY-peak*scale/2, yBottom=afterY+peak*scale/2;
 ctx.strokeStyle='#8B968D';
 ctx.lineWidth=.8;
 line(end+5,yTop,xDim+5,yTop);
 line(end+5,yBottom,xDim+5,yBottom);

 ctx.strokeStyle='#505E53';
 ctx.lineWidth=1;
 line(xDim,yTop,xDim,yBottom);
 const arrowLength=6/pixelsPerUnit;
 const wing=2.6/pixelsPerUnit;
 const direction=yBottom-yTop<2*arrowLength?-1:1;
 for(const [y,sign] of [[yTop,direction],[yBottom,-direction]]){
  line(xDim,y,xDim-wing,y+sign*arrowLength);
  line(xDim,y,xDim+wing,y+sign*arrowLength);
 }

 const dimension=(mode==='uniform'?'Width ':'Peak ')+peak.toFixed(3)+' in';
 const labelY=drawingHeight-16;
 const labelWidth=ctx.measureText(dimension).width;
 const labelX=Math.min(xDim-labelWidth/2,cw-20-labelWidth);
 ctx.strokeStyle='#8B968D';
 line(xDim,yBottom+Math.max(5,direction===-1?arrowLength:0),xDim,labelY-fontSize);
 label(dimension,labelX,labelY);
}
 function updateSliders(){
  for(const id of Object.keys(defaults)){
   const slider=$(id+'-r');
   const min=Number(slider.min),max=Number(slider.max);
   const progress=max>min?100*(Number(slider.value)-min)/(max-min):0;
   slider.parentElement.querySelector('.up-fill').style.width=progress+'%';
   slider.setAttribute('aria-valuetext',slider.value+' inches');
  }
 }
 function calculate(){
 updateSliders();
 const w=+$('width').value,L0=+$('start').value,Lf=+$('final').value,shape=$('shape').value,mode=$('mode').value;
 if(![w,L0,Lf].every(Number.isFinite)||w<=0||L0<=0||Lf<=0||Lf>L0){drawing=null;$('warning').textContent='Enter positive dimensions. Final upset length must be no greater than original length.';['peak','uniform','reduction','percent','area','volume'].forEach(id=>$(id).textContent='—');prepareDrawing($('canvas'));return}
 $('warning').textContent='';const ratio=L0/Lf,uniform=w*Math.sqrt(ratio),peak=peakWidth(w,ratio,mode),area=shape==='round'?Math.PI*w*w/4:w*w;
 $('peak-label').textContent=mode==='uniform'?'Final width (uniform)':'Peak width (idealized bulge)';$('peak').textContent=inch(peak);$('uniform').textContent=inch(uniform);$('reduction').textContent=inch(L0-Lf);$('percent').textContent=((1-Lf/L0)*100).toFixed(1)+'%';$('area').textContent=((ratio-1)*100).toFixed(1)+'%';$('volume').textContent=(area*L0).toFixed(3)+' in³';
 if(ratio>2.5)$('warning').textContent='Large shortening selected. Real stock may buckle, fold, or deform irregularly.';
 drawing=[w,L0,Lf,ratio,mode];
 draw(...drawing);
 }
 calculate();
 const redraw=()=>{
  if(drawing)draw(...drawing);
  else prepareDrawing($('canvas'));
 };
 new ResizeObserver(redraw).observe($('canvas'));
 window.addEventListener('resize',redraw);
 document.getElementById('upset-footer-year').textContent=new Date().getFullYear();
})();
