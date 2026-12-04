// Animated chest-day guide. Tempo = seconds lowering - pause at bottom - lifting.
function an(attr,a,b,p){var t=p[0]+p[1]+p[2]+(p[3]||0),k=[0,p[0]/t,(p[0]+p[1])/t,(p[0]+p[1]+p[2])/t],v=[a,b,b,a];
  if(p[3]){k.push(1);v.push(a)}else{k[3]=1}
  return '<animate attributeName="'+attr+'" values="'+v.join(';')+'" keyTimes="'+k.map(function(x){return +x.toFixed(3)}).join(';')+'" dur="'+t+'s" repeatCount="indefinite"/>'}
var P5=[3,1,1,0];
var EX=[
{n:"Barbell Bench Press",sr:"4 x 8-10",tempo:"3-1-1",rest:"90 sec",
 cues:["Shoulder blades pulled back and down, feet flat on floor","Lower the bar to mid-chest, elbows about 45 degrees from body","Press up and slightly back over the shoulders, do not bounce"],bad:"Flaring elbows wide, lifting hips off the bench.",
 svg:'<line class="eq" x1="20" y1="90" x2="130" y2="90" stroke-width="8"/><line x1="46" y1="80" x2="110" y2="80"/><path d="M110 80L138 74L140 104"/><circle class="h" cx="33" cy="80" r="9"/><line x1="56" y1="80" x2="56" y2="30">'+an('y2',30,68,P5)+'</line><circle class="eq o" cx="56" cy="30" r="12">'+an('cy',30,68,P5)+'</circle>'},
{n:"Incline Dumbbell Press",sr:"3 x 10-12",tempo:"3-1-1",rest:"75 sec",
 cues:["Bench at 30 degrees, chest up, shoulders back","Lower dumbbells to the sides of the upper chest","Press straight up, bring them close at the top without clanking"],bad:"Bench too steep so shoulders take over.",
 svg:'<line class="eq" x1="62" y1="62" x2="118" y2="100" stroke-width="8"/><line x1="72" y1="68" x2="106" y2="92"/><path d="M106 92L132 84L136 106"/><circle class="h" cx="60" cy="58" r="9"/><line x1="76" y1="68" x2="76" y2="22">'+an('y2',22,62,P5)+'</line><circle class="eq" cx="76" cy="22" r="9">'+an('cy',22,62,P5)+'</circle><line x1="10" y1="108" x2="190" y2="108" stroke-width="2"/>'},
{n:"Dumbbell Fly",sr:"3 x 12-15",tempo:"3-1-2",rest:"60 sec",
 cues:["Slight bend in elbows, keep it fixed the whole rep","Open wide until you feel a stretch across the chest","Squeeze as if hugging a big tree to bring them back up"],bad:"Going too heavy and turning it into a press.",
 svg:'<line class="eq" x1="60" y1="92" x2="140" y2="92" stroke-width="8"/><rect x="78" y="70" width="44" height="18" rx="6" style="fill:none"/><circle class="h" cx="100" cy="106" r="7"/><line x1="78" y1="74" x2="88" y2="24">'+an('x2',88,28,[3,1,2,0])+an('y2',24,68,[3,1,2,0])+'</line><line x1="122" y1="74" x2="112" y2="24">'+an('x2',112,172,[3,1,2,0])+an('y2',24,68,[3,1,2,0])+'</line><circle class="eq" cx="88" cy="24" r="8">'+an('cx',88,28,[3,1,2,0])+an('cy',24,68,[3,1,2,0])+'</circle><circle class="eq" cx="112" cy="24" r="8">'+an('cx',112,172,[3,1,2,0])+an('cy',24,68,[3,1,2,0])+'</circle>'},
{n:"Cable Crossover",sr:"3 x 12-15",tempo:"2-0-2 (hold 1 sec squeeze)",rest:"60 sec",
 cues:["One foot slightly forward, small lean, ribs down","Arms wide with a soft elbow bend, pull down and together","Hold the squeeze for 1 second, then return slowly"],bad:"Swinging the body to move the weight.",
 svg:'<circle class="h" cx="100" cy="24" r="9"/><line x1="100" y1="34" x2="100" y2="76"/><path d="M100 76L86 106M100 76L114 106"/><line x1="90" y1="42" x2="48" y2="50">'+an('x2',98,48,[2,0,2,1])+an('y2',84,50,[2,0,2,1])+'</line><line x1="110" y1="42" x2="152" y2="50">'+an('x2',102,152,[2,0,2,1])+an('y2',84,50,[2,0,2,1])+'</line><line class="eq" x1="20" y1="8" x2="48" y2="50" stroke-width="2">'+an('x2',98,48,[2,0,2,1])+an('y2',84,50,[2,0,2,1])+'</line><line class="eq" x1="180" y1="8" x2="152" y2="50" stroke-width="2">'+an('x2',102,152,[2,0,2,1])+an('y2',84,50,[2,0,2,1])+'</line>'},
{n:"Push-up",sr:"3 x 12-20 (stop 2 reps before failure)",tempo:"2-0-1",rest:"45-60 sec",
 cues:["Hands just wider than shoulders, body in one straight line","Squeeze glutes and abs, elbows about 45 degrees","Lower until chest is a fist away from floor, press up fully"],bad:"Hips sagging or head dropping first.",
 svg:'<line x1="10" y1="108" x2="190" y2="108" stroke-width="2"/><line x1="24" y1="102" x2="140" y2="70">'+an('y2',70,92,[2,0,1,0])+'</line><line x1="140" y1="70" x2="140" y2="106">'+an('y1',70,92,[2,0,1,0])+'</line><circle class="h" cx="154" cy="66" r="8">'+an('cy',66,88,[2,0,1,0])+'</circle>'}
];
function renderGuide(id){var el=document.getElementById(id);if(!el)return;
  el.innerHTML='<style>.fig{width:100%;max-width:320px;display:block;margin:0 auto;color:var(--ink)}.fig line,.fig path,.fig rect{stroke:currentColor;stroke-width:5;stroke-linecap:round;stroke-linejoin:round;fill:none}.fig .h{fill:currentColor;stroke:none}.fig .eq{stroke:var(--a);fill:var(--a)}.fig .o{fill:none}.chips span{display:inline-block;border:1px solid var(--l);border-radius:999px;padding:2px 12px;margin:2px 4px 2px 0;font-size:14px}.cue{margin:8px 0 8px 20px;padding:0}.bad{color:var(--m);font-size:15px}</style><p class="m">Tempo = seconds lowering - pause at bottom - lifting.</p>'+
  EX.map(function(e,i){return '<div class="c" style="white-space:normal"><b>'+(i+1)+'. '+e.n+'</b><svg class="fig" viewBox="0 0 200 118" role="img" aria-label="'+e.n+' animation">'+e.svg+'</svg><div class="chips"><span>Sets x reps: '+e.sr+'</span><span>Tempo: '+e.tempo+'</span><span>Rest: '+e.rest+'</span></div><ul class="cue">'+e.cues.map(function(c){return '<li>'+c+'</li>'}).join('')+'</ul><div class="bad">Avoid: '+e.bad+'</div></div>'}).join('');
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)el.querySelectorAll('svg').forEach(function(s){s.pauseAnimations()})}

