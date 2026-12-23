import * as THREE from 'three';

/* ---------- slide content (from the proposal; targets, not results) ---------- */
const SLIDES = [
 {k:'FYP-I Proposal Defence', t:'AI-Assisted Search-and-Rescue Drone',
  li:['Deep Learning • Computer Vision • Evidence-Grounded LLM',
      '<b>Hafiz Shahim Abdullah</b> (S2024AI013)','<b>Dayan Amjad</b> (S2024AI007)',
      'Supervisor: <b>Dr. Farukh Khan</b>','BS AI, 6th Semester'],
  notes:'This is a project proposal. No training or flight results are claimed.'},
 {k:'1 · Problem and Objectives', t:'Finding people from the air is hard',
  li:['<b>Problem:</b> people look very small, video review is tiring, detectors raise false alerts',
      '<b>Detect:</b> fine-tune an aerial person detector','<b>Track:</b> filter repeated alerts over time',
      '<b>Report:</b> LLM summaries that cite recorded evidence','<b>Decide:</b> a human operator always reviews'],
  note:'The detection boxes in the scene are an illustration, not model output.',
  notes:'Research questions: How do person pixel size and image resolution affect precision and recall? Does temporal filtering reduce false alerts without losing too much recall? Can a grounded LLM keep facts, citations, counts and timestamps correct?'},
 {k:'2 · Scope and Modules', t:'What we build, and what we do not',
  li:['<b>In scope:</b> RGB detection and tracking, human review, grounded LLM, telemetry, flight simulation',
      '<b>Out of scope:</b> face recognition, injury diagnosis, autonomous rescue, thermal, precise geolocation',
      '<b>Shahim:</b> dataset, deep learning, tracking, metrics, dashboard',
      '<b>Dayan:</b> LLM retrieval, event store, telemetry and simulation, documentation',
      '<b>Shared:</b> integration, tests, report, defence'],
  note:'Work division is proposed.',
  notes:'Drone GPS is the observation location of the camera, not the position of the detected person. RGB cannot see people behind solid obstacles or dense canopy.'},
 {k:'3 · Requirements and Risks', t:'Targets we will be measured on',
  li:['Recall <b>≥ 0.80</b>, precision <b>≥ 0.75</b>','False alerts <b>≤ 1 per minute</b>',
      '<b>≥ 5 FPS</b> analysed, alert delay p95 <b>≤ 2 s</b>','LLM: correct citations and numbers on <b>≥ 30 cases</b>, p95 <b>≤ 15 s</b>',
      '<b>Risks handled:</b> aerial fine-tuning, numeric checks, local recording, pilot override'],
  note:'Proposed acceptance targets, not measured results.',
  notes:'Small-person misses: aerial adaptation and resolution experiments. Invented LLM facts: event-ID grounding, numeric checks and a template fallback. Link loss: local recording and autopilot failsafes. Power and thrust must be verified before flight.'},
 {k:'4 · Architecture and Tools', t:'From camera to reviewed report',
  li:['Camera / Raspberry Pi → video link → <b>YOLO-family detector</b>','<b>OpenCV + ByteTrack</b> → event store (SQLite) + telemetry',
      'Retrieval → <b>local LLM</b> → output checks → human review','<b>Flight path is separate:</b> pilot and autopilot; the LLM has no flight commands'],
  note:'Tools: Python, PyTorch, ArduPilot SITL, MAVLink, OpenSCAD.',
  notes:'If the LLM fails, detection, event storage and flight control continue. ByteTrack is a candidate; its implementation and licence will be checked.'},
 {k:'Hardware concept', t:'450 mm quadcopter, part by part',
  li:['Frame, 4 motors, 254 mm propellers','<b>3S 5200 mAh</b> LiPo battery','<b>Raspberry Pi 4</b> + Camera Module 3',
      'Autopilot + GPS / compass','Estimated hardware: <b>USD 555–1,070</b> (about 638–1,231 with 15% contingency)'],
  note:'Concept geometry from our OpenSCAD design. Not a flight-qualified airframe. Drag to rotate.',
  notes:'The first prototype prefers a purchased load-bearing frame. Motor thrust, mass and current must be verified before buying and before flight.'},
 {k:'5 · Plan', t:'FYP-II: 60% at midterm, 100% at final',
  li:['<b>Weeks 1–4:</b> scope, data audit, baseline (25%)','<b>Weeks 5–6:</b> fine-tuning, tracking, dashboard (40%)',
      '<b>Weeks 7–8:</b> event store, LLM, simulation (<b>60% midterm</b>)','<b>Weeks 9–12:</b> integration and hardware bench work (80%)',
      '<b>Weeks 13–16:</b> held-out tests, report, defence (<b>100%</b>)'],
  note:'Percentages are planned work weight, not current progress.',
  notes:'Expected outcome: an evaluated detection and tracking pipeline, a human-review dashboard, a grounded reporting assistant and documented wiring and CAD concepts. Flight trials only with approval.'},
 {k:'Thank you', t:'Questions?',
  li:['AI finds candidates. <b>Humans decide.</b>','Every report cites its evidence.','Flight control stays independent of AI.'],
  notes:'Prepare: Why an LLM and not only a template? How is data leakage avoided? How are unsupported summaries detected? What works if the radio, video or LLM fails? What is validated and what is still concept?'},
];

