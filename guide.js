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

// ================= Exercise library (added). IMPORTANT: only add new items at the END, never reorder, because saved plans store the position number. =================
function mv(dx,dy,p){return an('transform','0 0',dx+' '+dy,p).replace('<animate ','<animateTransform type="translate" ')}
function X(g,n,svg,sr,tempo,rest,cues,bad){return{g:g,n:n,sr:sr,tempo:tempo,rest:rest,cues:cues,bad:bad,svg:svg}}
function wt(cx,cy,r,ax,ay,p){return '<circle class="eq" cx="'+cx+'" cy="'+cy+'" r="'+r+'">'+(ax?an('cx',ax[0],ax[1],p):'')+(ay?an('cy',ay[0],ay[1],p):'')+'</circle>'}
var BODY='<circle class="h" cx="100" cy="22" r="8"/><line x1="100" y1="32" x2="100" y2="72"/><path d="M100 72L88 106M100 72L112 106"/>';
function tPress(p){return BODY+'<line x1="100" y1="40" x2="78" y2="42">'+an('y2',42,12,p)+'</line><line x1="100" y1="40" x2="122" y2="42">'+an('y2',42,12,p)+'</line><line class="eq" x1="60" y1="42" x2="140" y2="42">'+an('y1',42,12,p)+an('y2',42,12,p)+'</line>'+wt(60,42,7,0,[42,12],p)+wt(140,42,7,0,[42,12],p)}
function tCurl(p,rev,cable){var a=rev?[124,104]:[104,124],b=rev?[46,90]:[90,46];if(rev){a=[124,104];b=[46,90]}
  var hx=rev?[124,104]:[104,124],hy=rev?[46,90]:[90,46];
  return BODY+'<line x1="100" y1="40" x2="104" y2="64"/><line x1="104" y1="64" x2="'+hx[0]+'" y2="'+hy[0]+'">'+an('x2',hx[0],hx[1],p)+an('y2',hy[0],hy[1],p)+'</line>'+(cable?'<line class="eq" x1="150" y1="2" x2="'+hx[0]+'" y2="'+hy[0]+'" stroke-width="2">'+an('x2',hx[0],hx[1],p)+an('y2',hy[0],hy[1],p)+'</line>':'')+wt(hx[0],hy[0],6,[hx[0],hx[1]],[hy[0],hy[1]],p)}
function tOver(p){return BODY+'<line x1="100" y1="40" x2="108" y2="18"/><line x1="108" y1="18" x2="92" y2="38">'+an('x2',92,108,p)+an('y2',38,0,p)+'</line>'+wt(92,38,6,[92,108],[38,0],p)}
function tLat(p){return BODY+'<line x1="92" y1="40" x2="84" y2="70">'+an('x2',84,52,p)+an('y2',70,42,p)+'</line><line x1="108" y1="40" x2="116" y2="70">'+an('x2',116,148,p)+an('y2',70,42,p)+'</line>'+wt(84,70,6,[84,52],[70,42],p)+wt(116,70,6,[116,148],[70,42],p)}
function tFront(p){return BODY+'<line x1="100" y1="40" x2="104" y2="70">'+an('x2',104,130,p)+an('y2',70,40,p)+'</line>'+wt(104,70,6,[104,130],[70,40],p)}
function tShrug(p){return BODY+'<line x1="88" y1="40" x2="86" y2="70">'+an('y1',40,34,p)+an('y2',70,64,p)+'</line><line x1="112" y1="40" x2="114" y2="70">'+an('y1',40,34,p)+an('y2',70,64,p)+'</line>'+wt(86,74,6,0,[74,68],p)+wt(114,74,6,0,[74,68],p)}
function tPulldown(p){return '<circle class="h" cx="100" cy="34" r="8"/><line x1="100" y1="44" x2="100" y2="82"/><path d="M100 82L128 82L128 106"/><line x1="92" y1="52" x2="76" y2="12">'+an('y2',12,46,p)+'</line><line x1="108" y1="52" x2="124" y2="12">'+an('y2',12,46,p)+'</line><line class="eq" x1="62" y1="12" x2="138" y2="12">'+an('y1',12,46,p)+an('y2',12,46,p)+'</line><line class="eq" x1="76" y1="0" x2="76" y2="12" stroke-width="2">'+an('y2',12,46,p)+'</line><line class="eq" x1="124" y1="0" x2="124" y2="12" stroke-width="2">'+an('y2',12,46,p)+'</line>'}
function tPullup(p){return '<line class="eq" x1="60" y1="8" x2="140" y2="8"/><line x1="88" y1="8" x2="96" y2="46">'+an('y2',46,28,p)+'</line><line x1="112" y1="8" x2="104" y2="46">'+an('y2',46,28,p)+'</line><g><circle class="h" cx="100" cy="34" r="8"/><line x1="100" y1="44" x2="100" y2="84"/><path d="M100 84L94 106M100 84L106 106"/>'+mv(0,-18,p)+'</g>'}
function tRow(p){return '<line x1="10" y1="108" x2="190" y2="108" stroke-width="2"/><circle class="h" cx="120" cy="38" r="8"/><line x1="60" y1="60" x2="108" y2="42"/><path d="M60 60L66 84L60 106"/><line x1="108" y1="42" x2="110" y2="84">'+an('x2',110,100,p)+an('y2',84,58,p)+'</line>'+wt(110,84,7,[110,100],[84,58],p)}
function tHinge(p){return '<line x1="10" y1="108" x2="190" y2="108" stroke-width="2"/><circle class="h" cx="101" cy="22" r="8">'+an('cx',101,141,p)+an('cy',22,54,p)+'</circle><line x1="100" y1="32" x2="96" y2="70">'+an('x1',100,132,p)+an('y1',32,58,p)+'</line><path d="M96 70L102 90L96 106"/><line x1="100" y1="32" x2="102" y2="78">'+an('x1',100,132,p)+an('y1',32,58,p)+an('x2',102,122,p)+an('y2',78,92,p)+'</line>'+wt(102,78,8,[102,122],[78,92],p)}
function tSquat(p){var s='M100 70L103 88L100 106',e='M86 86L118 82L100 106';return '<circle class="h" cx="100" cy="20" r="8">'+an('cx',100,108,p)+an('cy',20,38,p)+'</circle><line x1="100" y1="30" x2="100" y2="70">'+an('x1',100,104,p)+an('y1',30,48,p)+an('x2',100,86,p)+an('y2',70,86,p)+'</line><path d="'+s+'">'+an('d',s,e,p)+'</path>'+wt(100,30,7,[100,104],[30,48],p)}
function tLunge(p){var s='M100 70L108 88L112 106M100 70L92 88L88 106',e='M100 90L124 90L124 106M100 90L84 104L66 106';return '<line x1="10" y1="108" x2="190" y2="108" stroke-width="2"/><circle class="h" cx="100" cy="20" r="8">'+an('cy',20,40,p)+'</circle><line x1="100" y1="30" x2="100" y2="70">'+an('y1',30,50,p)+an('y2',70,90,p)+'</line><path d="'+s+'">'+an('d',s,e,p)+'</path>'}
function tSeatedRow(p){return '<circle class="h" cx="66" cy="32" r="8"/><line x1="66" y1="42" x2="66" y2="80"/><path d="M66 80L112 80L116 106"/><line x1="66" y1="52" x2="128" y2="54">'+an('x2',128,84,p)+'</line><line class="eq" x1="190" y1="54" x2="128" y2="54" stroke-width="2">'+an('x2',128,84,p)+'</line>'+wt(128,54,6,[128,84],0,p)}
function tPullStand(p){return BODY+'<line x1="100" y1="40" x2="150" y2="40">'+an('x2',150,114,p)+an('y2',40,30,p)+'</line><line class="eq" x1="190" y1="34" x2="150" y2="40" stroke-width="2">'+an('x2',150,114,p)+an('y2',40,30,p)+'</line>'+wt(150,40,6,[150,114],[40,30],p)}
function tCalf(p){return '<line x1="70" y1="108" x2="130" y2="108" stroke-width="2"/><g>'+BODY+mv(0,-9,p)+'</g>'}
function tLegExt(p){return '<circle class="h" cx="70" cy="24" r="8"/><line x1="70" y1="34" x2="70" y2="78"/><line x1="70" y1="78" x2="112" y2="78"/><line x1="112" y1="78" x2="114" y2="106">'+an('x2',114,150,p)+an('y2',106,76,p)+'</line>'+wt(114,104,6,[114,150],[104,74],p)}
function tLegCurl(p){return '<line class="eq" x1="20" y1="94" x2="130" y2="94" stroke-width="6"/><circle class="h" cx="22" cy="82" r="8"/><line x1="34" y1="84" x2="80" y2="84"/><line x1="80" y1="84" x2="118" y2="84"/><line x1="118" y1="84" x2="158" y2="84">'+an('x2',158,124,p)+an('y2',84,46,p)+'</line>'+wt(158,84,6,[158,124],[84,46],p)}
function tBridge(p){return '<line x1="10" y1="108" x2="190" y2="108" stroke-width="2"/><line class="eq" x1="28" y1="96" x2="62" y2="96" stroke-width="6"/><circle class="h" cx="32" cy="84" r="8"/><line x1="46" y1="84" x2="96" y2="102">'+an('x2',96,96,p)+an('y2',102,70,p)+'</line><line x1="96" y1="102" x2="132" y2="74">'+an('x1',96,96,p)+an('y1',102,70,p)+'</line><line x1="132" y1="74" x2="138" y2="106"/>'+wt(96,102,7,0,[102,70],p)}
function tLegPress(p){return '<line x1="10" y1="108" x2="190" y2="108" stroke-width="2"/><circle class="h" cx="28" cy="50" r="8"/><line x1="36" y1="58" x2="56" y2="92"/><path d="M56 92L92 62L110 30">'+an('d','M56 92L92 62L110 30','M56 92L100 72L142 64',p)+'</path>'+wt(110,30,8,[110,142],[30,64],p)}
function tCrunch(p){return '<line x1="10" y1="108" x2="190" y2="108" stroke-width="2"/><path d="M120 100L150 66L170 100"/><line x1="120" y1="100" x2="74" y2="98">'+an('x2',74,98,p)+an('y2',98,70,p)+'</line><circle class="h" cx="62" cy="98" r="8">'+an('cx',62,88,p)+an('cy',98,62,p)+'</circle>'}
function tLegRaise(p){return '<line x1="10" y1="108" x2="190" y2="108" stroke-width="2"/><circle class="h" cx="20" cy="98" r="8"/><line x1="32" y1="100" x2="100" y2="100"/><line x1="100" y1="100" x2="170" y2="100">'+an('x2',170,102,p)+an('y2',100,32,p)+'</line>'}
function tPlank(p){var q=[1.5,0,1.5,0];return '<line x1="10" y1="108" x2="190" y2="108" stroke-width="2"/><line x1="28" y1="102" x2="134" y2="72">'+an('y2',72,69,q)+'</line><line x1="134" y1="72" x2="134" y2="104"/><line x1="134" y1="104" x2="156" y2="104"/><circle class="h" cx="148" cy="62" r="8">'+an('cy',62,59,q)+'</circle>'}
var A1=[2,1,2,0],A2=[3,1,1,0],A3=[2,0,2,1],A4=[2,0,2,0];
EX.forEach(function(e){e.g='Chest'});
[
X('Chest','Dumbbell Bench Press',EX[0].svg,'3 x 8-12','3-1-1','75 sec',["Lie back with dumbbells over the chest, feet flat on the floor","Lower until elbows are just below the bench, wrists stacked over elbows","Press up and slightly in, stop before the elbows lock hard"],'Letting the dumbbells drift too far apart or too far forward.'),
X('Chest','Incline Barbell Press',EX[1].svg,'3 x 8-10','3-1-1','90 sec',["Bench at 30 degrees, shoulder blades pulled back","Lower the bar to the upper chest under control","Press up without shrugging the shoulders to the ears"],'Bench too steep so the shoulders take over.'),
X('Chest','Decline Bench Press',EX[0].svg,'3 x 8-10','3-1-1','90 sec',["Secure your legs, shoulder blades back and down","Lower the bar to the lower chest","Press up in a smooth line, do not bounce off the chest"],'Using a spotter-free heavy load you cannot control.'),
X('Chest','Pec Deck Fly',EX[2].svg,'3 x 12-15','2-1-2','60 sec',["Seat height so the handles are at chest level, back flat on pad","Bring the arms together with a soft elbow bend","Pause for 1 second, return slowly until you feel a stretch"],'Letting the weight stack slam and the shoulders roll forward.'),
X('Chest','Incline Push-up',EX[4].svg,'3 x 10-15','2-0-1','45 sec',["Hands on a bench or step, body in a straight line","Lower the chest to the edge of the bench","Press away, keep abs and glutes tight"],'Hips sagging or head dropping first.'),
X('Back','Lat Pulldown',tPulldown(A1),'3 x 10-12','2-1-2','75 sec',["Sit tall, grip a little wider than shoulders, chest up","Pull the bar to the upper chest, drive elbows down and back","Let the bar rise slowly until the arms are straight"],'Leaning far back and swinging the weight down.'),
X('Back','Pull-up',tPullup(A2),'3 x 6-10','3-1-1','90 sec',["Hang with arms straight, shoulders pulled down away from ears","Pull the chest toward the bar, elbows going down","Lower slowly all the way to a full hang"],'Kicking the legs or using half reps.'),
X('Back','Seated Cable Row',tSeatedRow(A1),'3 x 10-12','2-1-2','75 sec',["Sit tall with a slight knee bend, chest up","Pull the handle to the stomach, squeeze the shoulder blades together","Return slowly until the arms are straight, keep the back flat"],'Rocking the body back and forth to move the weight.'),
X('Back','Barbell Bent-over Row',tRow(A1),'4 x 8-10','2-1-2','90 sec',["Hinge at the hips, back flat, knees slightly bent","Pull the bar to the lower ribs, elbows close to the body","Lower with control, do not stand up while pulling"],'Rounding the lower back or jerking the weight.'),
X('Back','One-arm Dumbbell Row',tRow(A1),'3 x 10-12 each side','2-1-2','60 sec',["One hand and knee on a bench, back flat and level","Pull the dumbbell toward the hip, elbow close to the body","Lower fully until you feel a stretch in the back"],'Twisting the body to lift the weight.'),
X('Back','Deadlift',tHinge(A2),'3 x 5-6','3-1-1','2 min',["Bar over mid-foot, back flat, chest up, shoulders over the bar","Push the floor away and keep the bar close to the legs","Stand tall at the top, then lower by pushing the hips back"],'Rounding the back or pulling with the arms.'),
X('Shoulders','Overhead Press',tPress(A1),'4 x 6-8','2-1-2','90 sec',["Bar at the collarbone, elbows slightly in front, abs tight","Press straight up, move the head through at the top","Lower the bar back to the collarbone under control"],'Leaning back so the lower back arches.'),
X('Shoulders','Dumbbell Shoulder Press',tPress(A1),'3 x 8-12','2-1-2','75 sec',["Dumbbells at shoulder height, palms forward, core tight","Press up until the arms are almost straight","Lower slowly back to shoulder height"],'Arching the back or banging the dumbbells together.'),
X('Shoulders','Arnold Press',tPress(A1),'3 x 10-12','2-1-2','75 sec',["Start with palms facing you at chest height","Rotate the palms forward as you press overhead","Reverse the turn as you lower back down"],'Going too heavy and losing the smooth rotation.'),
X('Shoulders','Lateral Raise',tLat(A1),'3 x 12-15','2-1-2','60 sec',["Slight bend in the elbows, dumbbells beside the thighs","Lift out to the sides up to shoulder height, lead with the elbows","Lower slowly, do not swing the body"],'Using momentum and lifting above shoulder height.'),
X('Shoulders','Front Raise',tFront(A1),'3 x 12','2-1-2','60 sec',["Stand tall, dumbbells in front of the thighs","Raise one or both arms forward to shoulder height","Lower slowly without leaning back"],'Swinging the body to get the weight up.'),
X('Shoulders','Face Pull',tPullStand(A3),'3 x 12-15','2-1-2','60 sec',["Rope at face height, step back, ribs down","Pull toward the face, elbows high and apart","Squeeze the rear shoulders for 1 second, return slowly"],'Pulling to the chest and leaning back.'),
X('Shoulders','Dumbbell Shrug',tShrug(A3),'3 x 12-15','2-1-2','60 sec',["Stand tall, dumbbells at your sides, arms straight","Lift the shoulders straight up toward the ears","Hold 1 second, lower slowly, do not roll the shoulders"],'Rolling the shoulders in circles.'),
X('Arms','Barbell Curl',tCurl(A1),'3 x 8-10','2-1-2','60 sec',["Elbows pinned to the sides, stand tall","Curl the bar up without swinging the body","Lower slowly until the arms are almost straight"],'Swinging the hips to lift the bar.'),
X('Arms','Dumbbell Curl',tCurl(A1),'3 x 10-12','2-1-2','60 sec',["Palms forward, elbows close to the body","Curl up and turn the little finger slightly out at the top","Lower under control, full range"],'Moving the elbows forward and using momentum.'),
X('Arms','Hammer Curl',tCurl(A1),'3 x 10-12','2-1-2','60 sec',["Palms facing each other the whole time","Curl up with the elbows fixed beside the body","Lower slowly, do not swing"],'Letting the shoulders roll forward.'),
X('Arms','Preacher Curl',tCurl(A2),'3 x 10-12','3-1-1','60 sec',["Upper arms flat on the pad, chest against the pad","Curl up smoothly, squeeze at the top","Lower slowly until the arm is nearly straight"],'Dropping the weight fast at the bottom.'),
X('Arms','Triceps Pushdown',tCurl(A1,true,true),'3 x 10-15','2-1-2','60 sec',["Elbows tucked to the sides, slight lean forward","Push the handle down until the arms are straight","Come back up slowly until the forearms are level"],'Letting the elbows flare out or lifting them.'),
X('Arms','Overhead Triceps Extension',tOver(A1),'3 x 10-12','3-1-1','60 sec',["Hold one dumbbell with both hands overhead, elbows pointing forward","Lower behind the head, keep the elbows close","Press up until the arms are straight"],'Elbows flaring out and the back arching.'),
X('Arms','Close-Grip Bench Press',EX[0].svg,'3 x 8-10','3-1-1','90 sec',["Hands about shoulder width, elbows tucked in","Lower the bar to the lower chest","Press up, focus on the triceps"],'Going too narrow and hurting the wrists.'),
X('Legs','Barbell Back Squat',tSquat(A2),'4 x 6-8','3-1-1','2 min',["Bar on the upper back, feet shoulder width, toes slightly out","Sit down and back, knees follow the toes, chest up","Drive up through the whole foot"],'Knees caving in or heels lifting.'),
X('Legs','Goblet Squat',tSquat(A2),'3 x 10-12','3-1-1','75 sec',["Hold one dumbbell at the chest, elbows pointing down","Squat deep, keep the chest tall","Stand up by pushing the floor away"],'Leaning forward and letting the weight pull you down.'),
X('Legs','Leg Press',tLegPress(A2),'4 x 10-12','3-1-1','90 sec',["Feet shoulder width on the plate, back and hips flat on the seat","Lower until the knees are about 90 degrees","Press up without locking the knees"],'Hips lifting off the seat or locking out the knees.'),
X('Legs','Walking Lunge',tLunge(A1),'3 x 10 each leg','2-1-2','75 sec',["Long step forward, torso upright","Lower until both knees are about 90 degrees","Push through the front heel to step into the next lunge"],'Front knee pushing far past the toes or short steps.'),
X('Legs','Bulgarian Split Squat',tLunge(A2),'3 x 8-10 each leg','3-1-1','75 sec',["Back foot on a bench, front foot far enough forward","Lower straight down, torso slightly forward","Push through the front heel to stand"],'Front foot too close to the bench.'),
X('Legs','Romanian Deadlift',tHinge(A2),'3 x 8-10','3-1-1','90 sec',["Soft knees, bar close to the legs, back flat","Push the hips back until you feel a hamstring stretch","Squeeze the glutes to stand up"],'Rounding the back or bending the knees too much.'),
X('Legs','Leg Extension',tLegExt(A2),'3 x 12-15','3-1-1','60 sec',["Knees in line with the machine pivot, back against the pad","Extend until the legs are straight, squeeze the thighs","Lower slowly, do not drop the weight"],'Swinging the legs with momentum.'),
X('Legs','Lying Leg Curl',tLegCurl(A1),'3 x 10-12','2-1-2','60 sec',["Lie flat, hips pressed down, pad above the heels","Curl the heels toward the glutes","Lower slowly until the legs are almost straight"],'Hips lifting off the pad.'),
X('Legs','Hip Thrust',tBridge(A3),'3 x 8-12','2-1-2','90 sec',["Upper back on a bench, feet flat, chin tucked","Drive the hips up until the body is a straight line","Squeeze the glutes for 1 second, lower slowly"],'Arching the lower back at the top.'),
X('Legs','Glute Bridge',tBridge(A3),'3 x 12-15','2-1-2','60 sec',["Lie on your back, knees bent, feet flat","Push the hips up and squeeze the glutes","Lower slowly without resting on the floor"],'Pushing up with the lower back instead of the glutes.'),
X('Legs','Standing Calf Raise',tCalf(A3),'4 x 12-15','2-1-2','45 sec',["Balls of the feet on a step, heels hanging","Rise as high as possible on the toes","Pause 1 second, lower until you feel a deep stretch"],'Bouncing and using short reps.'),
X('Abs','Crunch',tCrunch(A1),'3 x 15-20','2-1-2','45 sec',["Knees bent, hands beside the head, do not pull the neck","Curl the ribs toward the hips","Lower slowly, keep the lower back on the floor"],'Pulling on the neck with the hands.'),
X('Abs','Bicycle Crunch',tCrunch(A4),'3 x 20 total','2-0-2','45 sec',["Lower back flat, hands beside the head","Bring the opposite elbow toward the opposite knee","Switch sides slowly, do not rush"],'Moving fast and pulling the neck.'),
X('Abs','Lying Leg Raise',tLegRaise(A1),'3 x 10-15','2-0-2','45 sec',["Lie flat, press the lower back into the floor","Lift the legs up until vertical","Lower slowly, stop just above the floor"],'Lower back arching as the legs go down.'),
X('Abs','Reverse Crunch',tLegRaise(A1),'3 x 12-15','2-1-2','45 sec',["Knees bent over the hips, lower back flat","Lift the hips off the floor using the abs","Lower slowly, do not swing the legs"],'Using momentum to swing the legs.'),
X('Abs','Plank',tPlank(A1),'3 x 30-45 sec hold','Hold','45 sec',["Elbows under the shoulders, body in one straight line","Squeeze the abs and glutes, breathe normally","Look at the floor, keep the neck relaxed"],'Hips sagging or hips too high.'),
X('Abs','Side Plank',tPlank(A1),'3 x 20-30 sec each side','Hold','45 sec',["Elbow under the shoulder, feet stacked","Lift the hips so the body is straight","Keep the hips high and do not roll forward"],'Hips dropping toward the floor.')
].forEach(function(e){EX.push(e)});