// ---- Per-client plan renderer. plan=[{day,items:[{k,sr,tempo,rest}]}], k = index in EX
function renderPlan(id,plan){var el=document.getElementById(id);if(!el)return;
  var css='<style>.fig{width:100%;max-width:320px;display:block;margin:0 auto;color:var(--ink)}.fig line,.fig path,.fig rect{stroke:currentColor;stroke-width:5;stroke-linecap:round;stroke-linejoin:round;fill:none}.fig .h{fill:currentColor;stroke:none}.fig .eq{stroke:var(--a);fill:var(--a)}.fig .o{fill:none}.chips span{display:inline-block;border:1px solid var(--l);border-radius:999px;padding:2px 12px;margin:2px 4px 2px 0;font-size:14px}.cue{margin:8px 0 8px 20px;padding:0}.bad{color:var(--m);font-size:15px}</style>';
  var h=plan.length?'<p class="m">Tempo = seconds lowering - pause at bottom - lifting.</p>':'<p class="m">Your trainer has not added a plan yet.</p>';
  plan.forEach(function(d){h+='<h3>'+String(d.day).replace(/[&<>]/g,'')+'</h3>';
    d.items.forEach(function(t,i){var e=EX[t.k];if(!e)return;var s=function(x){return String(x||'').replace(/[&<>]/g,'')};
      h+='<div class="c" style="white-space:normal"><b>'+(i+1)+'. '+e.n+'</b><svg class="fig" viewBox="0 0 200 118" role="img" aria-label="'+e.n+' animation">'+e.svg+'</svg><div class="chips"><span>Sets x reps: '+s(t.sr)+'</span><span>Tempo: '+s(t.tempo)+'</span><span>Rest: '+s(t.rest)+'</span></div><ul class="cue">'+e.cues.map(function(c){return '<li>'+c+'</li>'}).join('')+'</ul><div class="bad">Avoid: '+e.bad+'</div></div>'})});
  el.innerHTML=css+h;
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)el.querySelectorAll('svg').forEach(function(s){s.pauseAnimations()})}