/* ---------- slide UI ---------- */
const $ = id => document.getElementById(id);
let cur = 0, autoId = null, onSlide = () => {};
function show(i){
  cur = Math.max(0, Math.min(SLIDES.length-1, i));
  const s = SLIDES[cur], p = $('panel');
  p.classList.remove('in'); void p.offsetWidth;
  p.innerHTML = `<div class="kicker">${s.k}</div><h1>${s.t}</h1><ul>${s.li.map(x=>`<li>${x}</li>`).join('')}</ul>`+(s.note?`<p class="note">${s.note}</p>`:'');
  p.classList.add('in'); p.scrollTop = 0;
  $('notes').textContent = s.notes;
  $('num').textContent = `${cur+1} / ${SLIDES.length}`;
  $('prog').style.width = `${(cur+1)/SLIDES.length*100}%`;
  if (location.hash !== '#'+(cur+1)) try { history.replaceState(null,'','#'+(cur+1)); } catch {}
  onSlide(cur);
}
function toggleAuto(){
  autoId = autoId ? (clearInterval(autoId), null) : setInterval(()=>show((cur+1)%SLIDES.length), 12000);
  $('auto').setAttribute('aria-pressed', !!autoId);
}
function toggleNotes(){
  const on = $('notes').style.display !== 'block';
  $('notes').style.display = on ? 'block' : 'none'; $('nbtn').setAttribute('aria-pressed', on);
}
function toggleFull(){ document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.(); }
$('prev').onclick = ()=>show(cur-1); $('next').onclick = ()=>show(cur+1);
$('auto').onclick = toggleAuto; $('nbtn').onclick = toggleNotes; $('full').onclick = toggleFull;
addEventListener('keydown', e=>{
  if (e.ctrlKey||e.metaKey||e.altKey) return;
  if (e.target.tagName==='BUTTON' && (e.key===' '||e.key==='Enter')) return;
  if (['ArrowRight','ArrowDown','PageDown',' ','Enter'].includes(e.key)) { e.preventDefault(); show(cur+1); }
  else if (['ArrowLeft','ArrowUp','PageUp','Backspace'].includes(e.key)) { e.preventDefault(); show(cur-1); }
  else if (e.key==='Home') show(0); else if (e.key==='End') show(SLIDES.length-1);
  else if (e.key==='f'||e.key==='F') toggleFull(); else if (e.key==='n'||e.key==='N') toggleNotes();
  else if (e.key==='a'||e.key==='A') toggleAuto(); else if (e.key==='h'||e.key==='H') document.body.classList.toggle('hide');
});

