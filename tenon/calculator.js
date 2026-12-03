(function(){
"use strict";

var root=document.getElementById("tenon-tool");
if(!root)return;

function el(id){return root.querySelector("#tn-"+id)}
function val(id){return parseFloat(el(id).value)}
function inch(n){return n.toFixed(3)+'"'}

var defaults={sw:1,sh:1,td:.5,tl:1,a:5};

Object.keys(defaults).forEach(function(k){
 var n=el(k),r=el(k+"-r");
 r.addEventListener("input",function(){
  n.value=r.value;
  calculate();
 });
 n.addEventListener("input",function(){
  if(isFinite(parseFloat(n.value)))r.value=n.value;
  calculate();
 });
});

function updateLabels(){
 var s=el("stock-shape").value;
 var t=el("tenon-shape").value;
 el("sh-row").hidden=s!=="rect";
 el("sw-label").textContent=s==="round"?
  "Stock diameter (in)":s==="rect"?"Stock width (in)":"Stock width (square, in)";
 el("td-label").textContent=t==="round"?
  "Tenon diameter (in)":"Tenon width (square, in)";
}

el("stock-shape").addEventListener("change",function(){
 updateLabels();
 calculate();
});
el("tenon-shape").addEventListener("change",function(){
 updateLabels();
 calculate();
});

var resetDialog=document.getElementById("tn-reset-dialog");
el("reset").addEventListener("click",function(){
 resetDialog.returnValue="";
 resetDialog.showModal();
});
resetDialog.addEventListener("close",function(){
 if(resetDialog.returnValue!=="reset")return;
 Object.keys(defaults).forEach(function(k){
  el(k).value=defaults[k];
  el(k+"-r").value=defaults[k];
 });
 el("stock-shape").value="square";
 el("tenon-shape").value="round";
 updateLabels();
 calculate();
});

function rect(id,cx,cy,w,h){
 var e=el(id);
 e.setAttribute("x",cx-w/2);
 e.setAttribute("y",cy-h/2);
 e.setAttribute("width",w);
 e.setAttribute("height",h);
}

function circle(id,cx,cy,r){
 var e=el(id);
 e.setAttribute("cx",cx);
 e.setAttribute("cy",cy);
 e.setAttribute("r",r);
}

const viewTabs = [el("tab-3d"), el("tab-2d")];
function selectView(activeTab) {
  for (const tab of viewTabs) {
    const selected = tab === activeTab;
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
    document.getElementById(tab.getAttribute("aria-controls")).hidden = !selected;
  }
  if (activeTab === viewTabs[1]) draw2D();
}
for (const tab of viewTabs) {
  tab.addEventListener("click", () => selectView(tab));
  tab.addEventListener("keydown", event => {
    let next;
    switch (event.key) {
      case "ArrowLeft":
      case "ArrowRight":
        next = viewTabs[1 - viewTabs.indexOf(tab)];
        break;
      case "Home":
        next = viewTabs[0];
        break;
      case "End":
        next = viewTabs[1];
        break;
      default:
        return;
    }
    event.preventDefault();
    selectView(next);
    next.focus();
  });
}

const viewer = el("model");
const orbitWorkspace = viewer.closest("[data-cursor-workspace]");
const modelFaces = el("model-faces");
let solids = [];
let azimuth = -1.04;
let elevation = .4;
let zoom = 1;
let drag = null;

function extrusion(start, end, width, depth, round) {
  const ring = round
    ? Array.from({length: 40}, (_, index) => {
      const angle = index * 2 * Math.PI / 40;
      return [width / 2 * Math.cos(angle), depth / 2 * Math.sin(angle)];
    })
    : [[-width / 2, -depth / 2], [width / 2, -depth / 2],
       [width / 2, depth / 2], [-width / 2, depth / 2]];
  const back = ring.map(([y, z]) => [start, y, z]);
  const front = ring.map(([y, z]) => [end, y, z]);
  const sides = ring.map((_, index) => {
    const next = (index + 1) % ring.length;
    const [y1, z1] = ring[index];
    const [y2, z2] = ring[next];
    const shade = ((z2 - z1) * .35 + (y1 - y2) * .85) / Math.hypot(z2 - z1, y2 - y1);
    return {vertices: [back[index], back[next], front[next], front[index]], shade, edge: !round};
  });
  return [
    ...sides,
    {vertices: back.reverse(), shade: -.35, edge: true},
    {vertices: front, shade: .45, edge: true}
  ];
}

function updateModel(stockShape, tenonShape, stockWidth, stockDepth, tipWidth, tipLength) {
  // The parent bar has no length input. Show two stock widths before the shoulder.
  const unit = Math.max(stockWidth, stockDepth, tipWidth, tipLength);
  const parentLength = 2 * Math.max(stockWidth, stockDepth) / unit;
  const length = tipLength / unit;
  solids = [
    extrusion(-parentLength, 0, stockWidth / unit, stockDepth / unit, stockShape === "round"),
    extrusion(0, length, tipWidth / unit, tipWidth / unit, tenonShape === "round")
  ];
  renderModel();
}

function renderModel() {
  if (!solids.length) {
    modelFaces.replaceChildren();
    return;
  }

  const ca = Math.cos(azimuth), sa = Math.sin(azimuth);
  const ce = Math.cos(elevation), se = Math.sin(elevation);
  const farToNear = ca >= 0 ? solids : [...solids].reverse();
  const faces = farToNear.flat().map(face => ({
    ...face,
    points: face.vertices.map(([x, y, z]) => [-sa * x + ca * y, se * (ca * x + sa * y) - ce * z])
  }));
  const points = faces.flatMap(face => face.points);
  const left = Math.min(...points.map(([x]) => x)), right = Math.max(...points.map(([x]) => x));
  const top = Math.min(...points.map(([, y]) => y)), bottom = Math.max(...points.map(([, y]) => y));
  const scale = Math.min(600 / (right - left), 242 / (bottom - top)) * zoom;
  const centerX = (left + right) / 2, centerY = (top + bottom) / 2;
  const fragment = document.createDocumentFragment();

  // Each part is convex. Draw only its front faces, with the nearer part covering the shoulder.
  for (const {points: polygon, shade, edge} of faces) {
    const [[ax, ay], [bx, by], [cx, cy]] = polygon;
    if ((bx - ax) * (cy - ay) - (by - ay) * (cx - ax) >= 0) continue;
    const face = document.createElementNS("http://www.w3.org/2000/svg", "polygon");
    face.setAttribute("points", polygon.map(([x, y]) =>
      `${380 + (x - centerX) * scale},${160 + (y - centerY) * scale}`).join(" "));
    const color = [168, 177, 168].map(channel => Math.round(channel + shade * 35)).join(" ");
    face.setAttribute("fill", `rgb(${color})`);
    face.setAttribute("stroke", edge ? "#566359" : `rgb(${color})`);
    face.setAttribute("stroke-width", edge ? "1" : ".5");
    face.setAttribute("stroke-linejoin", "round");
    fragment.append(face);
  }
  modelFaces.replaceChildren(fragment);
}

function orbit(horizontal, vertical) {
  azimuth += horizontal;
  elevation = Math.max(-1.48, Math.min(1.48, elevation + vertical));
  renderModel();
}

function changeZoom(factor) {
  zoom = Math.max(.45, Math.min(3.5, zoom * factor));
  renderModel();
}

function resetView() {
  azimuth = -1.04;
  elevation = .4;
  zoom = 1;
  renderModel();
}

viewer.addEventListener("pointerdown", event => {
  if (event.button !== 0 || drag) return;
  event.preventDefault();
  drag = {id: event.pointerId, x: event.clientX, y: event.clientY};
  viewer.setPointerCapture(event.pointerId);
  orbitWorkspace.classList.add("cursor-orbit-held");
});
viewer.addEventListener("pointermove", event => {
  if (drag?.id !== event.pointerId) return;
  orbit((drag.x - event.clientX) * .008, (event.clientY - drag.y) * .008);
  drag.x = event.clientX;
  drag.y = event.clientY;
});
for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) {
  viewer.addEventListener(type, event => {
    if (drag?.id !== event.pointerId) return;
    drag = null;
    orbitWorkspace.classList.remove("cursor-orbit-held");
  });
}
window.addEventListener("blur", () => {
  drag = null;
  orbitWorkspace.classList.remove("cursor-orbit-held");
});
viewer.addEventListener("wheel", event => {
  event.preventDefault();
  changeZoom(Math.exp(-event.deltaY * .001));
}, {passive: false});

viewer.addEventListener("keydown", event => {
  switch (event.key) {
    case "ArrowLeft": orbit(.13, 0); break;
    case "ArrowRight": orbit(-.13, 0); break;
    case "ArrowUp": orbit(0, -.13); break;
    case "ArrowDown": orbit(0, .13); break;
    case "+":
    case "=": changeZoom(1.15); break;
    case "-": changeZoom(1 / 1.15); break;
    case "0": resetView(); break;
    default: return;
  }
  event.preventDefault();
});
el("zoom-in").addEventListener("click", () => changeZoom(1.15));
el("zoom-out").addEventListener("click", () => changeZoom(1 / 1.15));
el("view-reset").addEventListener("click", resetView);

let currentDrawing = null;
const drawingPanel = el("panel-2d");

function drawingSize(svg) {
  const {width, height} = svg.getBoundingClientRect();
  svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
  return {width, height};
}

function dimensionElement(group, tag, attributes) {
  const element = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value);
  group.append(element);
  return element;
}

