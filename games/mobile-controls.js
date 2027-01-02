/* 通用手机虚拟按键：为键盘控制的游戏注入可按住的触屏按键 */
(function(){
  "use strict";
  if(window.__mobileControlsLoaded) return; window.__mobileControlsLoaded=true;
  var path=location.pathname;
  var preset=null;
  if(path.indexOf("tank-turmoil")>=0){
    preset={title:"坦克动荡",pad:{up:"w",left:"a",down:"s",right:"d"},actions:[{key:" ",label:"🔥 开火",cls:"fire"},{key:"r",label:"↻ 重开",once:true}]};
  }else if(path.indexOf("/2048/")>=0){
    preset={title:"2048",pad:{up:"ArrowUp",left:"ArrowLeft",down:"ArrowDown",right:"ArrowRight"},actions:[{key:"r",label:"↻ 重开",once:true}]};
  }else if(path.indexOf("/hextris/")>=0){
    preset={title:"Hextris",pad:{left:"ArrowLeft",right:"ArrowRight",down:"ArrowDown"},actions:[{key:"p",label:"⏸ 暂停",once:true}]};
  }else if(path.indexOf("gravity-flip.html")>=0){
    preset={title:"重力翻转",pad:{left:"a",right:"d"},actions:[{key:" ",label:"🔄 翻转重力",cls:"fire"},{key:"r",label:"↻ 重开",once:true}]};
  }
  if(!preset) return;
  var coarse=(window.matchMedia&&matchMedia("(pointer: coarse)").matches)||("ontouchstart" in window)||(navigator.maxTouchPoints>0)||innerWidth<=820;
  if(!coarse) return;
  var KEYCODES={ArrowLeft:37,ArrowUp:38,ArrowRight:39,ArrowDown:40," ":32,Enter:13,w:87,a:65,s:83,d:68,r:82,p:80};
  var downCount={};
  function makeKeyEvent(type,key){
    var keyCode=KEYCODES[key]||0;
    var ev;
    try{ ev=new KeyboardEvent(type,{key:key,code:key===" "?"Space":(key.length===1?"Key"+key.toUpperCase():key),keyCode:keyCode,which:keyCode,bubbles:true,cancelable:true}); }
    catch(err){ ev=document.createEvent("KeyboardEvent"); ev.initKeyboardEvent(type,true,true,window,key,0,"",false,key); }
    try{ if(!ev.keyCode) Object.defineProperty(ev,"keyCode",{get:function(){return keyCode;}}); }catch(err){}
    try{ if(!ev.which) Object.defineProperty(ev,"which",{get:function(){return keyCode;}}); }catch(err){}
    return ev;
  }
  function dispatchKey(type,key){
    var t=document.body||document;
    t.dispatchEvent(makeKeyEvent(type,key));
  }
  function press(key){
    downCount[key]=(downCount[key]||0)+1;
    if(downCount[key]===1) dispatchKey("keydown",key);
  }
  function release(key){
    if(!downCount[key])return;
    downCount[key]--;
    if(downCount[key]<=0){ downCount[key]=0; dispatchKey("keyup",key); }
  }
  function tapKey(key){
    dispatchKey("keydown",key);
    setTimeout(function(){ dispatchKey("keyup",key); },70);
  }
  var style=document.createElement("style");
  style.textContent=[
    "#mc-root{position:fixed;inset:0;pointer-events:none;z-index:9998;font-family:system-ui,'Microsoft YaHei',sans-serif;-webkit-user-select:none;user-select:none}",
    "#mc-pad{position:absolute;left:max(10px,env(safe-area-inset-left));bottom:max(14px,env(safe-area-inset-bottom));display:grid;grid-template-columns:repeat(3,min(56px,15vw));grid-template-rows:repeat(3,min(56px,15vw));gap:6px;pointer-events:none;opacity:.88}",
    "#mc-acts{position:absolute;right:max(10px,env(safe-area-inset-right));bottom:max(14px,env(safe-area-inset-bottom));display:flex;flex-direction:column;align-items:flex-end;gap:10px;pointer-events:none;opacity:.9}",
    ".mc-btn{pointer-events:auto;touch-action:none;-webkit-tap-highlight-color:transparent;border:1px solid rgba(160,220,255,.48);background:rgba(8,24,38,.72);color:#e8f8ff;border-radius:14px;font:700 18px system-ui,'Microsoft YaHei',sans-serif;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 14px rgba(0,0,0,.35),inset 0 0 12px rgba(92,225,240,.08);backdrop-filter:blur(4px);cursor:pointer;user-select:none;padding:0}",
    ".mc-btn.on{background:rgba(52,160,200,.7);border-color:#9ef1ff;transform:scale(.95);color:#fff}",
    ".mc-btn.mc-up{grid-column:2;grid-row:1}.mc-btn.mc-left{grid-column:1;grid-row:2}.mc-btn.mc-right{grid-column:3;grid-row:2}.mc-btn.mc-down{grid-column:2;grid-row:3}",
    ".mc-act{min-width:88px;height:52px;padding:0 16px;border-radius:999px;font-size:15px;border-color:rgba(255,200,120,.55);background:rgba(36,24,10,.74);color:#ffe6ad}",
    ".mc-act.fire{width:82px;height:82px;padding:0;border-radius:50%;font-size:16px;background:rgba(72,22,22,.8);border-color:rgba(255,130,120,.65);color:#ffd7d2}",
    ".mc-act.on{background:rgba(180,70,55,.82)}",
    "@media (max-height:480px){#mc-pad{grid-template-columns:repeat(3,min(46px,12vw));grid-template-rows:repeat(3,min(46px,12vw));bottom:8px;left:8px}.mc-btn{font-size:15px;border-radius:11px}.mc-act{min-width:76px;height:44px;font-size:13px}.mc-act.fire{width:66px;height:66px}}",
    "#mc-hint{position:absolute;left:50%;bottom:max(6px,env(safe-area-inset-bottom));transform:translateX(-50%);font-size:10px;color:rgba(200,235,255,.55);pointer-events:none;white-space:nowrap}"
  ].join("\n");
  document.head.appendChild(style);
  var root=document.createElement("div"); root.id="mc-root";
  var pad=document.createElement("div"); pad.id="mc-pad";
  function makeBtn(cls,text){ var b=document.createElement("button"); b.type="button"; b.className="mc-btn "+cls; b.textContent=text; b.setAttribute("aria-label",text); return b; }
  function bindHold(btn,key){
    var pid=null;
    function down(e){ e.preventDefault(); e.stopPropagation(); if(pid!==null)return; pid=e.pointerId; try{btn.setPointerCapture(pid);}catch(err){} btn.classList.add("on"); press(key); }
    function up(e){ if(pid===null)return; e.preventDefault(); e.stopPropagation(); var id=pid; pid=null; try{btn.releasePointerCapture(id);}catch(err){} btn.classList.remove("on"); release(key); }
    btn.addEventListener("pointerdown",down,{passive:false});
    btn.addEventListener("pointerup",up,{passive:false});
    btn.addEventListener("pointercancel",up,{passive:false});
    btn.addEventListener("lostpointercapture",up,{passive:false});
    btn.addEventListener("contextmenu",function(e){e.preventDefault();});
  }
  ["up","left","right","down"].forEach(function(dir){
    if(!preset.pad||!preset.pad[dir])return;
    var txt={up:"▲",left:"◀",right:"▶",down:"▼"}[dir];
    var b=makeBtn("mc-"+dir,txt); b.setAttribute("data-dir",dir);
    bindHold(b,preset.pad[dir]); pad.appendChild(b);
  });
  root.appendChild(pad);
  var acts=document.createElement("div"); acts.id="mc-acts";
  (preset.actions||[]).forEach(function(act){
    var b=document.createElement("button"); b.type="button"; b.className="mc-btn mc-act "+(act.cls||""); b.textContent=act.label;
    if(act.once){
      b.addEventListener("pointerdown",function(e){ e.preventDefault(); e.stopPropagation(); b.classList.add("on"); tapKey(act.key); setTimeout(function(){b.classList.remove("on");},140); },{passive:false});
    }else{ bindHold(b,act.key); }
    b.addEventListener("contextmenu",function(e){e.preventDefault();});
    acts.appendChild(b);
  });
  root.appendChild(acts);
  var hint=document.createElement("div"); hint.id="mc-hint"; hint.textContent=preset.title+" · 触屏按键"; root.appendChild(hint);
  if(document.body)document.body.appendChild(root); else addEventListener("DOMContentLoaded",function(){document.body.appendChild(root);});
})();