// ================= Photo exercises from Free Exercise DB (public domain, Unlicense) =================
var DN=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
var DBURL='https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/';
var PHCSS='<style>.ph{position:relative;max-width:320px;margin:0 auto;pointer-events:none;-webkit-user-select:none;user-select:none}.ph img{width:100%;display:block;border-radius:8px;-webkit-touch-callout:none}.ph img+img{position:absolute;top:0;left:0;animation:phf 2s step-end infinite}@keyframes phf{0%{opacity:0}50%{opacity:1}}</style>';
function renderGuide(id){var el=document.getElementById(id);if(!el)return;
  el.innerHTML='<style>.fig{width:100%;max-width:320px;display:block;margin:0 auto;color:var(--ink)}.fig line,.fig path,.fig rect{stroke:currentColor;stroke-width:5;stroke-linecap:round;stroke-linejoin:round;fill:none}.fig .h{fill:currentColor;stroke:none}.fig .eq{stroke:var(--a);fill:var(--a)}.fig .o{fill:none}.chips span{display:inline-block;border:1px solid var(--l);border-radius:999px;padding:2px 12px;margin:2px 4px 2px 0;font-size:14px}.cue{margin:8px 0 8px 20px;padding:0}.bad{color:var(--m);font-size:15px}</style><p class="m">Tempo = seconds lowering - pause at bottom - lifting.</p>'+
  EX.map(function(e,i){return '<div class="c" style="white-space:normal"><b>'+(i+1)+'. '+e.n+'</b><svg class="fig" viewBox="0 0 200 118" role="img" aria-label="'+e.n+' animation">'+e.svg+'</svg><div class="chips"><span>Sets x reps: '+e.sr+'</span><span>Tempo: '+e.tempo+'</span><span>Rest: '+e.rest+'</span></div><ul class="cue">'+e.cues.map(function(c){return '<li>'+c+'</li>'}).join('')+'</ul><div class="bad">Avoid: '+e.bad+'</div></div>'}).join('');
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)el.querySelectorAll('svg').forEach(function(s){s.pauseAnimations()})}