// Dimension geometry uses CSS pixel coordinates to keep text and arrows readable.
function dimension(group, start, end, edge, offset, label, maxLabelWidth, vertical = false, startEdge = edge) {
  const line = (a, b, c, d, kind) => dimensionElement(group, "line", vertical
    ? {x1: b, y1: a, x2: d, y2: c, class: kind}
    : {x1: a, y1: b, x2: c, y2: d, class: kind});
  const direction = Math.sign(offset - edge);
  for (const endpoint of [start, end]) {
    const origin = endpoint === start ? startEdge : edge;
    line(endpoint, origin + 2 * direction, endpoint, offset + 5 * direction, "tn-extension");
  }
  const outside = end - start < 20;
  line(start - (outside ? 9 : 0), offset, end + (outside ? 9 : 0), offset, "tn-dimension");
  for (const [tip, inward] of [[start, 1], [end, -1]]) {
    const tail = tip + inward * (outside ? -6 : 6);
    line(tip, offset, tail, offset - 2.5, "tn-dimension");
    line(tip, offset, tail, offset + 2.5, "tn-dimension");
  }
  const center = (start + end) / 2;
  const text = dimensionElement(group, "text", vertical
    ? {x: offset + 6, y: center + 4, class: "tn-dimension-text"}
    : {x: center, y: offset + 15, "text-anchor": "middle", class: "tn-dimension-text"});
  text.textContent = label;
  if (text.getComputedTextLength() > maxLabelWidth) {
    text.setAttribute("textLength", maxLabelWidth);
    text.setAttribute("lengthAdjust", "spacingAndGlyphs");
  }
}

