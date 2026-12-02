(function(){
'use strict';
var root=document.getElementById('drawing-tool');
if(!root)return;

function el(id){return root.querySelector('#dt-'+id)}
function n(id){return parseFloat(el(id).value)}
function fmt(x,d){return isFinite(x)?x.toFixed(d===undefined?3:d):'--'}

var keys=['from-size','from-height','from-length','to-size','to-height','allowance'];

keys.forEach(function(key){
 var field=el(key),slider=el(key+'-r');
 function fromSlider(){field.value=slider.value;update();}
 function fromNumber(){
  var x=parseFloat(field.value);
  if(isFinite(x))slider.value=Math.max(+slider.min,Math.min(+slider.max,x));
  update();
 }
 slider.addEventListener('input',fromSlider);
 slider.addEventListener('change',fromSlider);
 field.addEventListener('input',fromNumber);
 field.addEventListener('change',fromNumber);
});

function area(shape,s,h){
 if(shape==='square')return s*s;
 if(shape==='rectangle')return s*h;
 if(shape==='round')return Math.PI*s*s/4;
 return 2*(Math.SQRT2-1)*s*s;
}

function dims(shape,s,h){
 if(shape==='rectangle')return [s,h];
 return [s,s];
}

function fieldVisibility(side){
 var shape=el(side+'-shape').value;
 el(side+'-height-row').classList.toggle('dt-disabled',shape!=='rectangle');
 el(side+'-height').disabled=shape!=='rectangle';
 el(side+'-height-r').disabled=shape!=='rectangle';
 el(side+'-size-label').textContent=
  shape==='round'?'Diameter (in)':
  shape==='octagon'?'Across flats (in)':
  shape==='rectangle'?'Width (in)':'Side width (in)';
}

function octPoints(cx,cy,flat,scale){
 var ap=flat*scale/2,rad=ap/Math.cos(Math.PI/8);
 var points=[];
 for(var i=0;i<8;i++){
  var a=Math.PI/8+i*Math.PI/4;
  points.push((cx+rad*Math.cos(a)).toFixed(2)+','+
              (cy+rad*Math.sin(a)).toFixed(2));
 }
 return points.join(' ');
}

function draw(side,shape,s,h,scale,cx){
 var rect=el(side+'-rect');
 var circle=el(side+'-circle');
 var oct=el(side+'-oct');

 rect.style.display=shape==='square'||shape==='rectangle'?'':'none';
 circle.style.display=shape==='round'?'':'none';
 oct.style.display=shape==='octagon'?'':'none';

 var wh=dims(shape,s,h);
 rect.setAttribute('x',cx-wh[0]*scale/2);
 rect.setAttribute('y',93-wh[1]*scale/2);
 rect.setAttribute('width',wh[0]*scale);
 rect.setAttribute('height',wh[1]*scale);
 circle.setAttribute('cx',cx);
 circle.setAttribute('cy',93);
 circle.setAttribute('r',s*scale/2);
 oct.setAttribute('points',octPoints(cx,93,s,scale));
}

function update(){
 fieldVisibility('from');
 fieldVisibility('to');

 var fs=el('from-shape').value;
 var ts=el('to-shape').value;
 var sw=n('from-size');
 var sh=n('from-height');
 var tw=n('to-size');
 var th=n('to-height');
 var L=n('from-length');
 var allow=n('allowance');

 var valid=true;
 keys.forEach(function(key){
  var field=el(key),slider=el(key+'-r');
  var unit=key==='allowance'?'%':' in';
  var label=field.labels[0];
  if(!label.id)label.id=field.id+'-label';
  slider.setAttribute('aria-labelledby',label.id);
  slider.setAttribute('aria-valuetext',slider.value+unit);
  slider.parentElement.querySelector('.dt-fill').style.width=
   (100*(Number(slider.value)-Number(slider.min))/(Number(slider.max)-Number(slider.min)))+'%';
  var invalid=!field.disabled&&!(key==='allowance'?allow>=0&&isFinite(allow):n(key)>0);
  field.setAttribute('aria-invalid',String(invalid));
  if(invalid)field.setAttribute('aria-describedby','dt-error');
  else field.removeAttribute('aria-describedby');
  valid=valid&&!invalid;
 });

 root.classList.toggle('dt-invalid',!valid);
 el('error').textContent=valid?'':'Error: Enter positive dimensions and a nonnegative allowance.';

 if(!valid){
  ['finished-length','length-change','from-area','to-area','volume','with-allowance']
   .forEach(function(id){el(id).textContent='--'});
  return;
 }

 var A1=area(fs,sw,sh);
 var A2=area(ts,tw,th);
 var vol=A1*L;
 var finish=vol/A2;
 var change=(finish/L-1)*100;
 var needed=finish*A2/A1*(1+allow/100);

 el('finished-length').textContent=fmt(finish)+' in';
 el('length-change').textContent=(change>=0?'+':'')+fmt(change,1)+'%';
 el('from-area').textContent=fmt(A1)+' in²';
 el('to-area').textContent=fmt(A2)+' in²';
 el('volume').textContent=fmt(vol)+' in³';
 el('with-allowance').textContent=fmt(needed)+' in';

 var maxDim=Math.max(sw,fs==='rectangle'?sh:sw,tw,ts==='rectangle'?th:tw);
 var scale=Math.min(120/maxDim,120);
 draw('from',fs,sw,sh,scale,130);
 draw('to',ts,tw,th,scale,390);

 var maxL=Math.max(L,finish);
 var barScale=470/maxL;
 el('start-bar').setAttribute('width',Math.max(1,L*barScale));
 el('end-bar').setAttribute('width',Math.max(1,finish*barScale));
 el('start-bar-label').textContent=fmt(L)+' in';
 el('end-bar-label').textContent=fmt(finish)+' in';
}

['from-shape','to-shape'].forEach(function(k){
 el(k).addEventListener('change',update);
});

var resetDialog=document.getElementById('stock-reset-dialog');
el('reset').addEventListener('click',function(){
 resetDialog.returnValue='';
 resetDialog.showModal();
});
resetDialog.addEventListener('close',function(){
 if(resetDialog.returnValue!=='reset')return;
 el('from-shape').value='square';
 el('to-shape').value='square';
 var values={
  'from-size':1,
  'from-height':1,
  'from-length':4,
  'to-size':0.75,
  'to-height':0.75,
  'allowance':0
 };
 keys.forEach(function(k){
  el(k).value=values[k];
  el(k+'-r').value=values[k];
 });
 update();
});

try{update()}catch(err){
 var e=document.getElementById('dt-error');
 if(e)e.textContent='Calculation error: '+err.message;
}
})();


document.getElementById("stock-footer-year").textContent = new Date().getFullYear();