// ---- Languages (English / Malayalam / Arabic) for the plan screen
var I18N={
en:{main:'Main muscle',also:'Also works',sr:'Sets x reps',tempo:'Tempo',rest:'Rest',avoid:'Avoid',restDay:'Rest day',restMsg:'Rest day. Relax and recover.',today:'Today',legend:'Tempo = seconds lowering - pause at bottom - lifting.',nop:'Your trainer has not added a plan yet.',
 days:['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],sec:{},sc:'sec',mn:'min'},
ml:{main:'പ്രധാന പേശി',also:'ഒപ്പം പ്രവർത്തിക്കുന്നവ',sr:'സെറ്റ് x റെപ്സ്',tempo:'ടെംപോ',rest:'വിശ്രമം',avoid:'ഒഴിവാക്കുക',restDay:'വിശ്രമ ദിവസം',restMsg:'വിശ്രമ ദിവസം. ശരീരം വിശ്രമിച്ച് നന്നായി വീണ്ടെടുക്കട്ടെ.',today:'ഇന്ന്',legend:'ടെംപോ = താഴ്ത്താനുള്ള സെക്കൻഡ് - താഴെ നിർത്തുന്ന സെക്കൻഡ് - ഉയർത്താനുള്ള സെക്കൻഡ്.',nop:'ട്രെയിനർ ഇതുവരെ പ്ലാൻ ചേർത്തിട്ടില്ല.',
 days:['ഞായർ','തിങ്കൾ','ചൊവ്വ','ബുധൻ','വ്യാഴം','വെള്ളി','ശനി'],sec:{Chest:'നെഞ്ച്',Back:'പുറം',Shoulders:'തോൾ',Arms:'കൈകൾ',Legs:'കാലുകൾ',Abs:'വയർ',Biceps:'ബൈസെപ്സ്',Triceps:'ട്രൈസെപ്സ്',Core:'കോർ',Cardio:'കാർഡിയോ','Shoulders - Front & Side':'തോൾ - മുൻവശവും വശവും','Shoulders - Front':'തോൾ - മുൻവശം','Shoulders - Side':'തോൾ - വശം','Shoulders - Rear':'തോൾ - പിൻവശം',Traps:'ട്രാപ്സ്',Quadriceps:'തുടയുടെ മുൻഭാഗം',Hamstrings:'തുടയുടെ പിൻഭാഗം',Glutes:'ഗ്ലൂട്ട്സ്',Calves:'കാഫ്',Forearms:'മുൻകൈ',Other:'മറ്റുള്ളവ'},sc:'സെക്കൻഡ്',mn:'മിനിറ്റ്'},
ar:{main:'العضلة الرئيسية',also:'عضلات مساندة',sr:'المجموعات x التكرارات',tempo:'الإيقاع',rest:'الراحة',avoid:'تجنّب',restDay:'يوم راحة',restMsg:'يوم راحة. استرخِ واستعد نشاطك.',today:'اليوم',legend:'الإيقاع = ثواني النزول - التوقف في الأسفل - الرفع.',nop:'لم يضف المدرب خطة بعد.',
 days:['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'],sec:{Chest:'الصدر',Back:'الظهر',Shoulders:'الأكتاف',Arms:'الذراعان',Legs:'الساقان',Abs:'البطن',Biceps:'البايسبس',Triceps:'الترايسبس',Core:'الجذع',Cardio:'الكارديو','Shoulders - Front & Side':'الأكتاف - أمامي وجانبي','Shoulders - Front':'الأكتاف - أمامي','Shoulders - Side':'الأكتاف - جانبي','Shoulders - Rear':'الأكتاف - خلفي',Traps:'الترابيس',Quadriceps:'الفخذ الأمامي',Hamstrings:'الفخذ الخلفي',Glutes:'الأرداف',Calves:'السمانة',Forearms:'الساعدان',Other:'أخرى'},sc:'ثانية',mn:'دقيقة'}};
var LANG='en';
function setLang(l){LANG=I18N[l]?l:'en'}
function tr(k){return I18N[LANG][k]}
function lu(x){return String(x).replace(/\bsec(onds?)?\b/gi,tr('sc')).replace(/\bmins?(utes?)?\b/gi,tr('mn'))}
function rpE(x){return String(x==null?'':x).replace(/[&<>"]/g,'')}
function nh(x){return String(x).replace(/-/g,'\u2011')}
function rpStats(sr,tp,rs){return '<div class="st"><div><small>'+tr('sr')+'</small><b>'+nh(lu(rpE(sr)))+'</b></div><div><small>'+tr('tempo')+'</small><b>'+nh(rpE(tp))+'</b></div><div><small>'+tr('rest')+'</small><b>'+lu(rpE(rs))+'</b></div></div>'}
function rpCard(i,n,name,media,t,cuesHtml,bad,tag){return '<div class="c ex" style="white-space:normal;--i:'+Math.min(n,8)+'"><div class="eh"><span class="nb">'+(i+1)+'</span><b>'+name+'</b>'+(tag?'<span class="tg">'+rpE(tag)+'</span>':'')+'</div>'+media+rpStats(t.sr,t.tempo,t.rest)+cuesHtml+(bad?'<div class="bad"><b>'+tr('avoid')+':</b> '+bad+'</div>':'')+(window.WLOG&&LOGK?'<div class="wl" data-key="'+rpE(LOGK)+'" data-nm="'+rpE(String(name).replace(/<[^>]*>/g,''))+'" data-n="'+LOGN+'"></div>':'')+'</div>'}
var LOGK='',LOGN=3;

var RPCSS='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="rfg" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="200" y2="118"><stop offset="0" style="stop-color:var(--g1)"/><stop offset="1" style="stop-color:var(--g2)"/></linearGradient></defs></svg><style>'+
':root{--g1:#B3263F;--g2:#6E1020}@media(prefers-color-scheme:dark){:root{--g1:#F6DC96;--g2:#C2953A}}'+
'.fig{width:100%;max-width:320px;display:block;margin:0 auto;color:var(--ink);filter:drop-shadow(0 8px 10px rgba(0,0,0,.35))}.fig line,.fig path,.fig rect{stroke:currentColor;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;fill:none}.fig .h{fill:currentColor;stroke:none}.fig .eq{stroke:url(#rfg);fill:url(#rfg)}.fig .o{fill:none}'+
'.cue{list-style:none;counter-reset:q;padding:0;margin:10px 0 4px}.cue li{counter-increment:q;position:relative;padding-inline-start:38px;margin:12px 0;line-height:1.55}.cue li:before{content:counter(q);position:absolute;inset-inline-start:0;top:1px;width:26px;height:26px;border-radius:50%;border:1.5px solid var(--a);color:var(--a);font:400 16px/23px "Bebas Neue",sans-serif;text-align:center}'+
'.bad{margin-top:14px;padding:10px 14px;border-radius:12px;background:rgba(210,70,60,.1);border:1px solid rgba(210,70,60,.35);font-size:15px;line-height:1.5}.bad b{display:block;color:#E0574F;text-transform:uppercase;letter-spacing:.1em;font-size:12px}'+
'details.dy{margin:12px 0}details.dy>summary{border-inline-start:7px solid var(--dc,var(--l))!important}.dy>summary .dsub{color:var(--dc,inherit)}details.dy>summary{list-style:none;cursor:pointer;background:linear-gradient(180deg,var(--s),var(--bg));border:1px solid var(--l);border-radius:16px;padding:16px 18px;font-weight:700;font-size:19px;display:flex;justify-content:space-between;align-items:center;gap:10px;transition:border-color .25s,box-shadow .25s}details.dy>summary::-webkit-details-marker{display:none}details.dy>summary:after{content:"+";color:var(--a);font-size:28px;line-height:1;transition:transform .3s}details.dy[open]>summary:after{transform:rotate(135deg)}details.dy[open]>summary{border-color:var(--a);box-shadow:0 8px 28px var(--glow)}'+
'.td{font-style:normal;font-size:11px;letter-spacing:.1em;text-transform:uppercase;background:var(--a);color:var(--on);border-radius:999px;padding:2px 10px;margin-inline-start:8px;vertical-align:middle}.dsub{font-weight:400;font-size:15px;color:var(--m)}'+
'.sh{display:flex;align-items:center;gap:12px;margin:30px 0 6px;color:var(--a);font:400 24px/1 "Bebas Neue",sans-serif;letter-spacing:.14em;text-transform:uppercase}.sh:after{content:"";flex:1;height:1px;background:linear-gradient(90deg,var(--a),transparent)}html[lang=ar] .sh,html[lang=ml] .sh{font-family:inherit;font-weight:700;font-size:18px;line-height:1.2;letter-spacing:0}'+
'.ex{position:relative;overflow:hidden;border-radius:22px;padding:20px;background:linear-gradient(180deg,var(--s),var(--bg));box-shadow:0 14px 34px rgba(0,0,0,.22)}.ex:before{content:"";position:absolute;inset:0 0 auto 0;height:3px;background:linear-gradient(90deg,var(--a),transparent)}'+
'.eh{display:flex;align-items:center;gap:12px;margin-bottom:14px}.eh b{flex:1;font:400 27px/1.05 "Bebas Neue",sans-serif;letter-spacing:.05em;text-transform:uppercase}html[lang=ar] .eh b,html[lang=ml] .eh b{font-family:inherit;font-weight:700;font-size:19px;line-height:1.3;letter-spacing:0;text-transform:none}'+
'.nb{flex:none;width:38px;height:38px;border-radius:50%;background:linear-gradient(135deg,var(--g1),var(--g2));color:var(--on);display:grid;place-items:center;font:400 22px/1 "Bebas Neue",sans-serif;box-shadow:0 0 0 4px var(--glow)}html:not([lang=en]) .nb{color:#fff}'+
'.tg{font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--a);border:1px solid var(--a);border-radius:999px;padding:2px 10px;white-space:nowrap}'+
'.figw{position:relative;border:1px solid var(--l);border-radius:18px;padding:14px;max-width:360px;margin:0 auto;overflow:hidden;background:linear-gradient(transparent 92%,rgba(128,128,128,.25) 92%),repeating-linear-gradient(90deg,transparent 0 23px,rgba(128,128,128,.07) 23px 24px),var(--bg)}.figw:before{content:"";position:absolute;inset:0;background:radial-gradient(circle at 50% 42%,var(--glow),transparent 68%);animation:br 3.2s ease-in-out infinite}.figw>svg,.figw>.ph{position:relative;z-index:1}'+
'@keyframes br{0%,100%{opacity:.55}50%{opacity:1}}'+
'.st{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:18px 0 6px}.st div{position:relative;background:var(--bg);border:1px solid var(--l);border-radius:14px;padding:12px 6px 10px;text-align:center}.st div:before{content:"";position:absolute;top:0;left:30%;right:30%;height:2px;background:var(--a);border-radius:2px}.st small{display:block;color:var(--m);font-size:11px;letter-spacing:.08em;text-transform:uppercase;line-height:1.3}html[lang=ar] .st small,html[lang=ml] .st small{letter-spacing:0;text-transform:none;font-size:12px}.st b{display:block;overflow-wrap:anywhere;font:400 28px/1.1 "Bebas Neue",sans-serif;letter-spacing:.03em;margin-top:4px}html[lang=ar] .st b,html[lang=ml] .st b{font-family:inherit;font-weight:700;font-size:17px;line-height:1.4}'+
'.dy.go .dyb{animation:dyin .4s cubic-bezier(.2,.7,.2,1) both}.dy.go .ex{animation:cin .55s cubic-bezier(.2,.7,.2,1) both;animation-delay:calc(var(--i)*80ms)}'+
'@keyframes dyin{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:none}}@keyframes cin{from{opacity:0;transform:translateY(22px) scale(.97)}to{opacity:1;transform:none}}'+
'@media(prefers-reduced-motion:reduce){.dy.go .dyb,.dy.go .ex,.figw:before{animation:none}}</style>';

var PROCSS='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="rfm" gradientUnits="userSpaceOnUse" x1="0" y1="66" x2="0" y2="108"><stop offset="0" style="stop-color:var(--g1)"/><stop offset="1" style="stop-color:var(--g2)"/></linearGradient><linearGradient id="rfb" gradientUnits="userSpaceOnUse" x1="52" y1="0" x2="148" y2="0"><stop offset="0" style="stop-color:var(--b1)"/><stop offset=".5" style="stop-color:var(--b3)"/><stop offset="1" style="stop-color:var(--b1)"/></linearGradient><marker id="rfar" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#E5383B"/></marker><filter id="rfglow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs></svg><style>:root{--b1:#8C807D;--b2:#A99D9A;--b3:#C2B7B4}@media(prefers-color-scheme:dark){:root{--b1:#2A2224;--b2:#46393C;--b3:#5E4F52}}'+
'.fig .pb{fill:url(#rfb);stroke:rgba(255,255,255,.1);stroke-width:1}.fig .sk{fill:var(--b2);stroke:none}.fig .lb{stroke:var(--b2);fill:none}.fig .hr{fill:#2E1F21;stroke:var(--b3);stroke-width:1px}.fig .mu path{fill:url(#rfm);stroke:none;filter:url(#rfglow)}.fig .mu2{fill:var(--g1);opacity:.55;stroke:none}.fig .ln{stroke:rgba(0,0,0,.28);stroke-width:1.5px;fill:none}.fig .ab{fill:var(--b1);stroke:none;opacity:.8}.fig .tp{fill:var(--g2);stroke:none;opacity:.95}.fig .tpl{stroke:var(--g2);stroke-width:4px;fill:none}.fig .fl{stroke:var(--l);stroke-width:2px}.fig .bn{fill:var(--l);stroke:none}.fig .eq{stroke-linecap:round}.fig .ln2{stroke:rgba(0,0,0,.3);stroke-width:1px;fill:none}.fig .bi{stroke:var(--b3);opacity:.5;stroke-linecap:round;fill:none}.fig .mt{stroke:var(--g1);opacity:.55;stroke-linecap:round;fill:none}.fig .ar{stroke:#E5383B;stroke-width:3px;fill:none;stroke-dasharray:7 5;stroke-linecap:round;marker-end:url(#rfar)}.lgd{display:flex;flex-wrap:wrap;gap:6px 16px;justify-content:center;margin:12px 0 0;font-size:13px;color:var(--m)}.lgd i{display:inline-block;width:10px;height:10px;border-radius:50%;margin-inline-end:6px}.lgd .m1{background:linear-gradient(135deg,var(--g1),var(--g2))}.lgd .m2{background:var(--g1);opacity:.5}</style>';

// ---- Per-client plan renderer. plan=[{day,rest,title,items:[{k|db,sr,tempo,rest,sec}]}], k = index in EX
var DCOL=['#E0B050','#EF7C7C','#6CC070','#5DADE8','#B085E6','#40C4B2','#F29049'];
function renderPlan(id,plan){var el=document.getElementById(id);if(!el)return;
  var h=plan.length?'<p class="m">'+tr('legend')+'</p>':'<p class="m">'+tr('nop')+'</p>';
  plan.forEach(function(d,pi){var di=DN.indexOf(d.day),tdy=(d.day==DN[new Date().getDay()]);
    var sn=function(x){return I18N[LANG].sec[x]||x};var sl=[];(d.items||[]).forEach(function(t){if(t.sec&&sl.indexOf(t.sec)<0)sl.push(t.sec)});
    var lb=d.rest?tr('restDay'):(d.title||sl.map(sn).join(' + '));
    h+='<details class="dy" style="--dc:'+DCOL[pi%DCOL.length]+'"'+(tdy?' open':'')+'><summary><span>'+rpE(di>=0?tr('days')[di]:d.day)+(tdy?'<em class="td">'+tr('today')+'</em>':'')+(lb?'<br><span class="dsub">'+rpE(lb)+'</span>':'')+'</span></summary><div class="dyb">';
    if(d.rest){h+='<div class="c" style="white-space:normal">'+tr('restMsg')+'</div></div></details>';return}
    var cs=null,cn=0,n=0;
    (d.items||[]).forEach(function(t){var sc=t.sec||'';if(sc!==cs){cs=sc;cn=0;if(sc)h+='<div class="sh">'+rpE(sn(sc))+'</div>'}var i=cn++,k=n++;
      LOGK=(di>=0?di:'x')+'_'+(t.db?'d'+String(t.db).replace(/[^\w-]/g,''):t.k);var sm=String(t.sr||'').match(/\d+/);LOGN=Math.max(1,Math.min(8,sm?+sm[0]:3));
      if(t.db){var ok=function(p){return /^[\w\-.\/() %]+$/.test(String(p||''))};
        var im=(t.im||[]).filter(ok).map(function(p){return '<img draggable="false" alt="'+rpE(t.nm)+'" src="'+DBURL+'exercises/'+encodeURI(p)+'">'}).join('');
        h+=rpCard(i,k,rpE(t.nm),'<div class="figw">'+PHCSS+'<div class="ph">'+im+'</div></div>',t,(t.ins&&t.ins.length?'<ol class="cue">'+t.ins.map(function(x){return '<li>'+rpE(x)+'</li>'}).join('')+'</ol>':''),'',sn(t.sec||''));return}
      var e=EX[t.k];if(!e)return;
      var cu=(LANG=='ml'&&e.ml)?e.ml:e.cues,bd=(LANG=='ml'&&e.mlbad)?e.mlbad:e.bad,cl='<ol class="cue">'+cu.map(function(c){return '<li>'+c+'</li>'}).join('')+'</ol>';
      if(e.img){h+=rpCard(i,k,e.n,'<div class="figw" style="max-width:100%;padding:0"><img src="'+e.img+'" alt="'+e.n+'" style="display:block;width:100%;position:relative;z-index:1"></div>',t,cl,bd,sn(t.sec||''));return}
      var pro=proSvg(t.k,GENDER,t.tempo||e.tempo);
      h+=rpCard(i,k,e.n,'<div class="figw"'+(CF3[t.k]?' data-k="'+t.k+'" data-tp="'+rpE(t.tempo||e.tempo)+'"':'')+'>'+'<svg class="fig" viewBox="0 0 200 '+(pro?180:118)+'" role="img" aria-label="'+e.n+' animation">'+(pro||e.svg)+'</svg></div>'+(CF3[t.k]?legend3(t.k):(pro?proLegend(t.k):'')),t,cl,bd,sn(t.sec||''))});
    h+='</div></details>'});
  el.innerHTML=RPCSS+PROCSS+h;
  auto3(el);
  el.querySelectorAll('details.dy').forEach(function(d){if(d.open)d.classList.add('go');d.addEventListener('toggle',function(){d.classList.toggle('go',d.open)})});
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)el.querySelectorAll('svg').forEach(function(s){s.pauseAnimations()})}

// ================= Muscle-body figures (male / female), front view. Chest exercises first =================
var GENDER='male';function setGender(g){GENDER=(g=='female')?'female':'male'}
var BGEO={male:{sw:40,cw:37,ww:27,hr:14,uw:18,fw:15,sj:34,hw:7,nk:7},female:{sw:33,cw:30,ww:21,hr:13,uw:14,fw:12,sj:28,hw:6,nk:6}};
var PRO={0:{t:'press',eq:'bar'},1:{t:'press',eq:'db',inc:1},2:{t:'fly',eq:'db'},3:{t:'cross',h:1},4:{t:'push'},5:{t:'press',eq:'db'},6:{t:'press',eq:'bar',inc:1},7:{t:'press',eq:'bar'},8:{t:'fly',eq:'pad'},9:{t:'push',inc:1}};
function pv(v){return Array.isArray(v)?v[0]:v}
function pa(at,v,p){return Array.isArray(v)?an(at,v[0],v[1],p):''}
function xs(s,v){return Array.isArray(v)?[100+s*v[0],100+s*v[1]]:100+s*v}
function ad(v,d){return Array.isArray(v)?[v[0]+d,v[1]+d]:v+d}
function lpv(a,b,t){var va=Array.isArray(a)?a:[a,a],vb=Array.isArray(b)?b:[b,b],r=[va[0]+(vb[0]-va[0])*t,va[1]+(vb[1]-va[1])*t];return(Array.isArray(a)||Array.isArray(b))?r:r[0]}
function pln(a,b,c,d,w,cls,p){return '<line class="'+cls+'" style="stroke-width:'+w+'px" x1="'+pv(a)+'" y1="'+pv(b)+'" x2="'+pv(c)+'" y2="'+pv(d)+'">'+pa('x1',a,p)+pa('y1',b,p)+pa('x2',c,p)+pa('y2',d,p)+'</line>'}
function pcr(x,y,r,cls,p){return '<circle class="'+cls+'" r="'+r+'" cx="'+pv(x)+'" cy="'+pv(y)+'">'+pa('cx',x,p)+pa('cy',y,p)+'</circle>'}
function pTr(a,b,p){var t=p[0]+p[1]+p[2]+(p[3]||0),k=[0,p[0]/t,(p[0]+p[1])/t,(p[0]+p[1]+p[2])/t],v=['0 '+a,'0 '+b,'0 '+b,'0 '+a];if(p[3]){k.push(1);v.push('0 '+a)}else k[3]=1;
  return '<animateTransform attributeName="transform" type="translate" values="'+v.join(';')+'" keyTimes="'+k.map(function(x){return +x.toFixed(3)}).join(';')+'" dur="'+t+'s" repeatCount="indefinite"/>'}
function pBody(g,oy,p){var P=BGEO[g],L=function(d){return 100-d},R=function(d){return 100+d},sw=P.sw,cw=P.cw,ww=P.ww,hr=P.hr,f=g=='female',h='';
  h+='<path class="pb" d="M'+L(sw)+' 82 Q'+L(sw*.55)+' 68 100 70 Q'+R(sw*.55)+' 68 '+R(sw)+' 82 L'+R(cw)+' 112 L'+R(ww)+' 160 L'+R(ww)+' 250 L'+L(ww)+' 250 L'+L(ww)+' 160 L'+L(cw)+' 112Z"/>';
  h+='<rect class="sk" x="'+L(P.nk)+'" y="56" width="'+P.nk*2+'" height="20" rx="5"/><circle class="sk" cx="100" cy="44" r="'+hr+'"/>';
  h+='<path class="hr" d="M'+L(hr)+' 43 A'+hr+' '+hr+' 0 0 1 '+R(hr)+' 43 Q100 '+(43-hr*.5)+' '+L(hr)+' 43Z"/>';
  if(f)h+='<ellipse class="hr" cx="'+R(hr+3)+'" cy="53" rx="4.5" ry="11" transform="rotate(-18 '+R(hr+3)+' 53)"/>';
  var pec='M97 76 C'+L(sw*.5)+' 66 '+L(sw-5)+' 72 '+L(sw-3)+' 86 C'+L(cw+1)+' 99 '+L(cw*.5)+' 108 97 99 C95 91 96 83 97 76Z';
  h+='<g class="mu"><path d="'+pec+'"/><path transform="translate(200 0) scale(-1 1)" d="'+pec+'"/><animate attributeName="opacity" values=".78;1;.78" dur="2s" repeatCount="indefinite"/></g>';
  for(var j=0;j<4;j++){var fp='M97 '+(78+j*6)+' Q'+L(sw*.45)+' '+(76+j*4)+' '+L(sw-5)+' '+(84+j*1.2);h+='<path class="ln2" d="'+fp+'"/><path class="ln2" transform="translate(200 0) scale(-1 1)" d="'+fp+'"/>'}
  var cl='M95 71 Q'+L(sw*.55)+' 72 '+L(sw-3)+' 80';h+='<path class="ln" d="'+cl+'"/><path class="ln" transform="translate(200 0) scale(-1 1)" d="'+cl+'"/>';
  for(var q=0;q<3;q++){var sr='M'+L(cw-1)+' '+(104+q*7)+' l 8 3';h+='<path class="ln2" d="'+sr+'"/><path class="ln2" transform="translate(200 0) scale(-1 1)" d="'+sr+'"/>'}
  h+='<path class="ln" d="M100 76 L100 100"/><path class="mu2" d="M93 68 Q'+L(sw*.55)+' 70 '+L(sw-3)+' 84 L'+L(sw*.45)+' 84Z"/><path class="mu2" transform="translate(200 0) scale(-1 1)" d="M93 68 Q'+L(sw*.55)+' 70 '+L(sw-3)+' 84 L'+L(sw*.45)+' 84Z"/>';
  if(f){h+='<path class="tp" d="M'+L(cw-3)+' 98 Q100 110 '+R(cw-3)+' 98 L'+R(cw-5)+' 115 Q100 123 '+L(cw-5)+' 115Z"/><path class="tpl" d="M'+L(cw-8)+' 100 L'+L(13)+' 74 M'+R(cw-8)+' 100 L'+R(13)+' 74"/><path class="ln" d="M100 124 L100 170"/><path class="ln" d="M93 138 L107 138 M94 152 L106 152"/>'}
  else{h+='<path class="ln2" d="M100 110 L100 160"/>';for(var i=0;i<3;i++){var y=112+i*15;h+='<rect class="ab" x="90" y="'+y+'" width="9" height="12" rx="4"/><rect class="ab" x="101" y="'+y+'" width="9" height="12" rx="4"/>'}}
  var tr=Array.isArray(oy)?pTr(oy[0],oy[1],p):'';
  return '<g transform="translate(0,'+pv(oy)+')">'+h+tr+'</g>'}
function proSvg(k,g,tempo){var sp=PRO[k];if(!sp)return null;g=BGEO[g]?g:'male';var P=BGEO[g],SJ=P.sj,SY=80,uw=P.uw,fw=P.fw,hw=P.hw,m=/(\d+)\s*-\s*(\d+)\s*-\s*(\d+)/.exec(tempo||''),
  p=m?[+m[1],+m[2],+m[3],sp.h?1:0]:(sp.t=='push'?[2,0,1,0]:[3,1,1,0]);if(sp.t=='push')p[3]=0;
  var h='<g class="env">',arms='',eq='',E,H,S,t=sp.t;
  if(t=='push'){var inc=sp.inc,up=inc?12:32,dn=inc?42:62,hy=inc?150:170;
    h+=inc?'<rect class="bn" x="46" y="152" width="108" height="20" rx="6"/>':'<line class="fl" x1="12" y1="172" x2="188" y2="172"/>';
    h+=pBody(g,[up,dn],p);S=[SY+up,SY+dn];E={x:[SJ+8,SJ+29],y:inc?[121,125]:[141,146]};H={x:SJ+16,y:hy}}
  else{h+=pBody(g,0,p);S=SY;
    if(t=='press'){var bar=sp.eq=='bar',ty=sp.inc?46:56;H={x:bar?SJ+10:[SJ+4,SJ+14],y:[SY-ty,SY-(bar?6:4)]};E={x:bar?[SJ+5,SJ+22]:[SJ+3,SJ+22],y:[SY-(sp.inc?22:28),SY+20]}}
    else if(t=='fly'){E={x:[SJ+10,SJ+26],y:[SY+14,SY+4]};H={x:[16,SJ+54],y:[SY+8,SY+10]}}
    else{E={x:[SJ-2,SJ+24],y:[SY+26,SY-2]};H={x:[8,SJ+48],y:[SY+44,SY+8]}}}
  [-1,1].forEach(function(s){var sx=100+s*SJ,ex=xs(s,E.x),hx=xs(s,H.x);
    arms+=pln(sx,S,ex,E.y,uw,'lb',p)+pln(ex,E.y,hx,H.y,fw,'lb',p)+pln(lpv(sx,ex,.2),lpv(S,E.y,.2),lpv(sx,ex,.72),lpv(S,E.y,.72),uw+4,'bi',p)+pln(ex,E.y,lpv(ex,hx,.55),lpv(E.y,H.y,.55),fw+3,'bi',p)+((t=='press'||t=='push')?pln(sx,S,ex,E.y,uw*.45,'mt',p):'')+pcr(sx,S,uw*.62,'sk',p)+pcr(ex,E.y,uw*.55,'sk',p)+pcr(sx,S,uw*.7,'mu2',p)+pcr(hx,H.y,hw,'sk',p);
    if(t=='press'){if(sp.eq=='bar')eq+=pln(xs(s,SJ+29),ad(H.y,-17),xs(s,SJ+29),ad(H.y,17),8,'eq',p);
      else eq+=pln(xs(s,ad(H.x,-11)),H.y,xs(s,ad(H.x,11)),H.y,5,'eq',p)+pln(xs(s,ad(H.x,-12)),ad(H.y,-10),xs(s,ad(H.x,-12)),ad(H.y,10),7,'eq',p)+pln(xs(s,ad(H.x,12)),ad(H.y,-10),xs(s,ad(H.x,12)),ad(H.y,10),7,'eq',p)}
    else if(t=='fly'){eq+=sp.eq=='pad'?pln(hx,ad(H.y,-15),hx,ad(H.y,15),11,'eq',p):pcr(hx,H.y,9,'eq',p)}
    else if(t=='cross'){eq+='<circle class="eq" cx="'+(100+s*90)+'" cy="8" r="5"/>'+pln(100+s*90,8,hx,H.y,2.5,'eq',p)+pcr(hx,H.y,4.5,'eq',p)}});
  var ar='';
  if(t=='press'){var ax=100+SJ+(sp.eq=='bar'?46:42);ar='<path class="ar" d="M'+ax+' '+(SY+2)+' L'+ax+' '+(SY-(sp.inc?44:52))+'"/>'}
  else if(t=='fly')[-1,1].forEach(function(s){ar+='<path class="ar" d="M'+(100+s*(SJ+50))+' '+(SY+22)+' Q'+(100+s*(SJ+34))+' '+(SY-26)+' '+(100+s*20)+' '+(SY-14)+'"/>'});
  else if(t=='cross')[-1,1].forEach(function(s){ar+='<path class="ar" d="M'+(100+s*(SJ+54))+' '+(SY-2)+' Q'+(100+s*(SJ+52))+' '+(SY+46)+' '+(100+s*14)+' '+(SY+52)+'"/>'});
  else ar='<path class="ar" d="M186 '+(sp.inc?140:150)+' L186 '+(sp.inc?100:108)+'"/>';
  if(t=='press'&&sp.eq=='bar')eq+=pln(100-SJ-29,H.y,100+SJ+29,H.y,6,'eq',p);
  return h+arms+eq+ar+'</g>'}
var PMUS={press:['Shoulders','Triceps'],fly:['Shoulders'],cross:['Shoulders'],push:['Shoulders','Triceps']};
function proLegend(k){var sp=PRO[k];if(!sp)return '';var n=function(x){return I18N[LANG].sec[x]||x};return '<div class="lgd"><span><i class="m1"></i>'+tr('main')+': '+n('Chest')+'</span><span><i class="m2"></i>'+tr('also')+': '+PMUS[sp.t].map(n).join(', ')+'</span></div>'}

// ================= 3D rig: pure maths (no THREE). Pose = pelvis, torso pitch, hands, feet. =================
function va(a,b){return[a[0]+b[0],a[1]+b[1],a[2]+b[2]]}
function vs(a,b){return[a[0]-b[0],a[1]-b[1],a[2]-b[2]]}
function vm(a,k){return[a[0]*k,a[1]*k,a[2]*k]}
function vl(a){return Math.sqrt(a[0]*a[0]+a[1]*a[1]+a[2]*a[2])}
function vn(a){var l=vl(a)||1;return[a[0]/l,a[1]/l,a[2]/l]}
function vd(a,b){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2]}
function vc(a,b){return[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}
function vlr(a,b,t){return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]}
function rod(v,k,ph){var c=Math.cos(ph),s=Math.sin(ph),kv=vc(k,v),kd=vd(k,v);return[v[0]*c+kv[0]*s+k[0]*kd*(1-c),v[1]*c+kv[1]*s+k[1]*kd*(1-c),v[2]*c+kv[2]*s+k[2]*kd*(1-c)]}
function ik3(S,H,L1,L2,pole){var u=vs(H,S),d=vl(u),mx=L1+L2-0.002;if(d>mx){u=vm(u,mx/d);d=mx}if(d<0.06){u=vm(vn(u[0]||u[1]||u[2]?u:[1,0,0]),0.06);d=0.06}u=vn(u);
 var a=(L1*L1-L2*L2+d*d)/(2*d),h=Math.sqrt(Math.max(L1*L1-a*a,0)),pp=vs(pole,vm(u,vd(pole,u)));if(vl(pp)<1e-6)pp=vc(u,[0,0,1]);if(vl(pp)<1e-6)pp=[0,1,0];var n=vn(pp);
 return{e:va(va(S,vm(u,a)),vm(n,h)),h:va(S,vm(u,d)),n:n}}
var DIM={ua:0.3,fa:0.27,th:0.45,sh:0.45,T:0.52};
function PX(){var d={pel:[0,0.95],th:0,hd:0,rl:0,sh:0,fp:0,LF:[0,0.08,-0.15],RF:[0,0.08,0.15],LH:[0,0.88,-0.24],RH:[0,0.88,0.24],ap:[0,-0.5,0.5],lp:[1,0,0.1]};for(var i=0;i<arguments.length;i++){var a=arguments[i];for(var k in a)d[k]=a[k]}return d}
function H2(x,y,z){return{LH:[x,y,-z],RH:[x,y,z]}}
function F2(x,y,z){return{LF:[x,y,-z],RF:[x,y,z]}}
function lerpP(A,B,u){var o={};for(var k in A){var a=A[k],b=B[k];o[k]=(typeof a=='number')?a+(b-a)*u:(Array.isArray(a)?a.map(function(x,i){return x+(b[i]-x)*u}):a)}return o}
var SWD={m:0.21,f:0.18},HZD={m:0.09,f:0.1};
function solve(ex,u,fem){var P=lerpP(ex.B,ex.T,u),sw=fem?SWD.f:SWD.m,hz=fem?HZD.f:HZD.m,th=P.th,td=[Math.sin(th),Math.cos(th),0],f=[Math.cos(th),-Math.sin(th),0],pel=[P.pel[0],P.pel[1],0],shc=va(pel,vm(td,DIM.T)),
 sv=rod([0,0,1],td,P.rl),hd=[Math.sin(P.hd),Math.cos(P.hd),0],head=va(shc,vm(hd,0.22)),LH=P.LH,RH=P.RH,out={pel:pel,th:th,hd:P.hd,rl:P.rl,shc:shc,td:td,f:f,head:head,fp:P.fp,sides:[],dyn:null,barP:null,dbV:null};
 if(ex.rel=='back'){out.barP=va(va(shc,vm(td,0.07)),vm(f,-0.12));LH=va(out.barP,[0,0,-0.36]);RH=va(out.barP,[0,0,0.36])}
 else if(ex.rel=='hips'){out.barP=va(pel,vm(f,0.15));LH=va(out.barP,[0,0,-0.42]);RH=va(out.barP,[0,0,0.42])}
 else if(ex.rel=='chest'){var c=va(va(shc,vm(td,-0.15)),vm(f,0.18));out.dbV=c;LH=va(c,[0,0.05,-0.05]);RH=va(c,[0,0.05,0.05])}
 else if(ex.rel=='ears'){var b=va(head,vm(f,-0.06));LH=va(b,[0,0,-0.13]);RH=va(b,[0,0,0.13])}
 else if(ex.rel=='hang'){LH=[shc[0]+0.02,shc[1]+P.sh-0.56,-0.24];RH=[shc[0]+0.02,shc[1]+P.sh-0.56,0.24]}
 [-1,1].forEach(function(s){var S=va(va(shc,vm(sv,s*sw)),[0,P.sh,0]),hip=va(pel,vm(sv,s*hz)),Ht=s<0?LH:RH,Ft=s<0?P.LF:P.RF,ap=[P.ap[0],P.ap[1],s*P.ap[2]],lp=[P.lp[0],P.lp[1],s*P.lp[2]],
  a=ik3(S,Ht,DIM.ua,DIM.fa,ap),l=ik3(hip,Ft,DIM.th,DIM.sh,lp);out.sides.push({s:s,S:S,E:a.e,H:a.h,an:a.n,hip:hip,K:l.e,A:l.h,kn:l.n})});
 return out}
function tempoPar(t){var m=/(\d+)\s*-\s*(\d+)\s*-\s*(\d+)/.exec(t||'');return m?[+m[1]||1,+m[2],+m[3]||1,/hold/i.test(t)?1:0]:[3,1,1,0]}
function easeIO(t){return t<0.5?2*t*t:1-Math.pow(-2*t+2,2)/2}
function liftU(t,p){var h=p[3],a=p[0],b=p[1],c=p[2],T=h+a+b+c,q=t%T;if(q<h)return 1;q-=h;if(q<a)return 1-easeIO(q/a);q-=a;if(q<b)return 0;q-=b;return easeIO(q/c)}
// ---- dynamic equipment (depends on pose) and static scenery
function hMid(S){return vlr(S.sides[0].H,S.sides[1].H,0.5)}
function dBar(w,pr,pz){return function(S){var m=hMid(S);return[{k:'bar',p:[m[0],m[1],0],w:w||1.6,pr:pr||0.12,pz:pz||[0.6,0.66]}]}}
function dBack(w,pr,pz){return function(S){return[{k:'bar',p:S.barP,w:w||1.7,pr:pr||0.12,pz:pz||[0.62,0.68]}]}}
function dDb(ax){return function(S){return S.sides.map(function(x){return{k:'db',p:x.H,ax:ax||'z'}})}}
function dDbR(ax){return function(S){return[{k:'db',p:S.sides[1].H,ax:ax||'x'}]}}
function dCable(anch){return function(S){var m=hMid(S);return[{k:'line',a:anch,b:m},{k:'box',p:m,s:[0.05,0.05,0.34],rz:0}]}}
function dCable2(az,ay,ax){return function(S){return S.sides.map(function(x){return{k:'line',a:[ax||0,ay,az*x.s],b:x.H}})}}
// scenery builders -> list of {k:'box',p,s,rz}|{k:'cyl',p,r,l,ax}
function bx(x,y,z,w,h,d,rz){return{k:'box',p:[x,y,z],s:[w,h,d],rz:rz||0}}
function cy(x,y,z,r,l,ax){return{k:'cyl',p:[x,y,z],r:r,l:l,ax:ax||'y'}}
function sBench(R){var pad=va(va(R.pel,vm(R.td,0.2)),vm(R.f,-0.17)),L=[{k:'box',p:pad,s:[0.08,0.95,0.34],rz:-R.th},bx(R.pel[0]+0.18,R.pel[1]-0.17,0,0.5,0.07,0.34,0)];
 L.push(bx(R.pel[0]+0.3,(R.pel[1]-0.2)/2,0,0.06,Math.max(R.pel[1]-0.2,0.1),0.3,0));var hh=R.shc[1]-0.2;if(hh>0.12)L.push(bx(R.shc[0]+0.02,hh/2,0,0.06,hh,0.3,0));return L}
function sRack(x,hgt){return[bx(x,hgt/2,-0.55,0.06,hgt,0.06,0),bx(x,hgt/2,0.55,0.06,hgt,0.06,0)]}
function sMat(){return[bx(-0.2,0.012,0,2.2,0.024,0.75,0)]}
function sSeat(R,back){var pad=va(va(R.pel,vm(R.td,0.42)),vm(R.f,-0.17));return[bx(R.pel[0]+0.1,R.pel[1]-0.14,0,0.5,0.07,0.4,0),{k:'box',p:pad,s:[0.08,0.8,0.34],rz:-R.th},bx(R.pel[0]+0.02,(R.pel[1]-0.18)/2,0,0.1,R.pel[1]-0.18,0.1,0),bx(R.pel[0]-0.1,0.02,0,0.9,0.04,0.5,0)]}
function sTower(x,z,h){return[bx(x,h/2,z,0.08,h,0.08,0),bx(x,h,z,0.08,0.05,0.2,0)]}
var P2=Math.PI/2;
var EX3={};
function def(k,o){EX3[k]=o}
// ---- CHEST ----
var BN=PX({pel:[0,0.54],th:-P2,hd:-P2,ap:[0,-0.55,0.85],lp:[0.2,1,0.25]},F2(0.45,0.08,0.28));
var INC=PX({pel:[0,0.54],th:-1.05,hd:-1.05,ap:[0,-0.55,0.85],lp:[0.2,1,0.25]},F2(0.5,0.08,0.3));
def(0,{B:PX(BN,H2(-0.46,0.72,0.3)),T:PX(BN,H2(-0.46,1.08,0.3)),dyn:dBar(),env:function(R){return sBench(R).concat(sRack(-0.85,1.25))},mus:['chest'],mus2:['delts','triceps']});
def(1,{B:PX(INC,H2(-0.24,1.03,0.2)),T:PX(INC,H2(-0.3,1.33,0.13)),dyn:dDb('z'),env:sBench,mus:['chest'],mus2:['delts','triceps']});
def(2,{B:PX(BN,H2(-0.52,0.6,0.72),{ap:[0,-1,0.2]}),T:PX(BN,H2(-0.46,1.05,0.08),{ap:[0,-0.2,1]}),dyn:dDb('x'),env:sBench,mus:['chest'],mus2:['delts']});
def(3,{B:PX({th:0.25,hd:0.1,LF:[0.18,0.08,-0.12],RF:[-0.12,0.08,0.12],ap:[0,-0.5,0.9]},H2(0.12,1.45,0.7)),T:PX({th:0.25,hd:0.1,LF:[0.18,0.08,-0.12],RF:[-0.12,0.08,0.12],ap:[-0.2,-0.8,0.3]},H2(0.55,1.05,0.08)),dyn:dCable2(1.0,2.2,0),env:function(){return sTower(0,-1,2.3).concat(sTower(0,1,2.3))},mus:['chest'],mus2:['delts']});
var PU=PX({LF:[-1.38,0.1,-0.15],RF:[-1.38,0.1,0.15],lp:[0,1,0.1],ap:[-0.5,0.1,1]});
def(4,{B:PX(PU,{pel:[-0.52,0.27],th:1.4,hd:1.25},H2(0.03,0.05,0.26)),T:PX(PU,{pel:[-0.5,0.5],th:1.35,hd:1.2},H2(0.03,0.05,0.26)),dyn:null,env:sMat,mus:['chest'],mus2:['triceps','delts','abs']});
def(5,{B:PX(BN,H2(-0.46,0.78,0.22)),T:PX(BN,H2(-0.46,1.08,0.14)),dyn:dDb('z'),env:sBench,mus:['chest'],mus2:['delts','triceps']});
def(6,{B:PX(INC,H2(-0.2,1.02,0.3)),T:PX(INC,H2(-0.27,1.34,0.3)),dyn:dBar(),env:sBench,mus:['chest'],mus2:['delts','triceps']});
var DC=PX({pel:[0,0.62],th:-1.8,hd:-1.8,ap:[0,-0.55,0.85],lp:[0.5,1,0.2]},F2(0.4,0.55,0.2));
def(7,{B:PX(DC,H2(-0.4,0.74,0.3)),T:PX(DC,H2(-0.38,1.06,0.3)),dyn:dBar(),env:function(R){return sBench(R).concat([bx(0.45,0.5,0,0.08,0.1,0.5,0)])},mus:['chest'],mus2:['delts','triceps']});
var SEAT=PX({pel:[0,0.54],th:-0.08,hd:-0.08},F2(0.4,0.08,0.22));
def(8,{B:PX(SEAT,H2(0.18,1.16,0.5),{ap:[-0.4,-0.1,0.9]}),T:PX(SEAT,H2(0.38,1.16,0.08),{ap:[-0.2,-0.5,0.8]}),dyn:function(S){return S.sides.map(function(x){return{k:'cyl',p:x.H,r:0.04,l:0.4,ax:'y'}})},env:function(R){return sSeat(R).concat([bx(-0.28,0.9,0,0.12,1.5,0.9,0)])},mus:['chest'],mus2:['delts']});
var IP=PX({LF:[-1.15,0.1,-0.15],RF:[-1.15,0.1,0.15],lp:[0,1,0.1],ap:[-0.5,0.1,1]});
def(9,{B:PX(IP,{pel:[-0.43,0.5],th:1.05,hd:0.95},H2(0.1,0.55,0.26)),T:PX(IP,{pel:[-0.38,0.74],th:0.9,hd:0.8},H2(0.1,0.55,0.26)),dyn:null,env:function(){return[bx(0.1,0.25,0,0.5,0.5,0.55,0)]},mus:['chest'],mus2:['triceps','delts']});
// ---- BACK ----
var PD=PX({pel:[0,0.52],th:-0.2,hd:-0.1},F2(0.45,0.08,0.2),{lp:[1,0.2,0.1]});
def(10,{B:PX(PD,H2(0.05,1.55,0.45),{ap:[-0.2,-0.5,0.5]}),T:PX(PD,H2(0.2,1.12,0.34),{ap:[-0.6,-1,0.3]}),dyn:function(S){var m=hMid(S);return[{k:'bar',p:[m[0],m[1],0],w:1.0,pr:0.0,pz:[]},{k:'line',a:[0.05,2.3,0],b:[m[0],m[1],0]}]},env:function(R){return sSeat(R).concat([bx(0.05,1.2,-0.5,0.1,2.4,0.1,0),bx(0.05,2.3,0,0.1,0.1,1.1,0),bx(0.45,0.58,0,0.12,0.1,0.5,0)])},mus:['lats'],mus2:['biceps','traps']});
def(11,{B:PX({pel:[0.02,1.06],th:0.05,hd:0.05,LF:[-0.15,0.3,-0.1],RF:[-0.15,0.3,0.1],ap:[0,-1,0.5]},H2(0,2.15,0.42)),T:PX({pel:[0.05,1.47],th:-0.1,hd:-0.1,LF:[-0.3,0.55,-0.1],RF:[-0.3,0.55,0.1],ap:[-0.3,-1,0.5]},H2(0,2.15,0.42)),dyn:null,env:function(){return[cy(0,2.15,0,0.02,1.3,'z'),bx(0,1.1,-0.65,0.06,2.2,0.06,0),bx(0,1.1,0.65,0.06,2.2,0.06,0)]},mus:['lats'],mus2:['biceps','traps']});
var RW=PX({pel:[0,0.47],th:0.12,hd:0.05},F2(0.85,0.5,0.15),{lp:[0,1,0.1]});
def(12,{B:PX(RW,{th:0.45,hd:0.4},H2(0.75,0.68,0.1),{ap:[0,-0.6,0.4]}),T:PX(RW,{th:-0.05,hd:0},H2(0.25,0.6,0.1),{ap:[-1,-0.2,0.3]}),dyn:dCable([1.4,0.58,0]),env:function(R){return[bx(0,0.2,0,0.5,0.4,0.4,0),bx(0.95,0.5,0,0.05,0.3,0.5,0),bx(1.5,0.5,0,0.1,1,0.2,0)].concat(sMat())},mus:['lats','traps'],mus2:['biceps']});
var BO=PX({pel:[-0.28,0.9],th:1.05,hd:0.7,lp:[1,0.1,0.1]},F2(0,0.08,0.15));
def(13,{B:PX(BO,H2(0.12,0.68,0.22),{ap:[-1,0,0.3]}),T:PX(BO,H2(0.1,0.98,0.2),{ap:[-1,0,0.3]}),dyn:dBar(1.5,0.12,[0.55,0.61]),env:sMat,mus:['lats','traps'],mus2:['hams','biceps']});
var OA={pel:[-0.45,0.85],th:1.35,hd:1.0,LF:[-0.75,0.08,-0.18],RF:[-0.3,0.08,0.18],lp:[1,0.2,0.1],LH:[0.35,0.52,-0.2]};
def(14,{B:PX(OA,{RH:[0.06,0.4,0.24],ap:[-1,0.1,0.3]}),T:PX(OA,{RH:[-0.12,0.8,0.26],ap:[-1,0.4,0.3]}),dyn:dDbR('x'),env:function(){return[bx(0.35,0.22,0,0.7,0.44,0.34,0)]},mus:['lats'],mus2:['biceps','traps']});
def(15,{B:PX({pel:[-0.33,0.52],th:0.95,hd:0.5,lp:[1,0.3,0.1]},F2(0,0.08,0.17),H2(0.09,0.24,0.22),{ap:[-0.5,-1,0.3]}),T:PX({pel:[0,0.97],th:0.05,hd:0,LF:[0,0.08,-0.17],RF:[0,0.08,0.17]},H2(0.06,0.84,0.22)),dyn:dBar(1.6,0.225,[0.55,0.61]),env:sMat,mus:['hams','glutes','traps'],mus2:['lats','quads']});
// ---- SHOULDERS ----
def(16,{B:PX({th:0,LF:[0,0.08,-0.13],RF:[0,0.08,0.13],ap:[0.5,-1,0.35]},H2(0.14,1.5,0.22)),T:PX({LF:[0,0.08,-0.13],RF:[0,0.08,0.13],ap:[0,-0.3,0.6]},H2(0,2.0,0.22)),dyn:dBar(1.3,0.1,[0.5,0.56]),env:sMat,mus:['delts'],mus2:['triceps','traps']});
var US=PX({pel:[0,0.54],th:-0.05,hd:-0.05},F2(0.35,0.08,0.25));
def(17,{B:PX(US,H2(0.05,1.1,0.3),{ap:[0,-1,0.6]}),T:PX(US,H2(0,1.58,0.16),{ap:[0,-0.2,1]}),dyn:dDb('z'),env:function(R){return sSeat(R)},mus:['delts'],mus2:['triceps']});
def(18,{B:PX(US,H2(0.24,1.15,0.12),{ap:[0.6,-1,0.1]}),T:PX(US,H2(0,1.58,0.26),{ap:[0,-0.2,1]}),dyn:dDb('z'),env:function(R){return sSeat(R)},mus:['delts'],mus2:['triceps']});
def(19,{B:PX({th:0.08,ap:[0,-0.3,0.3]},H2(0.05,0.87,0.28)),T:PX({th:0.08,ap:[0,0.6,0.3]},H2(0.02,1.42,0.72)),dyn:dDb('x'),env:sMat,mus:['delts'],mus2:['traps']});
def(20,{B:PX({},H2(0.12,0.85,0.2)),T:PX({},H2(0.55,1.42,0.2)),dyn:dDb('z'),env:sMat,mus:['delts'],mus2:['chest']});
var FPU=PX({th:-0.08,hd:0,LF:[-0.1,0.08,-0.14],RF:[0.1,0.08,0.14]});
def(21,{B:PX(FPU,H2(0.55,1.5,0.1),{ap:[0,-0.6,0.6]}),T:PX(FPU,H2(0.18,1.58,0.34),{ap:[-0.3,0.5,1]}),dyn:function(S){var m=hMid(S);return[{k:'line',a:[1.0,1.55,0],b:m},{k:'box',p:m,s:[0.04,0.04,0.3],rz:0}]},env:function(){return sTower(1.05,0,1.9).concat(sMat())},mus:['delts','traps'],mus2:['biceps']});
def(22,{B:PX({sh:0},{LH:[0.02,0.86,-0.24],RH:[0.02,0.86,0.24]}),T:PX({sh:0.06},{LH:[0.02,0.92,-0.24],RH:[0.02,0.92,0.24]}),dyn:dDb('x'),env:sMat,mus:['traps'],mus2:['delts']});
// ---- ARMS ----
var CU=PX({ap:[-1,-0.2,0.3]});
def(23,{B:PX(CU,H2(0.08,0.86,0.16)),T:PX(CU,H2(0.3,1.38,0.16)),dyn:dBar(0.7,0.08,[0.3,0.34]),env:sMat,mus:['biceps'],mus2:[]});
def(24,{B:PX(CU,H2(0.02,0.86,0.24)),T:PX(CU,H2(0.28,1.36,0.22)),dyn:dDb('z'),env:sMat,mus:['biceps'],mus2:[]});
def(25,{B:PX(CU,H2(0.02,0.86,0.24)),T:PX(CU,H2(0.28,1.36,0.22)),dyn:dDb('x'),env:sMat,mus:['biceps'],mus2:[]});
var PC=PX({pel:[0,0.5],th:0.5,hd:0.45,ap:[0.7,-0.7,0],lp:[1,0.2,0.1]},F2(0.2,0.08,0.2));
def(26,{B:PX(PC,H2(0.66,0.56,0.12)),T:PX(PC,H2(0.36,1.0,0.12)),dyn:dBar(0.7,0.07,[0.3,0.34]),env:function(){return[bx(0,0.45,0,0.4,0.07,0.4,0),bx(0.0,0.2,0,0.1,0.4,0.1,0),{k:'box',p:[0.4,0.85,0],s:[0.08,0.7,0.5],rz:0.75},bx(0.35,0.4,0,0.1,0.8,0.1,0)]},mus:['biceps'],mus2:[]});
var PD2=PX({th:0.1,hd:0.1,ap:[-0.3,-1,0.2]});
def(27,{B:PX(PD2,H2(0.32,1.17,0.12)),T:PX(PD2,H2(0.22,0.88,0.1)),dyn:function(S){var m=hMid(S);return[{k:'line',a:[0.12,2.25,0],b:m},{k:'box',p:m,s:[0.04,0.04,0.3],rz:0}]},env:function(){return sTower(0.1,0,2.3).concat(sMat())},mus:['triceps'],mus2:[]});
def(28,{B:PX({ap:[0,1,0.2]},{LH:[-0.14,1.62,-0.05],RH:[-0.14,1.62,0.05]}),T:PX({ap:[0,0,1]},{LH:[0.02,2.0,-0.04],RH:[0.02,2.0,0.04]}),dyn:function(S){var m=hMid(S);return[{k:'dbV',p:m}]},env:sMat,mus:['triceps'],mus2:[]});
def(29,{B:PX(BN,H2(-0.46,0.72,0.11),{ap:[0,-1,0.3]}),T:PX(BN,H2(-0.46,1.08,0.1),{ap:[0,-1,0.3]}),dyn:dBar(),env:function(R){return sBench(R).concat(sRack(-0.85,1.25))},mus:['triceps'],mus2:['chest','delts']});
// ---- LEGS ----
def(30,{rel:'back',B:PX({pel:[-0.32,0.5],th:0.85,hd:0.5,LF:[0,0.08,-0.22],RF:[0,0.08,0.22],ap:[-0.3,-1,0.5]}),T:PX({pel:[0,0.95],th:0.1,hd:0,LF:[0,0.08,-0.22],RF:[0,0.08,0.22],ap:[-0.3,-1,0.5]}),dyn:dBack(),env:function(){return sRack(-0.75,1.6).concat(sMat())},mus:['quads','glutes'],mus2:['hams','abs']});
def(31,{rel:'chest',B:PX({pel:[-0.3,0.52],th:0.45,hd:0.3,LF:[0,0.08,-0.2],RF:[0,0.08,0.2],ap:[0,-1,0.6]}),T:PX({pel:[0,0.95],th:0.05,hd:0,LF:[0,0.08,-0.2],RF:[0,0.08,0.2],ap:[0,-1,0.6]}),dyn:function(S){return[{k:'dbV',p:S.dbV}]},env:sMat,mus:['quads','glutes'],mus2:['abs']});
var LP=PX({pel:[0,0.45],th:-0.69,hd:-0.6,lp:[-0.7,0.7,0.2],ap:[0,-1,0.5]},{LH:[-0.15,0.62,-0.3],RH:[-0.15,0.62,0.3]});
def(32,{B:PX(LP,F2(0.33,0.77,0.2)),T:PX(LP,F2(0.62,1.07,0.2)),dyn:function(S){var a=vlr(S.sides[0].A,S.sides[1].A,0.5);return[{k:'box',p:va(a,[0.06,0.06,0]),s:[0.05,0.5,0.7],rz:0.78}]},env:function(){return[{k:'box',p:[-0.35,0.55,0],s:[0.08,0.8,0.5],rz:0.69},bx(0,0.3,0,0.5,0.06,0.5,0),{k:'box',p:[0.6,0.78,0],s:[1.6,0.06,0.08],rz:0.78},{k:'box',p:[0.35,0.5,0],s:[0.06,0.9,0.06],rz:0}]},mus:['quads'],mus2:['glutes','hams']});
var LU=PX({th:0.05,hd:0,lp:[1,0,0.1]},{LH:[0,0.6,-0.25],RH:[0,0.6,0.25]});
def(33,{B:PX(LU,{pel:[0.02,0.56],LF:[-0.55,0.28,-0.12],RF:[0.6,0.08,0.12]}),T:PX(LU,{pel:[0,0.95],LF:[0,0.08,-0.12],RF:[0,0.08,0.12]}),dyn:function(S){return S.sides.map(function(x){return{k:'db',p:va(x.H,[0,0,0]),ax:'x'}})},env:sMat,rel:'hang',mus:['quads','glutes'],mus2:['hams','calves']});
def(34,{rel:'hang',B:PX({pel:[0.03,0.6],th:0.15,hd:0.1,LF:[0.35,0.08,-0.12],RF:[-0.7,0.5,0.12],lp:[1,0,0.1]}),T:PX({pel:[0,0.93],th:0.1,hd:0.05,LF:[0.3,0.08,-0.12],RF:[-0.7,0.5,0.12],lp:[1,0,0.1]}),dyn:dDb('x'),env:function(){return[bx(-0.85,0.22,0.12,0.5,0.44,0.34,0)].concat(sMat())},mus:['quads','glutes'],mus2:['hams']});
def(35,{B:PX({pel:[-0.35,0.88],th:1.2,hd:0.8,LF:[0,0.08,-0.15],RF:[0,0.08,0.15],ap:[-0.3,-1,0.3]},H2(0.14,0.5,0.2)),T:PX({pel:[0,0.97],th:0.05,hd:0,LF:[0,0.08,-0.15],RF:[0,0.08,0.15]},H2(0.06,0.88,0.2)),dyn:dBar(1.5,0.12,[0.55,0.61]),env:sMat,mus:['hams','glutes'],mus2:['traps','lats']});
var LE=PX({pel:[0,0.5],th:-0.15,hd:-0.1,lp:[0,1,0.1],ap:[0,-1,0.5]},{LH:[0.1,0.62,-0.25],RH:[0.1,0.62,0.25]});
def(36,{B:PX(LE,F2(0.5,0.1,0.14)),T:PX(LE,F2(0.88,0.55,0.14)),dyn:function(S){var a=vlr(S.sides[0].A,S.sides[1].A,0.5);return[{k:'cyl',p:va(a,[-0.04,0.07,0]),r:0.035,l:0.45,ax:'z'}]},env:function(R){return sSeat(R)},mus:['quads'],mus2:[]});
var LC=PX({pel:[0,0.5],th:P2,hd:P2,lp:[0,-1,0.1],ap:[0,-0.2,1]},{LH:[0.75,0.52,-0.25],RH:[0.75,0.52,0.25]});
def(37,{B:PX(LC,F2(-0.88,0.55,0.1)),T:PX(LC,F2(-0.42,0.98,0.1)),dyn:function(S){var a=vlr(S.sides[0].A,S.sides[1].A,0.5);return[{k:'cyl',p:va(a,[0,0.07,0]),r:0.035,l:0.4,ax:'z'}]},env:function(){return[bx(0,0.36,0,1.9,0.07,0.34,0),bx(-0.7,0.18,0,0.06,0.36,0.3,0),bx(0.5,0.18,0,0.06,0.36,0.3,0)]},mus:['hams'],mus2:['calves']});
var HT=PX({lp:[0.3,1,0.2],ap:[0,-0.2,1],hd:-1.1},F2(0.5,0.08,0.2));
def(38,{rel:'hips',B:PX(HT,{pel:[0,0.25],th:-1.18}),T:PX(HT,{pel:[0.02,0.55],th:-P2}),dyn:dBack(1.6,0.12,[0.58,0.64]),env:function(){return[bx(-0.62,0.22,0,0.34,0.44,0.5,0)].concat(sMat())},mus:['glutes'],mus2:['hams']});
var GB=PX({lp:[0.3,1,0.2],ap:[0,-0.2,1],hd:-P2},F2(0.5,0.08,0.2),H2(-0.2,0.07,0.35));
def(39,{B:PX(GB,{pel:[0,0.12],th:-P2}),T:PX(GB,{pel:[0,0.47],th:-2.24}),dyn:null,env:sMat,mus:['glutes'],mus2:['hams']});
def(40,{B:PX({pel:[0,0.97]},F2(0,0.08,0.13),{fp:0}),T:PX({pel:[0,1.1]},F2(0.0,0.22,0.13),{fp:0.75}),dyn:null,env:sMat,mus:['calves'],mus2:[]});
// ---- ABS ----
var CR=PX({lp:[0.3,1,0.2],ap:[0,0.3,1]},F2(0.5,0.08,0.15));
def(41,{rel:'ears',B:PX(CR,{pel:[0,0.14],th:-P2,hd:-P2}),T:PX(CR,{pel:[0,0.14],th:-1.2,hd:-1.0}),dyn:null,env:sMat,mus:['abs'],mus2:[]});
var BC={pel:[0,0.14],th:-1.15,hd:-1.0,lp:[0.2,1,0.1],ap:[0,0.3,1]};
def(42,{rel:'ears',B:PX(BC,{LF:[0.88,0.34,-0.12],RF:[0.35,0.58,0.12]}),T:PX(BC,{LF:[0.35,0.58,-0.12],RF:[0.88,0.34,0.12]}),dyn:null,env:sMat,mus:['abs'],mus2:[]});
var LR=PX({pel:[0,0.14],th:-P2,hd:-1.45,lp:[0,1,0.1],ap:[0,-0.2,0.5]},{LH:[0.12,0.08,-0.16],RH:[0.12,0.08,0.16]});
def(43,{B:PX(LR,F2(0.88,0.22,0.08)),T:PX(LR,F2(0.06,1.02,0.08)),dyn:null,env:sMat,mus:['abs'],mus2:[]});
var RC=PX({lp:[-0.3,1,0.1],ap:[0,-0.2,0.5],hd:-1.45},{LH:[0.12,0.08,-0.16],RH:[0.12,0.08,0.16]});
def(44,{B:PX(RC,{pel:[0,0.14],th:-P2},F2(0.45,0.62,0.1)),T:PX(RC,{pel:[-0.1,0.3],th:-1.45},F2(0.15,0.85,0.1)),dyn:null,env:sMat,mus:['abs'],mus2:[]});
var PL=PX({pel:[-0.51,0.27],th:1.35,hd:1.3,LF:[-1.38,0.1,-0.15],RF:[-1.38,0.1,0.15],lp:[0,1,0.1],ap:[0,-1,0.3]},H2(0.27,0.06,0.1));
def(45,{B:PX(PL),T:PX(PL),dyn:null,env:sMat,mus:['abs'],mus2:['delts']});
var SP=PX({pel:[-0.5,0.35],th:1.45,rl:1.45,hd:1.45,LF:[-1.2,0.2,0],RF:[-1.2,0.1,0],lp:[0,0,1],ap:[-0.2,-1,0]},{LH:[0.0,1.2,0],RH:[0.3,0.06,0]});
def(46,{B:PX(SP),T:PX(SP),dyn:null,env:sMat,mus:['abs'],mus2:['delts']});
var CF3=EX3;

// ================= 3D renderer (three.js loaded on demand). One shared canvas that moves into the visible card =================
var S3=null,S3cbs=null;
function load3(cb){if(window.THREE){cb();return}if(S3cbs){S3cbs.push(cb);return}S3cbs=[cb];var sc=document.createElement('script');sc.src='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';sc.onload=function(){var c=S3cbs;S3cbs=null;c.forEach(function(f){f()})};sc.onerror=function(){S3cbs=null;document.querySelectorAll('.figw[data-k]').forEach(function(f){f.classList.add('no3d')})};document.head.appendChild(sc)}
function init3(){var T=THREE,cv=document.createElement('canvas');cv.className='cv3';
 var R=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true});R.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
 var scene=new T.Scene(),cam=new T.PerspectiveCamera(36,1,0.1,60);
 scene.add(new T.HemisphereLight(0xffffff,0x2a2024,0.85));var key=new T.DirectionalLight(0xfff1dd,0.95);key.position.set(2,4,3);scene.add(key);var rim=new T.DirectionalLight(0xffc15a,0.8);rim.position.set(-3,2,-3);scene.add(rim);
 var Yv=new T.Vector3(0,1,0);
 function mat(c,e,ei,r,m){return new T.MeshStandardMaterial({color:c,emissive:e||0,emissiveIntensity:ei||0,roughness:r==null?0.55:r,metalness:m||0})}
 var SKIN=mat(0x84726f,0,0,0.6),IDLE=mat(0x95827f,0,0,0.6),PRI=mat(0xE8B54A,0x9a6200,0.9,0.4),SEC=mat(0xA5805A,0x4a2c00,0.4,0.5),HAIR=mat(0x1d1517),DARK=mat(0x2c2326,0,0,0.5),TOP=mat(0x8a1f33,0x2a0008,0.3,0.5),CHROME=mat(0xd5d9de,0,0,0.25,0.6),PLATE=mat(0x2b2b30,0,0,0.45,0.4),BENCH=mat(0x3a2e30,0,0,0.7),FLOOR=mat(0x1a1315,0,0,0.9),CABLE=mat(0xE5383B,0xE5383B,0.6,0.5);
 function ell(g,m,x,y,z,sx,sy,sz){var o=new T.Mesh(new T.SphereGeometry(1,22,16),m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);g.add(o);return o}
 function cyl(g,m,r1,r2,seg){var o=new T.Mesh(new T.CylinderGeometry(r2,r1,1,seg||14,1),m);g.add(o);return o}
 function sl(o,a,b){var d=vs(b,a),l=vl(d)||0.0001;o.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);o.scale.set(1,l,1);o.quaternion.setFromUnitVectors(Yv,new T.Vector3(d[0]/l,d[1]/l,d[2]/l))}
 function mp(o,a,b,t0,t1,off,rad){var d=vs(b,a),l=vl(d)||0.0001,c=va(vlr(a,b,(t0+t1)/2),off);o.position.set(c[0],c[1],c[2]);o.scale.set(rad,Math.max(l*(t1-t0)/2,0.001),rad*0.9);o.quaternion.setFromUnitVectors(Yv,new T.Vector3(d[0]/l,d[1]/l,d[2]/l))}
 var fl=new T.Mesh(new T.CircleGeometry(2.6,56),FLOOR);fl.rotation.x=-Math.PI/2;scene.add(fl);
 var world=null,B=null,ex=null,fw=null,tp=[3,1,1,0],fem=false,az=0.95,el=0.28,rad=3,tgt=[0,0.9,0],auto=true,idle=0,drag=null,running=false,clock=new T.Clock(),hid=0,dyn=[];
 function G(){return fem?{rib:[0.11,0.15,0.185],pel:[0.1,0.09,0.185],pec:[0.045,0.058,0.088],ur:0.042,fr:0.034,th:0.075,sh:0.052,dr:0.07,sw:0.18}:{rib:[0.125,0.17,0.215],pel:[0.1,0.09,0.18],pec:[0.05,0.065,0.1],ur:0.052,fr:0.042,th:0.085,sh:0.06,dr:0.08,sw:0.21}}
 function body(){var g=G(),w=new T.Group(),tz=new T.Group(),ty=new T.Group(),hg=new T.Group(),M={chest:[],abs:[],lats:[],traps:[],glutes:[],delts:[],biceps:[],triceps:[],quads:[],hams:[],calves:[]};w.add(tz);tz.add(ty);ty.add(hg);
  ell(ty,SKIN,0,0,0,g.pel[0],g.pel[1],g.pel[2]);ell(ty,SKIN,0,0.17,0,g.rib[0]*0.9,0.15,g.rib[2]*0.78);ell(ty,SKIN,0,0.37,0,g.rib[0],g.rib[1],g.rib[2]);
  [-1,1].forEach(function(s){M.chest.push(ell(ty,IDLE,g.rib[0]*0.84,0.4,s*0.095,g.pec[0],g.pec[1],g.pec[2]));M.lats.push(ell(ty,IDLE,-0.08,0.33,s*(g.rib[2]*0.8),0.05,0.16,0.09));M.traps.push(ell(ty,IDLE,-0.07,0.5,s*0.05,0.045,0.07,0.11));M.glutes.push(ell(ty,IDLE,-0.09,-0.02,s*0.075,0.09,0.095,0.085));M.delts.push(ell(ty,IDLE,0,DIM.T,s*g.sw,g.dr,g.dr*0.95,g.dr));
   for(var r=0;r<3;r++)M.abs.push(ell(ty,IDLE,0.118,0.08+r*0.08,s*0.035,0.025,0.035,0.03))});
  if(fem)ell(ty,TOP,0.08,0.34,0,0.085,0.07,g.rib[2]*0.92);
  var nk=cyl(hg,SKIN,0.05,0.045);nk.position.set(0,0.06,0);nk.scale.set(1,0.14,1);ell(hg,SKIN,0,0.22,0,0.098,0.095,0.092);
  var hc=new T.Mesh(new T.SphereGeometry(0.1,18,12,0,Math.PI*2,0,Math.PI*0.55),HAIR);hc.position.set(-0.01,0.235,0);hc.rotation.z=0.5;hg.add(hc);if(fem)ell(hg,HAIR,-0.1,0.2,0,0.05,0.06,0.04);
  hg.position.set(0,DIM.T,0);
  var arms=[0,1].map(function(i){var A={up:cyl(w,SKIN,g.ur,g.ur*0.82),fo:cyl(w,SKIN,g.fr*1.15,g.fr*0.8),el:ell(w,SKIN,0,0,0,g.ur*0.78,g.ur*0.78,g.ur*0.78),hand:ell(w,SKIN,0,0,0,0.045,0.04,0.045),bi:ell(w,IDLE,0,0,0,1,1,1),tri:ell(w,IDLE,0,0,0,1,1,1)};M.biceps.push(A.bi);M.triceps.push(A.tri);return A});
  var legs=[0,1].map(function(i){var L={th:cyl(w,SKIN,g.th,g.th*0.72),sh:cyl(w,SKIN,g.sh*1.05,g.sh*0.7),kn:ell(w,SKIN,0,0,0,g.sh*0.95,g.sh*0.95,g.sh*0.95),ft:new T.Mesh(new T.BoxGeometry(0.24,0.05,0.09),DARK),q:ell(w,IDLE,0,0,0,1,1,1),h:ell(w,IDLE,0,0,0,1,1,1),c:ell(w,IDLE,0,0,0,1,1,1)};w.add(L.ft);M.quads.push(L.q);M.hams.push(L.h);M.calves.push(L.c);return L});
  return{w:w,tz:tz,ty:ty,hg:hg,M:M,arms:arms,legs:legs,g:g}}
 function mkSpec(g,s){var o;
  if(s.k=='bar'){o=new T.Group();var b=cyl(o,CHROME,0.014,0.014,12);b.scale.set(1,s.w,1);b.rotation.x=Math.PI/2;(s.pz||[]).forEach(function(z){[-1,1].forEach(function(sg){var p=cyl(o,PLATE,s.pr,s.pr,24);p.scale.set(1,0.04,1);p.rotation.x=Math.PI/2;p.position.z=sg*z})})}
  else if(s.k=='db'||s.k=='dbV'){o=new T.Group();var h=cyl(o,CHROME,0.014,0.014,10);h.scale.set(1,0.15,1);[-1,1].forEach(function(sg){var p=cyl(o,PLATE,0.05,0.05,18);p.scale.set(1,0.035,1);p.position.y=sg*0.085});if(s.k=='db'){if(s.ax=='z')o.rotation.x=Math.PI/2;else o.rotation.z=Math.PI/2}}
  else if(s.k=='line'){o=cyl(g,CABLE,0.006,0.006,6);return o}
  else if(s.k=='box'){o=new T.Mesh(new T.BoxGeometry(s.s[0],s.s[1],s.s[2]),BENCH)}
  else{o=cyl(g,BENCH,s.r,s.r,16);o.scale.set(1,s.l,1);if(s.ax=='z')o.rotation.x=Math.PI/2;else if(s.ax=='x')o.rotation.z=Math.PI/2;return o}
  g.add(o);return o}
 function setPos(o,s){if(s.k=='line'){sl(o,s.a,s.b);return}o.position.set(s.p[0],s.p[1],s.p[2]);if(s.k=='box')o.rotation.z=s.rz||0}
 function bounds(){var xs=[],ys=[];[0,1].forEach(function(u){var S=solve(ex,u,fem);[S.pel,S.shc,S.head].concat(S.sides.map(function(x){return x.H}),S.sides.map(function(x){return x.A})).forEach(function(p){xs.push(p[0]);ys.push(p[1])})});
  var x0=Math.min.apply(0,xs),x1=Math.max.apply(0,xs),y0=Math.min.apply(0,ys),y1=Math.max.apply(0,ys);tgt=[(x0+x1)/2,(y0+y1)/2+0.05,0];rad=Math.max(2.5,Math.min(5.2,Math.max(x1-x0,y1-y0)*1.75+0.6))}
 function build(k,f){fem=f;ex=EX3[k];if(world)scene.remove(world);world=new T.Group();scene.add(world);var sc=fem?0.96:1;
  B=body();world.add(B.w);dyn=[];var ref=solve(ex,1,fem),ev=ex.env?ex.env(ref):[];ev.forEach(function(s){var o=mkSpec(world,s);setPos(o,s)});
  var ds=ex.dyn?ex.dyn(solve(ex,0.5,fem)):[];ds.forEach(function(s){dyn.push({s:s,o:mkSpec(world,s)})});
  for(var m in B.M)B.M[m].forEach(function(o){o.material=IDLE});(ex.mus2||[]).forEach(function(m){B.M[m]&&B.M[m].forEach(function(o){o.material=SEC})});(ex.mus||[]).forEach(function(m){B.M[m]&&B.M[m].forEach(function(o){o.material=PRI})});
  if(fem){ell(world,HAIR,0,-5,0,0.001,0.001,0.001)}world.scale.set(sc,sc,sc);bounds()}
 function update(t){if(!B)return;var u=liftU(t,tp),S=solve(ex,u,fem),g=B.g;B.tz.position.set(S.pel[0],S.pel[1],0);B.tz.rotation.z=-S.th;B.ty.rotation.y=S.rl;B.hg.rotation.z=S.rl?0:-(S.hd-S.th);
  S.sides.forEach(function(sd,i){var A=B.arms[i],L=B.legs[i];sl(A.up,sd.S,sd.E);sl(A.fo,sd.E,sd.H);A.el.position.set(sd.E[0],sd.E[1],sd.E[2]);A.hand.position.set(sd.H[0],sd.H[1],sd.H[2]);
   mp(A.bi,sd.S,sd.E,0.18,0.72,vm(sd.an,-g.ur*0.78),g.ur*0.95);mp(A.tri,sd.S,sd.E,0.18,0.72,vm(sd.an,g.ur*0.78),g.ur*0.95);
   sl(L.th,sd.hip,sd.K);sl(L.sh,sd.K,sd.A);L.kn.position.set(sd.K[0],sd.K[1],sd.K[2]);
   mp(L.q,sd.hip,sd.K,0.1,0.82,vm(sd.kn,g.th*0.75),g.th*0.9);mp(L.h,sd.hip,sd.K,0.1,0.82,vm(sd.kn,-g.th*0.75),g.th*0.85);mp(L.c,sd.K,sd.A,0.1,0.6,vm(sd.kn,-g.sh*0.7),g.sh*1.0);
   L.ft.position.set(sd.A[0]+0.07*Math.cos(S.fp),sd.A[1]-0.045-0.07*Math.sin(S.fp),sd.A[2]);L.ft.rotation.z=-S.fp});
  var ds=ex.dyn?ex.dyn(S):[];dyn.forEach(function(d,i){if(ds[i])setPos(d.o,ds[i])});
  var pu=0.75+0.25*Math.sin(t*3.2);PRI.emissiveIntensity=0.55+0.6*pu;SEC.emissiveIntensity=0.3+0.2*pu}
 function camPos(){cam.position.set(tgt[0]+rad*Math.cos(el)*Math.sin(az),tgt[1]+rad*Math.sin(el),tgt[2]+rad*Math.cos(el)*Math.cos(az));cam.lookAt(new T.Vector3(tgt[0],tgt[1],tgt[2]))}
 cv.addEventListener('pointerdown',function(e){drag={x:e.clientX};auto=false;idle=0;try{cv.setPointerCapture(e.pointerId)}catch(x){}});
 cv.addEventListener('pointermove',function(e){if(!drag)return;az-=(e.clientX-drag.x)*0.009;drag={x:e.clientX};idle=0});
 ['pointerup','pointercancel','pointerleave'].forEach(function(n){cv.addEventListener(n,function(){drag=null})});
 function size(){if(!fw)return;var w=fw.clientWidth,h=fw.clientHeight;if(!w||!h)return;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
 window.addEventListener('resize',size);
 function loop(){if(!running)return;requestAnimationFrame(loop);if(!cv.offsetParent){if(++hid>20)detach();return}hid=0;var dt=clock.getDelta(),t=clock.elapsedTime;if(!auto){idle+=dt;if(idle>4)auto=true}if(auto)az+=dt*0.18;update(t);camPos();R.render(scene,cam)}
 function detach(){running=false;if(fw)fw.classList.remove('on3');if(cv.parentNode)cv.parentNode.removeChild(cv);fw=null}
 return{attach:function(elm,k,tempo,f){detach();if(!EX3[k])return;tp=tempoPar(tempo);fw=elm;build(k,f);elm.appendChild(cv);elm.classList.add('on3');size();clock=new T.Clock();hid=0;az=0.95;auto=true;if(!running){running=true;loop()}},detach:detach,isOn:function(elm){return fw===elm}}}
var R3=new Map(),IO3=null;
function auto3(root){var list=root.querySelectorAll('.figw[data-k]');if(!list.length||!('IntersectionObserver' in window))return;
 if(IO3)IO3.disconnect();R3=new Map();
 IO3=new IntersectionObserver(function(es){es.forEach(function(e){R3.set(e.target,e.isIntersecting?e.intersectionRatio:0)});var best=null,br=0.3;R3.forEach(function(r,el){if(r>br){br=r;best=el}});
  if(best){if(!(S3&&S3.isOn(best)))toggle3(best)}else if(S3)S3.detach()},{threshold:[0,0.25,0.5,0.75,1]});
 list.forEach(function(f){IO3.observe(f)})}
function toggle3(el){if(S3&&S3.isOn(el)){S3.detach();return}load3(function(){if(!S3)S3=init3();S3.attach(el,+el.getAttribute('data-k'),el.getAttribute('data-tp'),GENDER=='female')})}
PROCSS+='<style>.figw .cv3{position:absolute;inset:0;width:100%;height:100%;z-index:2;touch-action:pan-y;cursor:grab}.figw[data-k]{aspect-ratio:1/0.98}.figw[data-k] svg{display:none}.figw[data-k].no3d svg{display:block}.figw[data-k]:after{content:"3D";position:absolute;inset:0;display:grid;place-items:center;color:var(--m);font-size:13px;letter-spacing:.2em;z-index:0}.figw.on3:after{display:none}</style>';

var MN3={chest:'Chest',abs:'Abs',lats:'Back',traps:'Traps',delts:'Shoulders',biceps:'Biceps',triceps:'Triceps',quads:'Quadriceps',hams:'Hamstrings',glutes:'Glutes',calves:'Calves'};
function legend3(k){var x=EX3[k];if(!x)return '';var n=function(m){var a=MN3[m]||m;return I18N[LANG].sec[a]||a};return '<div class="lgd"><span><i class="m1"></i>'+tr('main')+': '+x.mus.map(n).join(', ')+'</span>'+(x.mus2&&x.mus2.length?'<span><i class="m2"></i>'+tr('also')+': '+x.mus2.map(n).join(', ')+'</span>':'')+'</div>'}

// ================= Chest photos + Malayalam steps =================
EX.push(X('Chest',"Incline Dumbbell Fly",'',"3 x 12-15","3-1-2","60 sec",["Bench at about 30 degrees, keep a slight bend in the elbows", "Open the arms wide until you feel a stretch in the upper chest", "Bring the dumbbells together above the chest without bending the elbows more"],"Going too heavy and dropping the arms too low."));
EX.push(X('Chest',"Incline Chest Press Machine",'',"3 x 10-12","2-1-2","75 sec",["Set the seat so the handles are level with the upper chest", "Keep the back and shoulder blades on the pad", "Press until the arms are almost straight, then return slowly"],"Lifting the back off the pad."));
EX.push(X('Chest',"Decline Dumbbell Press",'',"3 x 8-12","3-1-1","75 sec",["Lock the legs under the rollers, hold the dumbbells over the lower chest", "Lower slowly to the sides of the lower chest", "Press up without banging the dumbbells together"],"Letting the legs come loose or dropping the weights fast."));
EX.push(X('Chest',"Machine Chest Press",'',"3 x 10-12","2-1-2","75 sec",["Set the seat so the handles are at mid-chest", "Back on the pad, feet flat on the floor", "Press forward without locking the elbows, return slowly"],"Shoulders rolling forward."));
EX.push(X('Chest',"Low Cable Crossover",'',"3 x 12-15","2-1-2","60 sec",["Pulleys low, stand tall with a slight bend in the elbows", "Pull up and together to upper chest height", "Squeeze for 1 second, lower slowly"],"Swinging the body or shrugging the shoulders."));
EX.push(X('Chest',"Dumbbell Pullover",'',"3 x 10-12","3-1-2","60 sec",["Lie on the bench holding one dumbbell above the chest with both hands", "Lower it back behind the head with elbows slightly bent", "Stop when you feel a stretch, pull back over the chest"],"Arching the lower back or bending the elbows too much."));
EX.push(X('Chest',"Chest Dips",'',"3 x 6-12","3-1-1","90 sec",["Hold the bars, arms straight, shoulders down", "Lean slightly forward and lower until the elbows are about 90 degrees", "Press back up under control"],"Going too deep and straining the shoulders."));
var CH={"0": [["Shoulder blade പിന്നോട്ടും താഴോട്ടും വലിച്ച്, കാൽ നിലത്ത് ഉറപ്പിക്കുക", "Elbows ഏകദേശം 45 ഡിഗ്രി വെച്ച് ബാർ chest-ന്റെ നടുവിലേക്ക് താഴ്ത്തുക", "Bounce ചെയ്യാതെ മുകളിലേക്ക് push ചെയ്യുക"], "Elbows വശത്തേക്ക് വിടർത്തുന്നതും ഇടുപ്പ് പൊക്കുന്നതും.", "01-barbell-bench-press"], "5": [["Dumbbells chest-ന് മുകളിൽ പിടിച്ച് കിടക്കുക, കാൽ നിലത്ത്", "Elbows bench-ന് അല്പം താഴെ എത്തുന്നതുവരെ താഴ്ത്തുക", "മുകളിലേക്ക്, അല്പം ഉള്ളിലേക്ക് push ചെയ്യുക"], "Dumbbells വളരെ അകന്നുപോകുന്നത്.", "02-dumbbell-bench-press"], "6": [["Bench 30 ഡിഗ്രി, shoulder blade പിന്നോട്ട്", "ബാർ upper chest-ലേക്ക് നിയന്ത്രിച്ച് താഴ്ത്തുക", "Shoulders ചെവിയിലേക്ക് ഉയർത്താതെ push ചെയ്യുക"], "Bench അധികം ചരിക്കുന്നത്.", "03-incline-barbell-press"], "1": [["Bench 30 ഡിഗ്രി, chest ഉയർത്തി വെക്കുക", "Dumbbells upper chest-ന്റെ വശങ്ങളിലേക്ക് താഴ്ത്തുക", "നേരെ മുകളിലേക്ക് push ചെയ്യുക, തമ്മിൽ മുട്ടിക്കരുത്"], "Bench അധികം ചരിച്ച് shoulders പണിയെടുക്കുന്നത്.", "04-incline-dumbbell-press"], "47": [["Bench ഏകദേശം 30 ഡിഗ്രി, elbows ചെറുതായി മടക്കി വെക്കുക", "Upper chest-ൽ stretch തോന്നുന്നതുവരെ കൈ വിടർത്തുക", "Elbows കൂടുതൽ മടക്കാതെ chest-ന് മുകളിൽ ഒരുമിപ്പിക്കുക"], "ഭാരം കൂട്ടി കൈ വളരെ താഴ്ത്തുന്നത്.", "05-incline-dumbbell-fly"], "48": [["Handles upper chest-ന്റെ ഉയരത്തിൽ വരുന്നപോലെ seat വെക്കുക", "പുറവും shoulder blade-ഉം pad-ൽ തന്നെ", "കൈ ഏകദേശം നിവരുന്നതുവരെ push ചെയ്ത് പതുക്കെ തിരിച്ചുവരിക"], "പുറം pad-ൽ നിന്ന് ഉയർത്തുന്നത്.", "06-incline-chest-press"], "7": [["കാൽ roller-ൽ ഉറപ്പിക്കുക, shoulder blade പിന്നോട്ട്", "ബാർ lower chest-ലേക്ക് താഴ്ത്തുക", "Bounce ചെയ്യാതെ നേരെ push ചെയ്യുക"], "Spotter ഇല്ലാതെ നിയന്ത്രിക്കാൻ പറ്റാത്ത ഭാരം.", "07-decline-barbell-press"], "49": [["കാൽ roller-ൽ ഉറപ്പിച്ച് dumbbells lower chest-ന് മുകളിൽ പിടിക്കുക", "Lower chest-ന്റെ വശങ്ങളിലേക്ക് പതുക്കെ താഴ്ത്തുക", "തമ്മിൽ മുട്ടിക്കാതെ push ചെയ്യുക"], "കാൽ ഇളകുന്നതും ഭാരം പെട്ടെന്ന് താഴ്ത്തുന്നതും.", "08-decline-dumbbell-press"], "50": [["Handles chest-ന്റെ നടുവിൽ വരുന്നപോലെ seat വെക്കുക", "പുറം pad-ൽ, കാൽ നിലത്ത്", "Elbows lock ചെയ്യാതെ push ചെയ്ത് പതുക്കെ തിരിച്ചുവരിക"], "Shoulders മുന്നോട്ട് വരുന്നത്.", "09-machine-chest-press"], "2": [["Elbows ചെറുതായി മടക്കി, അതേ മടക്ക് നിലനിർത്തുക", "Chest-ൽ stretch തോന്നുന്നതുവരെ വിടർത്തുക", "ഒരു വലിയ മരം കെട്ടിപ്പിടിക്കുന്നപോലെ തിരിച്ചുകൊണ്ടുവരിക"], "ഭാരം കൂട്ടി അത് press ആക്കുന്നത്.", "10-dumbbell-chest-fly"], "3": [["ഒരു കാൽ അല്പം മുന്നിൽ, ചെറുതായി മുന്നോട്ട് ചായുക", "Elbows ചെറുതായി മടക്കി താഴോട്ടും ഒരുമിച്ചും വലിക്കുക", "1 സെക്കൻഡ് squeeze ചെയ്ത് പതുക്കെ തിരിച്ചുവിടുക"], "ശരീരം ആട്ടി ഭാരം വലിക്കുന്നത്.", "12-cable-crossover"], "51": [["Pulley താഴെ, നിവർന്നുനിന്ന് elbows ചെറുതായി മടക്കുക", "മുകളിലേക്കും ഒരുമിച്ചും upper chest ഉയരം വരെ വലിക്കുക", "1 സെക്കൻഡ് squeeze ചെയ്ത് പതുക്കെ താഴ്ത്തുക"], "ശരീരം ആട്ടുന്നതും shoulders പൊക്കുന്നതും.", "13-low-cable-crossover"], "4": [["കൈ shoulders-നെക്കാൾ അല്പം അകലത്തിൽ, ശരീരം നേർരേഖയിൽ", "Glutes-ഉം abs-ഉം tight, elbows ഏകദേശം 45 ഡിഗ്രി", "Chest നിലത്തിനടുത്ത് വരെ താഴ്ത്തി മുഴുവനായി push ചെയ്യുക"], "ഇടുപ്പ് തൂങ്ങുന്നതോ തല ആദ്യം താഴുന്നതോ.", "14-push-up"], "52": [["Bench-ൽ കിടന്ന് ഒരു dumbbell രണ്ട് കൈകൊണ്ട് chest-ന് മുകളിൽ പിടിക്കുക", "Elbows ചെറുതായി മടക്കി തലയ്ക്ക് പിന്നിലേക്ക് താഴ്ത്തുക", "Stretch തോന്നുമ്പോൾ തിരിച്ച് chest-ന് മുകളിലേക്ക്"], "പുറം വളയ്ക്കുന്നതും elbows അധികം മടക്കുന്നതും.", "15-dumbbell-pullover"], "53": [["Bars പിടിച്ച് കൈ നിവർത്തി, shoulders താഴ്ത്തി വെക്കുക", "അല്പം മുന്നോട്ട് ചാഞ്ഞ് elbows ഏകദേശം 90 ഡിഗ്രി വരെ താഴുക", "നിയന്ത്രിച്ച് മുകളിലേക്ക് push ചെയ്യുക"], "അധികം താഴ്ന്ന് shoulders-ന് സമ്മർദ്ദം കൊടുക്കുന്നത്.", "16-chest-dips"]};
Object.keys(CH).forEach(function(k){var e=EX[k];e.ml=CH[k][0];e.mlbad=CH[k][1];e.img=CH[k][2]+'.jpg'});
EX[8].img='11-pec-deck-fly.jpg';
EX[8].ml=["Handles chest ഉയരത്തിൽ വരുന്നപോലെ seat വെക്കുക, പുറം pad-ൽ","Elbows ചെറുതായി മടക്കി കൈകൾ മുന്നിൽ ഒരുമിപ്പിക്കുക","1 സെക്കൻഡ് നിർത്തി, chest-ൽ stretch തോന്നുന്നതുവരെ പതുക്കെ തുറക്കുക"];
EX[8].mlbad='ഭാരം ഇടിച്ചുവീഴുന്നതും shoulders മുന്നോട്ട് വരുന്നതും.';
// ================= All photo exercises =================
EX[10].img="01-lat-pulldown.jpg";
EX.push(X("Back","Close-Grip Lat Pulldown",'','3 x 10-12','2-1-2','60 sec',["Sit tall, hold the close handle", "Pull to the upper chest, elbows close", "Return slowly to straight arms"],"Leaning far back."));
EX[54].img="02-close-grip-lat-pulldown.jpg";
EX.push(X("Back","Assisted Pull-up",'','3 x 10-12','2-1-2','60 sec',["Set the help weight, knees on the pad", "Pull the chest toward the bar", "Lower slowly to straight arms"],"Using half reps."));
EX[55].img="03-assisted-pull-up.jpg";
EX[12].img="04-seated-cable-row.jpg";
EX[13].img="05-barbell-bent-over-row.jpg";
EX[14].img="06-one-arm-dumbbell-row.jpg";
EX.push(X("Back","T-Bar Row",'','3 x 10-12','2-1-2','60 sec',["Hinge at the hips, back flat", "Pull the handle toward the lower chest", "Lower with control"],"Rounding the back."));
EX[56].img="07-t-bar-row.jpg";
EX.push(X("Back","Machine Row",'','3 x 10-12','2-1-2','60 sec',["Chest on the pad, feet firm", "Pull the handles back, squeeze the shoulder blades", "Return slowly"],"Lifting the chest off the pad."));
EX[57].img="08-machine-row.jpg";
EX.push(X("Back","Straight-Arm Pulldown",'','3 x 10-12','2-1-2','60 sec',["Hinge slightly, arms almost straight", "Pull the bar down to the thighs", "Raise slowly to head height"],"Bending the elbows."));
EX[58].img="09-straight-arm-pulldown.jpg";
EX[15].img="10-barbell-deadlift.jpg";
EX.push(X("Back","Back Extension",'','3 x 10-12','2-1-2','60 sec',["Hips on the pad, ankles locked", "Bend at the hips with a flat back", "Raise until the body is straight"],"Arching backwards at the top."));
EX[59].img="11-back-extension.jpg";
EX[23].img="01-barbell-curl.jpg";
EX[24].img="02-dumbbell-curl.jpg";
EX[25].img="03-hammer-curl.jpg";
EX.push(X("Arms","Concentration Curl",'','3 x 10-12','2-1-2','60 sec',["Sit, elbow against the inner thigh", "Curl the dumbbell up", "Lower slowly"],"Moving the upper arm."));
EX[60].img="04-concentration-curl.jpg";
EX[26].img="05-ez-bar-preacher-curl.jpg";
EX.push(X("Arms","Machine Preacher Curl",'','3 x 10-12','2-1-2','60 sec',["Upper arms flat on the pad", "Curl and squeeze", "Lower slowly, almost straight"],"Lifting the elbows."));
EX[61].img="06-machine-preacher-curl.jpg";
EX.push(X("Arms","Standing Machine Curl",'','3 x 10-12','2-1-2','60 sec',["Stand tall, elbows on the pad", "Curl the handles up", "Lower with control"],"Swinging the body."));
EX[62].img="07-standing-machine-curl.jpg";
EX.push(X("Arms","Cable Curl",'','3 x 10-12','2-1-2','60 sec',["Elbows by the sides", "Curl the bar up", "Lower slowly"],"Leaning back."));
EX[63].img="08-cable-curl.jpg";
EX.push(X("Arms","Cable Rope Curl",'','3 x 10-12','2-1-2','60 sec',["Palms facing each other", "Curl the rope up", "Lower slowly"],"Elbows moving forward."));
EX[64].img="09-cable-rope-curl.jpg";
EX.push(X("Arms","Overhead Cable Extension",'','3 x 10-12','2-1-2','60 sec',["Face away, rope behind the head", "Extend the arms forward and up", "Return slowly"],"Elbows flaring out."));
EX[65].img="01-overhead-cable-extension.jpg";
EX[28].img="02-overhead-dumbbell-extension.jpg";
EX.push(X("Arms","Skull Crusher",'','3 x 10-12','2-1-2','60 sec',["Lie flat, arms over the chest", "Bend the elbows, lower toward the forehead", "Extend again"],"Moving the upper arms."));
EX[66].img="03-skull-crusher.jpg";
EX.push(X("Arms","Lying Dumbbell Extension",'','3 x 10-12','2-1-2','60 sec',["Lie flat, palms facing each other", "Lower beside the head", "Extend without moving the upper arms"],"Going too heavy."));
EX[67].img="04-lying-dumbbell-extension.jpg";
EX.push(X("Arms","Triceps Dip Machine",'','3 x 10-12','2-1-2','60 sec',["Sit tall, hold the handles", "Press down until almost straight", "Return slowly"],"Shrugging the shoulders."));
EX[68].img="05-triceps-dip-machine.jpg";
EX.push(X("Arms","Bench Dip",'','3 x 10-12','2-1-2','60 sec',["Hands on the bench edge behind you", "Lower until elbows are about 90 degrees", "Press up"],"Going too deep."));
EX[69].img="06-bench-dip.jpg";
EX.push(X("Legs","Smith Machine Squat",'','3 x 10-12','2-1-2','60 sec',["Bar on the upper back, feet slightly forward", "Squat down with chest up", "Press up through the feet"],"Knees caving in."));
EX[70].img="01-smith-machine-squat.jpg";
EX[31].img="02-goblet-squat.jpg";
EX.push(X("Legs","Squat Machine",'','3 x 10-12','2-1-2','60 sec',["Shoulders under the pads, back on support", "Lower under control", "Drive up without locking knees"],"Heels lifting."));
EX[71].img="03-squat-machine.jpg";
EX.push(X("Legs","Hack Squat",'','3 x 10-12','2-1-2','60 sec',["Back flat on the pad", "Lower to about 90 degrees", "Press up smoothly"],"Locking the knees."));
EX[72].img="04-hack-squat.jpg";
EX[32].img="05-leg-press.jpg";
EX[36].img="06-leg-extension.jpg";
EX[33].img="07-dumbbell-lunge.jpg";
EX[34].img="08-bulgarian-split-squat.jpg";
EX[35].img="09-romanian-deadlift.jpg";
EX[37].img="10-lying-leg-curl.jpg";
EX[38].img="11-barbell-hip-thrust.jpg";
EX.push(X("Legs","Hip Abduction Machine",'','3 x 10-12','2-1-2','60 sec',["Sit back, pads outside the knees", "Push the legs apart", "Return slowly"],"Using momentum."));
EX[73].img="12-hip-abduction-machine.jpg";
EX.push(X("Legs","Hip Adduction Machine",'','3 x 10-12','2-1-2','60 sec',["Sit back, pads inside the knees", "Squeeze the legs together", "Open slowly"],"Letting the weight drop."));
EX[74].img="13-hip-adduction-machine.jpg";
EX[40].img="14-standing-calf-raise.jpg";
EX.push(X("Legs","Seated Calf Raise",'','3 x 10-12','2-1-2','60 sec',["Balls of the feet on the step, pad on thighs", "Raise the heels high", "Lower to a full stretch"],"Bouncing."));
EX[75].img="15-seated-calf-raise.jpg";
EX[17].img="01-dumbbell-shoulder-press.jpg";
EX[16].img="02-barbell-overhead-press.jpg";
EX.push(X("Shoulders","Machine Shoulder Press",'','3 x 10-12','2-1-2','60 sec',["Back on the pad, handles at shoulder level", "Press up without locking", "Lower slowly"],"Arching the back."));
EX[76].img="03-machine-shoulder-press.jpg";
EX.push(X("Shoulders","Smith Machine Shoulder Press",'','3 x 10-12','2-1-2','60 sec',["Sit under the bar, hands wider than shoulders", "Press straight up", "Lower to chin level"],"Leaning back hard."));
EX[77].img="04-smith-machine-shoulder-press.jpg";
EX[19].img="05-dumbbell-lateral-raise.jpg";
EX.push(X("Shoulders","Cable Lateral Raise",'','3 x 10-12','2-1-2','60 sec',["Stand side-on to the low pulley", "Raise the far arm to shoulder height", "Lower slowly"],"Shrugging."));
EX[78].img="06-cable-lateral-raise.jpg";
EX[20].img="07-dumbbell-front-raise.jpg";
EX.push(X("Shoulders","Cable Front Raise",'','3 x 10-12','2-1-2','60 sec',["Back to the low pulley", "Raise forward to shoulder height", "Lower slowly"],"Swinging."));
EX[79].img="08-cable-front-raise.jpg";
EX.push(X("Shoulders","Upright Row",'','3 x 10-12','2-1-2','60 sec',["Hold the bar close to the body", "Pull up to lower chest, elbows leading", "Lower slowly"],"Pulling too high."));
EX[80].img="09-upright-row.jpg";
EX.push(X("Shoulders","Reverse Pec Deck Fly",'','3 x 10-12','2-1-2','60 sec',["Chest on the pad", "Open the arms back and wide", "Return slowly"],"Shrugging the shoulders."));
EX[81].img="10-reverse-pec-deck-fly.jpg";
EX.push(X("Shoulders","Bent-over Reverse Fly",'','3 x 10-12','2-1-2','60 sec',["Hinge forward, back flat", "Raise the dumbbells out to the sides", "Lower slowly"],"Swinging the body."));
EX[82].img="11-bent-over-reverse-fly.jpg";
EX[21].img="12-face-pull.jpg";
EX[22].img="13-dumbbell-shrug.jpg";
EX.push(X("Shoulders","Barbell Shrug",'','3 x 10-12','2-1-2','60 sec',["Stand tall, arms straight", "Lift the shoulders straight up", "Lower slowly"],"Rolling the shoulders."));
EX[83].img="14-barbell-shrug.jpg";
EX.push(X("Abs","Cable Crunch",'','3 x 10-12','2-1-2','60 sec',["Kneel, rope beside the head", "Curl the ribs toward the hips", "Return slowly"],"Pulling with the arms."));
EX[84].img="abs-01-cable-crunch.jpg";
EX.push(X("Abs","Ab Crunch Machine",'','3 x 10-12','2-1-2','60 sec',["Sit, hold the handles", "Curl down using the abs", "Return slowly"],"Pulling with the arms."));
EX[85].img="abs-02-ab-crunch-machine.jpg";
EX.push(X("Abs","Decline Sit-up",'','3 x 10-12','2-1-2','60 sec',["Lock the legs", "Sit up with control", "Lower slowly"],"Jerking the body."));
EX[86].img="abs-03-decline-sit-up.jpg";
EX.push(X("Abs","Decline Bench Crunch",'','3 x 10-12','2-1-2','60 sec',["Lie on the bench, hold the handles", "Curl the upper body up", "Lower slowly"],"Pulling the neck."));
EX[87].img="abs-04-decline-bench-crunch.jpg";
EX[45].img="abs-05-plank.jpg";
EX.push(X("Obliques","Seated Barbell Twist",'','3 x 10-12','2-1-2','60 sec',["Sit tall, bar on the upper back", "Turn the whole upper body, hips still", "Return and switch sides"],"Twisting only the head or going fast."));
EX[88].img="obliques-01-seated-barbell-twist.jpg";
EX.push(X("Obliques","Dumbbell Side Bend",'','3 x 10-12','2-1-2','60 sec',["Dumbbell in one hand", "Bend to the dumbbell side, then stand up", "Do both sides"],"Bending forward."));
EX[89].img="obliques-02-dumbbell-side-bend.jpg";
EX.push(X("Obliques","Standing Cable Twist",'','3 x 10-12','2-1-2','60 sec',["Side-on to the pulley, arms straight", "Rotate the body away", "Return slowly"],"Using only the arms."));
EX[90].img="obliques-03-standing-cable-twist.jpg";
EX.push(X("Obliques","Roman Chair Side Bend",'','3 x 10-12','2-1-2','60 sec',["Hip on the pad, feet locked", "Lower sideways with control", "Lift back up, then switch sides"],"Twisting the body."));
EX[91].img="obliques-04-roman-chair-side-bend.jpg";
EX[26].n='EZ-Bar Preacher Curl';
EX.push(X("Arms","Triceps Cable Pushdown",'','3 x 10-15','2-1-2','60 sec',["Stand tall, elbows tucked to your sides, hold the bar at chest height", "Push the bar down until the arms are straight", "Return slowly without moving the elbows"],"Leaning over the bar or letting the elbows drift forward."));
EX[EX.length-1].img="triceps-cable-pushdown.jpg";
EX.push(X("Arms","Triceps Rope Pushdown",'','3 x 10-15','2-1-2','60 sec',["Stand tall, elbows tucked in, hold the rope with both hands", "Push down and spread the rope apart at the bottom", "Return slowly, keep the elbows still"],"Swinging the body or flaring the elbows."));
EX[EX.length-1].img="triceps-rope-pushdown.jpg";
EX.push(X("Abs","Captain's Chair Leg Raise",'','3 x 10-15','2-1-2','60 sec',["Back against the pad, forearms on the arm rests, hold the handles", "Raise the legs in front of you until about hip height", "Lower slowly without swinging"],"Swinging the body or using momentum."));
EX[EX.length-1].img="abs-06-captains-chair-leg-raise.jpg";
EX.push(X("Abs","Decline Bench Leg Raise",'','3 x 10-15','2-1-2','60 sec',["Lie on the decline bench and hold the bench behind your head", "Pull the knees in toward the chest", "Lower the legs slowly without arching the lower back"],"Swinging the legs or arching the back."));
EX[EX.length-1].img="abs-07-decline-bench-leg-raise.jpg";
EX.push(X("Forearms","Reverse Barbell Curl",'','3 x 10-12','2-1-2','60 sec',["Stand tall, hold the bar with an overhand grip, hands shoulder width", "Curl the bar up, keep the elbows at your sides", "Lower slowly with the wrists straight"],"Swinging the body or letting the wrists bend back."));
EX[EX.length-1].img="forearm-01-reverse-barbell-curl.jpg";
EX.push(X("Forearms","Wrist Curl Machine",'','3 x 12-15','2-1-2','60 sec',["Rest the forearms on the pad and hold the handle", "Curl the wrists up using only the forearms", "Lower slowly until you feel a stretch"],"Lifting the elbows off the pad or using the shoulders."));
EX[EX.length-1].img="forearm-02-wrist-curl-machine.jpg";
EX.forEach(function(e){if(!e.img)e.hide=1});
I18N.ml.sec.Obliques='Obliques';I18N.ar.sec.Obliques='البطن الجانبي';I18N.ml.sec.Forearms='കൈത്തണ്ട';I18N.ar.sec.Forearms='الساعد';