/* ---------- 3D ---------- */
function start3D(){
const renderer = new THREE.WebGLRenderer({antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
document.body.prepend(renderer.domElement);
const scene = new THREE.Scene();
scene.background = new THREE.Color('#060b17'); scene.fog = new THREE.Fog('#060b17', 40, 110);
const camera = new THREE.PerspectiveCamera(42, 1, .1, 300);
scene.add(new THREE.HemisphereLight('#cfe4ff','#1a2238',1.6));
const sun = new THREE.DirectionalLight('#ffffff',2); sun.position.set(6,12,8); scene.add(sun);

const mat = (color, o={}) => new THREE.MeshStandardMaterial({color, roughness:.55, metalness:.25, ...o});
function box(w,h,d,color,x=0,y=0,z=0,parent=scene,o){ const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(color,o)); m.position.set(x,y,z); parent.add(m); return m; }
function cyl(r,h,color,x=0,y=0,z=0,parent=scene){ const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,32),mat(color)); m.position.set(x,y,z); parent.add(m); return m; }
function label(text, scale=1, color='#eaf2ff'){
  const c=document.createElement('canvas'), g=c.getContext('2d'), font='600 44px Segoe UI, Arial';
  g.font=font; c.width=Math.ceil(g.measureText(text).width)+48; c.height=76;
  g.font=font; g.fillStyle='rgba(8,16,34,.86)'; g.beginPath(); g.roundRect?g.roundRect(0,0,c.width,76,18):g.rect(0,0,c.width,76); g.fill();
  g.fillStyle=color; g.textBaseline='middle'; g.fillText(text,24,40);
  const tex=new THREE.CanvasTexture(c); tex.colorSpace=THREE.SRGBColorSpace;
  const s=new THREE.Sprite(new THREE.SpriteMaterial({map:tex, depthTest:false, transparent:true}));
  s.scale.set(c.width/76*.55*scale, .55*scale, 1); s.renderOrder=10; return s;
}

/* drone, built from 3d_design/drone_concept.scad (1 unit = 100 mm, z-up mapped to y-up) */
function makeDrone(){
  const d=new THREE.Group(), parts={}, rotors=[];
  const part=(name,dir)=>{ const g=new THREE.Group(); g.userData.dir=new THREE.Vector3(...dir); d.add(g); parts[name]=g; return g; };
  const frame=part('frame',[0,0,0]);
  for(const a of [45,135,225,315]){ const r=a*Math.PI/180; box(2.25,.12,.24,'#5b6577',Math.cos(r)*1.125,0,-Math.sin(r)*1.125,frame).rotation.y=r; }
  box(1.4,.03,1.4,'#76849b',0,.1,0,frame); box(1.4,.03,1.4,'#76849b',0,.35,0,frame);
  for(const x of [-.5,.5]) for(const z of [-.5,.5]) cyl(.035,.22,'#aab4c4',x,.225,z,frame);
  for(const x of [-.55,.55]){ for(const z of [-.5,.5]) cyl(.04,.6,'#8d99ad',x,-.37,z,frame); box(.1,.08,1.55,'#222a38',x,-.67,0,frame); }
  const o=4.5/(2*Math.SQRT2);
  let i=0;
  for(const x of [-o,o]) for(const z of [-o,o]){
    const m=part('motor'+i,[x*.45,.35,z*.45]); cyl(.14,.24,'#d9433b',x,.14,z,m);
    const p=part('prop'+i,[x*.45,1.1,z*.45]); const spin=new THREE.Group(); spin.position.set(x,.29,z); p.add(spin);
    box(2.54,.015,.14,'#dfe8f7',0,0,0,spin); cyl(.06,.06,'#222a38',0,0,0,spin);
    const disc=new THREE.Mesh(new THREE.CircleGeometry(1.27,48), new THREE.MeshBasicMaterial({color:'#4fd1ff',transparent:true,opacity:.13,side:THREE.DoubleSide,depthWrite:false}));
    disc.rotation.x=-Math.PI/2; disc.position.set(x,.285,z); p.add(disc);
    rotors.push({spin, dir:(x*z>0?1:-1)}); i++;
  }
  box(1.35,.25,.44,'#ff8a3d',0,.5,0,part('battery',[0,1.7,0]));
  box(.85,.12,.56,'#2f6fd1',0,.23,0,part('pi',[1.9,.45,.6]));
  box(.6,.18,.45,'#2fae6b',0,.45,-.45,part('fc',[-1.7,1.0,-.7]));
  const gps=part('gps',[0,2.5,-.2]); cyl(.03,.58,'#c9d2e0',0,.99,0,gps); cyl(.24,.08,'#ffffff',0,1.3,0,gps);
  const cam=part('camera',[0,-.5,2.2]); box(.42,.38,.1,'#3b55c9',0,-.18,.78,cam); cyl(.07,.1,'#05070c',0,-.18,.88,cam).rotation.x=Math.PI/2;
  return {group:d, parts, rotors};
}