function setGeometry(id, attributes) {
  for (const [name, value] of Object.entries(attributes)) el(id).setAttribute(name, value);
}

function draw2D() {
  if (drawingPanel.hidden) return;
  const sideDimensions = el("side-dimensions");
  const crossDimensions = el("cross-dimensions");
  sideDimensions.replaceChildren();
  crossDimensions.replaceChildren();
  for (const svg of [el("side-svg"), el("cross-svg")]) svg.style.visibility = currentDrawing ? "" : "hidden";
  if (!currentDrawing) return;

  const {sw, stockDepth, td, tl, ss, ts} = currentDrawing;
  const side = drawingSize(el("side-svg"));
  const cross = drawingSize(el("cross-svg"));
  const parentWidth = Math.min(side.width * .27, 145);
  const sideMargin = 28;
  const crossCell = cross.width / 2;
  const stockCenter = crossCell * (ss === "rect" ? .33 : .5);
  const tipCenter = crossCell * 1.5;
  const sideY = (side.height - 42) / 2;
  const crossY = (cross.height - 42) / 2;
  const depthLabelSpace = Math.min(66, crossCell * .38);
  const stockHalfSpace = Math.min(stockCenter - 16, crossCell - stockCenter - (ss === "rect" ? depthLabelSpace : 16));
  const scale = Math.min(
    (side.width - parentWidth - 2 * sideMargin) / tl,
    (side.height - 86) / Math.max(stockDepth, td),
    (cross.height - 86) / Math.max(stockDepth, td),
    2 * stockHalfSpace / sw,
    (crossCell - 32) / td
  ) * .8;
  const parentHeight = stockDepth * scale;
  const tenonHeight = td * scale;
  const tenonWidth = tl * scale;
  const stockWidth = sw * scale;
  const left = (side.width - parentWidth - tenonWidth) / 2;
  const shoulder = left + parentWidth;

  rect("main", left + parentWidth / 2, sideY, parentWidth, parentHeight);
  rect("tip", shoulder + tenonWidth / 2, sideY, tenonWidth, tenonHeight);
  setGeometry("shoulder", {x1: shoulder, x2: shoulder, y1: sideY - parentHeight / 2, y2: sideY + parentHeight / 2});
  setGeometry("centerline", {x1: left, x2: shoulder + tenonWidth, y1: sideY, y2: sideY});
  dimension(sideDimensions, shoulder, shoulder + tenonWidth, sideY + tenonHeight / 2,
    sideY + Math.max(parentHeight, tenonHeight) / 2 + 17, inch(tl),
    Math.min(100, side.width - shoulder - 16), false, sideY + parentHeight / 2);

  el("cross-stock-rect").setAttribute("visibility", ss === "round" ? "hidden" : "visible");
  el("cross-stock-circle").setAttribute("visibility", ss === "round" ? "visible" : "hidden");
  rect("cross-stock-rect", stockCenter, crossY, stockWidth, parentHeight);
  circle("cross-stock-circle", stockCenter, crossY, stockWidth / 2);
  el("cross-tip-rect").setAttribute("visibility", ts === "square" ? "visible" : "hidden");
  el("cross-tip-circle").setAttribute("visibility", ts === "round" ? "visible" : "hidden");
  rect("cross-tip-rect", tipCenter, crossY, tenonHeight, tenonHeight);
  circle("cross-tip-circle", tipCenter, crossY, tenonHeight / 2);

  dimension(crossDimensions, stockCenter - stockWidth / 2, stockCenter + stockWidth / 2,
    crossY + parentHeight / 2, crossY + parentHeight / 2 + 17, (ss === "round" ? "Ø" : "") + inch(sw), 2 * stockCenter - 16);
  dimension(crossDimensions, tipCenter - tenonHeight / 2, tipCenter + tenonHeight / 2,
    crossY + tenonHeight / 2, crossY + tenonHeight / 2 + 17, (ts === "round" ? "Ø" : "") + inch(td), crossCell - 16);
  if (ss === "rect") {
    const edge = stockCenter + stockWidth / 2;
    dimension(crossDimensions, crossY - parentHeight / 2, crossY + parentHeight / 2,
      edge, edge + 10, inch(stockDepth), crossCell - edge - 20, true);
  }
}