/* stage: every scene sits in its own group */
const stages=[]; const stage=()=>{ const g=new THREE.Group(); g.visible=false; scene.add(g); stages.push(g); return g; };
const hero=makeDrone(); scene.add(hero.group);
const spinners=[hero.rotors];

// stars
const sp=new Float32Array(1800); for(let i=0;i<sp.length;i+=3){ const v=new THREE.Vector3().randomDirection().multiplyScalar(60+Math.random()*30); sp.set([v.x,Math.abs(v.y),v.z],i); }
const sg=new THREE.BufferGeometry(); sg.setAttribute('position',new THREE.BufferAttribute(sp,3));
const stars=new THREE.Points(sg,new THREE.PointsMaterial({color:'#8fb2ff',size:.18,fog:false})); scene.add(stars);

// terrain with people and detection boxes (slides 1-4 style search world)
const world=new THREE.Group(); scene.add(world);
const tg=new THREE.PlaneGeometry(70,70,70,70); tg.rotateX(-Math.PI/2);
const tp=tg.attributes.position; for(let i=0;i<tp.count;i++){ const x=tp.getX(i), z=tp.getZ(i); tp.setY(i, (Math.sin(x*.23)*Math.cos(z*.19)*1.3+Math.sin((x+z)*.11))*Math.min(1,Math.hypot(x,z)/14)); }
tg.computeVertexNormals();
const ground=new THREE.Mesh(tg,mat('#14322f',{flatShading:true,metalness:0,roughness:1})); ground.position.y=-6; world.add(ground);
const grid=new THREE.Mesh(tg,new THREE.MeshBasicMaterial({color:'#2d8f86',wireframe:true,transparent:true,opacity:.18})); grid.position.y=-5.98; world.add(grid);
for(let i=0;i<90;i++){ const a=i*2.4, r=7+(i*7.3)%24, x=Math.cos(a)*r, z=Math.sin(a)*r;
  const t=new THREE.Mesh(new THREE.ConeGeometry(.45,1.6,7),mat('#1f5a41',{flatShading:true})); t.position.set(x,-5,z); world.add(t); }
const people=[[4.5,-1],[1,5.5],[-5,2]].map(([x,z],i)=>{
  const g=new THREE.Group(); g.position.set(x,-5.7,z); world.add(g);
  cyl(.16,.6,'#ffb15c',0,.2,0,g); const h=new THREE.Mesh(new THREE.SphereGeometry(.16,16,12),mat('#ffd8a8')); h.position.y=.68; g.add(h);
  const b=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(.9,1.3,.9)),new THREE.LineBasicMaterial({color:'#ff8a3d'})); b.position.y=.4; g.add(b);
  const l=label('person ?  #'+(i+1),.9,'#ffb27a'); l.position.y=1.6; g.add(l);
  return {g,b,l};
});
const beam=new THREE.Mesh(new THREE.ConeGeometry(2.6,5.4,40,1,true),new THREE.MeshBasicMaterial({color:'#4fd1ff',transparent:true,opacity:.09,side:THREE.DoubleSide,depthWrite:false})); world.add(beam);

// slide 3: two module towers
const s2=stage();
function tower(x,title,items,color){
  items.forEach((t,i)=>{ const y=-2.2+i*1.05; const b=box(2.8,.8,1.3,color,x,y,0,s2,{transparent:true,opacity:.92}); b.userData.y=y;
    const l=label(t,.85); l.position.set(x,y,.9); s2.add(l); });
  const l=label(title,1.15,'#4fd1ff'); l.position.set(x,-2.2+items.length*1.05+.1,0); s2.add(l);
}
tower(-1.8,'Shahim',['Dataset','Deep learning','Tracking','Dashboard'],'#2f6fd1');
tower(1.8,'Dayan',['LLM reports','Event store','Telemetry / SITL','Documentation'],'#c9662a');

// slide 4: target gauges
const s3=stage(), gauges=[];
[['Recall ≥ 0.80',.80,-2.1,1.7,'#4fd1ff'],['Precision ≥ 0.75',.75,2.1,1.7,'#ff8a3d'],['≤ 1 false alert / min',.2,-2.1,-1.7,'#7ee08a'],['≥ 5 FPS',.6,2.1,-1.7,'#c59bff']].forEach(([t,v,x,y,c])=>{
  const g=new THREE.Group(); g.position.set(x,y,0); s3.add(g);
  g.add(new THREE.Mesh(new THREE.TorusGeometry(1.1,.1,12,90),mat('#22304c')));
  const arc=new THREE.Mesh(new THREE.TorusGeometry(1.1,.17,14,90,Math.PI*2*v),mat(c,{emissive:c,emissiveIntensity:.35})); arc.rotation.z=Math.PI/2; g.add(arc);
  const l=label(t,.82); l.position.z=.4; g.add(l); gauges.push(g);
});

// slide 5: pipeline with moving data packets
const s4=stage();
const nodes=[['Camera + Pi',-3.6,2.2],['Detector',0,2.2],['Track + filter',3.6,2.2],['Event store',3.6,-.2],['Local LLM',0,-.2],['Checks + human',-3.6,-.2]];
nodes.forEach(([t,x,y],i)=>{ box(1.9,1,1,i>3?'#c9662a':'#2f6fd1',x,y,0,s4); const l=label(t,.8); l.position.set(x,y-.9,.6); s4.add(l); });
['Pilot RC + GPS','Autopilot','ESCs + motors'].forEach((t,i)=>{ const x=-3.6+i*3.6; box(1.9,.8,.8,'#2f8a5b',x,-2.9,0,s4); const l=label(t,.8); l.position.set(x,-3.7,.5); s4.add(l); });
const packets=[];
function link(a,b,color,n){
  s4.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([a,b]),new THREE.LineBasicMaterial({color})));
  for(let i=0;i<n;i++){ const m=new THREE.Mesh(new THREE.SphereGeometry(.13,14,10),new THREE.MeshBasicMaterial({color})); s4.add(m); packets.push({m,a,b,o:i/n}); }
}
const V=(x,y)=>new THREE.Vector3(x,y,0);
for(let i=0;i<5;i++) link(V(nodes[i][1],nodes[i][2]),V(nodes[i+1][1],nodes[i+1][2]),'#4fd1ff',3);
link(V(-3.6,-2.9),V(0,-2.9),'#7ee08a',3); link(V(0,-2.9),V(3.6,-2.9),'#7ee08a',3);
const sep=label('Independent flight path',.8,'#7ee08a'); sep.position.set(0,-1.9,0); s4.add(sep);