const drawingObserver = new ResizeObserver(draw2D);
drawingObserver.observe(el("side-svg"));
drawingObserver.observe(el("cross-svg"));

function calculate(){
 Object.keys(defaults).forEach(function(k){
  var slider=el(k+"-r");
  var percent=100*(Number(slider.value)-Number(slider.min))/(Number(slider.max)-Number(slider.min));
  slider.parentElement.querySelector(".tn-fill").style.width=percent+"%";
  slider.setAttribute("aria-valuetext",slider.value+(k==="a"?"%":" in"));
 });
 var sw=val("sw");
 var sh=val("sh");
 var td=val("td");
 var tl=val("tl");
 var a=val("a");
 var ss=el("stock-shape").value;
 var ts=el("tenon-shape").value;

 var ok=sw>0&&(ss!=="rect"||sh>0)&&td>0&&tl>0&&a>=0&&
  [sw,sh,td,tl,a].every(isFinite);

 var areaS=ss==="round"?
  Math.PI*sw*sw/4:ss==="square"?sw*sw:sw*sh;
 var areaT=ts==="round"?Math.PI*td*td/4:td*td;

 if(ok&&areaT>areaS)ok=false;

 if(!ok){
  solids=[];
  currentDrawing=null;
  renderModel();
  draw2D();
  el("warning").textContent=
   "Enter valid dimensions. The finished tenon area must not exceed the starting stock area.";
  ["prep","original","volume","stock-area","tenon-area","factor"].forEach(function(k){
   el(k).textContent="—";
  });
  return;
 }

 el("warning").textContent="";

 var vol=areaT*tl;
 var original=vol/areaS;
 var prep=original*(1+a/100);

 el("prep").textContent=inch(prep);
 el("original").textContent=inch(original);
 el("volume").textContent=vol.toFixed(3)+" in³";
 el("stock-area").textContent=areaS.toFixed(3)+" in²";
 el("tenon-area").textContent=areaT.toFixed(3)+" in²";
 el("factor").textContent=(areaS/areaT).toFixed(3)+"×";

 var stockDepth=ss==="rect"?sh:sw;
 currentDrawing={sw,stockDepth,td,tl,ss,ts};
 draw2D();
 updateModel(ss,ts,sw,stockDepth,td,tl);
}

updateLabels();
calculate();
})();

document.getElementById("tenon-footer-year").textContent = new Date().getFullYear();