// slide 6: exploded-view labels
const s5=stage();
const tags=[['battery','LiPo battery',[0,.95,0]],['pi','Raspberry Pi 4',[0,.7,.2]],['fc','Autopilot',[-.85,.55,-.45]],['gps','GPS / compass',[0,1.7,0]],['camera','Camera',[0,-.65,.85]],['motor3','Motor',[1.59,-.25,1.59]],['prop2','Propeller',[1.59,.65,-1.59]]]
  .map(([p,t,off])=>{ const l=label(t,.75); s5.add(l); return {l,p,off:new THREE.Vector3(...off)}; });

// slide 7: rising timeline
const s6=stage(), steps=[];
[[25,'Wk 1–4'],[40,'Wk 5–6'],[60,'Midterm'],[80,'Wk 9–12'],[100,'Final']].forEach(([pc,t],i)=>{
  const x=-3.6+i*1.8, h=pc/100*4.6, c=pc===60||pc===100?'#ff8a3d':'#2f6fd1';
  const m=box(1.3,h,1.3,c,x,-2.6+h/2,0,s6); const a=label(pc+'%',.95,'#ffd0ad'); s6.add(a); const b=label(t,.7); b.position.set(x,-3.1,.8); s6.add(b);
  steps.push({m,a,h,x,i});
});

/* camera: [distance, azimuth, elevation, target y, fit width] and drone pose [x,y,z,scale] per slide */
const VIEW=[[12,.6,.28,-.8,7],[19,.2,.5,-2.6,11],[13,0,.1,.3,7.5],[14,0,.05,0,9],[15,0,.06,-.6,10.5],[12,.7,.38,.4,8],[14,-.25,.2,-.3,10],[13,.5,.22,-.5,7]];
const POSE=[[0,0,0,1],[0,0,0,.8],[0,3.6,-2,.45],[0,4,-3,.45],[0,4.4,-2,.4],[0,0,0,1.15],[3.6,3.4,0,.42],[0,0,0,1]];
const view={d:30,az:1.4,el:.5,ty:0,w:8}; const drag={az:0,el:0}; let t0=0, idx=0;
let down=null; const el=renderer.domElement;
el.addEventListener('pointerdown',e=>{down=[e.clientX,e.clientY]; el.setPointerCapture(e.pointerId);});
el.addEventListener('pointermove',e=>{ if(!down)return; drag.az-=(e.clientX-down[0])*.006; drag.el+=(e.clientY-down[1])*.004; drag.el=Math.max(-.6,Math.min(.8,drag.el)); down=[e.clientX,e.clientY]; });
el.addEventListener('pointerup',()=>down=null); el.addEventListener('pointercancel',()=>down=null);

let fit=1;
function resize(){
  const w=innerWidth,h=innerHeight, wide=w>h; renderer.setSize(w,h);
  camera.aspect=w/h;
  // shift the 3D subject clear of the text panel
  if(document.body.classList.contains('hide')) camera.clearViewOffset();
  else camera.setViewOffset(w,h, wide?-w*.23:0, wide?0:h*.24, w,h);
  camera.updateProjectionMatrix();
}
addEventListener('resize',resize); addEventListener('keyup',e=>{ if(e.key==='h'||e.key==='H') resize(); }); resize();

const clock=new THREE.Clock(); let now=0;
onSlide=i=>{ idx=i; t0=now; drag.az=drag.el=0; stages.forEach(s=>s.visible=false);
  const s={2:s2,3:s3,4:s4,5:s5,6:s6}[i]; if(s) s.visible=true; };
onSlide(cur);
const tmp=new THREE.Vector3();
renderer.setAnimationLoop(()=>{
  const dt=Math.min(clock.getDelta(),.05); now+=dt; const k=1-Math.exp(-dt*3), age=now-t0;
  const [d,az,e,ty,w]=VIEW[idx]; view.d+=(d-view.d)*k; view.az+=(az-view.az)*k; view.el+=(e-view.el)*k; view.ty+=(ty-view.ty)*k; view.w+=(w-view.w)*k;
  const sway=(idx===0||idx===5||idx===7)?Math.sin(now*.25)*.6:Math.sin(now*.25)*.08;
  // pull back on narrow screens so the whole scene fits
  const wide=innerWidth>innerHeight, avail=camera.aspect*(wide?.54:1)*2*Math.tan(THREE.MathUtils.degToRad(21));
  fit=Math.max(1, view.w/(avail*view.d));
  const R=view.d*fit, a=view.az+sway+drag.az, b=view.el+drag.el;
  camera.position.set(R*Math.sin(a)*Math.cos(b), view.ty+R*Math.sin(b), R*Math.cos(a)*Math.cos(b)); camera.lookAt(0,view.ty,0);
  scene.fog.near=R+25; scene.fog.far=R+90;

  const [px,py,pz,ps]=POSE[idx], h=hero.group;
  const orbit=idx===1;
  tmp.set(orbit?Math.sin(now*.45)*3.5:px, py+Math.sin(now*1.7)*.12, orbit?Math.cos(now*.45)*3.5:pz);
  h.position.lerp(tmp,k); h.scale.setScalar(h.scale.x+(ps-h.scale.x)*k);
  h.rotation.set(Math.sin(now*1.1)*.03, orbit?now*.45+Math.PI/2:h.rotation.y*(1-k), Math.cos(now*.9)*.03);
  spinners.forEach(rs=>rs.forEach(r=>r.spin.rotation.y+=r.dir*dt*24));
  const ex=idx===5?THREE.MathUtils.smoothstep(age,.5,2.6):0;
  for(const g of Object.values(hero.parts)){ tmp.copy(g.userData.dir).multiplyScalar(ex*.8); g.position.lerp(tmp,k*2); }
  tags.forEach(t=>{ const g=hero.parts[t.p]; t.l.position.copy(t.off).add(g.position).multiplyScalar(h.scale.x).add(h.position); t.l.material.opacity=ex; });

  world.visible=idx<2||idx===7;
  beam.visible=idx===1; beam.position.set(h.position.x,h.position.y-3.1,h.position.z);
  people.forEach(p=>{ const near=Math.hypot(p.g.position.x-h.position.x,p.g.position.z-h.position.z)<5; const on=idx===1&&near; p.b.visible=p.l.visible=on; if(on) p.b.scale.setScalar(1+Math.sin(now*6)*.06); });
  if(idx===2) s2.children.forEach((c,i)=>{ if(c.userData.y!==undefined) c.position.y=c.userData.y+Math.max(0,1-age*1.4+i*.04)*6; });
  gauges.forEach((g,i)=>{ g.scale.setScalar(THREE.MathUtils.smoothstep(age,i*.2,i*.2+.8)+.001); g.rotation.y=Math.sin(now*.8+i)*.25; });
  packets.forEach(p=>p.m.position.lerpVectors(p.a,p.b,(now*.55+p.o)%1));
  steps.forEach(s=>{ const g=THREE.MathUtils.smoothstep(age,s.i*.3,s.i*.3+.9)+.001; s.m.scale.y=g; s.m.position.y=-2.6+s.h*g/2; s.a.position.set(s.x,-2.6+s.h*g+.4,0); });
  stars.rotation.y=now*.006;
  renderer.render(scene,camera);
});
}

const h = parseInt(location.hash.slice(1),10);
show(h ? h-1 : 0);
try { start3D(); } catch (e) { console.error(e); $('err').style.display='block'; }
addEventListener('hashchange', ()=>{ const n=parseInt(location.hash.slice(1),10); if(n && n-1!==cur) show(n-1); });
