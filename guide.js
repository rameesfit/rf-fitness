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
 days:['ഞായർ','തിങ്കൾ','ചൊവ്വ','ബുധൻ','വ്യാഴം','വെള്ളി','ശനി'],sec:{Chest:'നെഞ്ച്',Back:'പുറം',Shoulders:'തോൾ',Arms:'കൈകൾ',Legs:'കാലുകൾ',Abs:'വയർ',Biceps:'ബൈസെപ്സ്',Triceps:'ട്രൈസെപ്സ്',Core:'കോർ',Cardio:'കാർഡിയോ','Shoulders - Front':'തോൾ - മുൻവശം','Shoulders - Side':'തോൾ - വശം','Shoulders - Rear':'തോൾ - പിൻവശം',Traps:'ട്രാപ്സ്',Quadriceps:'തുടയുടെ മുൻഭാഗം',Hamstrings:'തുടയുടെ പിൻഭാഗം',Glutes:'ഗ്ലൂട്ട്സ്',Calves:'കാഫ്',Forearms:'മുൻകൈ',Other:'മറ്റുള്ളവ'},sc:'സെക്കൻഡ്',mn:'മിനിറ്റ്'},
ar:{main:'العضلة الرئيسية',also:'عضلات مساندة',sr:'المجموعات x التكرارات',tempo:'الإيقاع',rest:'الراحة',avoid:'تجنّب',restDay:'يوم راحة',restMsg:'يوم راحة. استرخِ واستعد نشاطك.',today:'اليوم',legend:'الإيقاع = ثواني النزول - التوقف في الأسفل - الرفع.',nop:'لم يضف المدرب خطة بعد.',
 days:['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'],sec:{Chest:'الصدر',Back:'الظهر',Shoulders:'الأكتاف',Arms:'الذراعان',Legs:'الساقان',Abs:'البطن',Biceps:'البايسبس',Triceps:'الترايسبس',Core:'الجذع',Cardio:'الكارديو','Shoulders - Front':'الأكتاف - أمامي','Shoulders - Side':'الأكتاف - جانبي','Shoulders - Rear':'الأكتاف - خلفي',Traps:'الترابيس',Quadriceps:'الفخذ الأمامي',Hamstrings:'الفخذ الخلفي',Glutes:'الأرداف',Calves:'السمانة',Forearms:'الساعدان',Other:'أخرى'},sc:'ثانية',mn:'دقيقة'}};
var LANG='en';
function setLang(l){LANG=I18N[l]?l:'en'}
function tr(k){return I18N[LANG][k]}
function lu(x){return String(x).replace(/\bsec(onds?)?\b/gi,tr('sc')).replace(/\bmins?(utes?)?\b/gi,tr('mn'))}
function rpE(x){return String(x==null?'':x).replace(/[&<>"]/g,'')}
function nh(x){return String(x).replace(/-/g,'\u2011')}
function rpStats(sr,tp,rs){return '<div class="st"><div><small>'+tr('sr')+'</small><b>'+nh(lu(rpE(sr)))+'</b></div><div><small>'+tr('tempo')+'</small><b>'+nh(rpE(tp))+'</b></div><div><small>'+tr('rest')+'</small><b>'+lu(rpE(rs))+'</b></div></div>'}
function rpCard(i,n,name,media,t,cuesHtml,bad,tag){return '<div class="c ex" style="white-space:normal;--i:'+Math.min(n,8)+'"><div class="eh"><span class="nb">'+(i+1)+'</span><b>'+name+'</b>'+(tag?'<span class="tg">'+rpE(tag)+'</span>':'')+'</div>'+media+rpStats(t.sr,t.tempo,t.rest)+cuesHtml+(bad?'<div class="bad"><b>'+tr('avoid')+':</b> '+bad+'</div>':'')+'</div>'}

var RPCSS='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="rfg" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="200" y2="118"><stop offset="0" style="stop-color:var(--g1)"/><stop offset="1" style="stop-color:var(--g2)"/></linearGradient></defs></svg><style>'+
':root{--g1:#B3263F;--g2:#6E1020}@media(prefers-color-scheme:dark){:root{--g1:#F6DC96;--g2:#C2953A}}'+
'.fig{width:100%;max-width:320px;display:block;margin:0 auto;color:var(--ink);filter:drop-shadow(0 8px 10px rgba(0,0,0,.35))}.fig line,.fig path,.fig rect{stroke:currentColor;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;fill:none}.fig .h{fill:currentColor;stroke:none}.fig .eq{stroke:url(#rfg);fill:url(#rfg)}.fig .o{fill:none}'+
'.cue{list-style:none;counter-reset:q;padding:0;margin:10px 0 4px}.cue li{counter-increment:q;position:relative;padding-inline-start:38px;margin:12px 0;line-height:1.55}.cue li:before{content:counter(q);position:absolute;inset-inline-start:0;top:1px;width:26px;height:26px;border-radius:50%;border:1.5px solid var(--a);color:var(--a);font:400 16px/23px "Bebas Neue",sans-serif;text-align:center}'+
'.bad{margin-top:14px;padding:10px 14px;border-radius:12px;background:rgba(210,70,60,.1);border:1px solid rgba(210,70,60,.35);font-size:15px;line-height:1.5}.bad b{display:block;color:#E0574F;text-transform:uppercase;letter-spacing:.1em;font-size:12px}'+
'details.dy{margin:12px 0}details.dy>summary{list-style:none;cursor:pointer;background:linear-gradient(180deg,var(--s),var(--bg));border:1px solid var(--l);border-radius:16px;padding:16px 18px;font-weight:700;font-size:19px;display:flex;justify-content:space-between;align-items:center;gap:10px;transition:border-color .25s,box-shadow .25s}details.dy>summary::-webkit-details-marker{display:none}details.dy>summary:after{content:"+";color:var(--a);font-size:28px;line-height:1;transition:transform .3s}details.dy[open]>summary:after{transform:rotate(135deg)}details.dy[open]>summary{border-color:var(--a);box-shadow:0 8px 28px var(--glow)}'+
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
function renderPlan(id,plan){var el=document.getElementById(id);if(!el)return;
  var h=plan.length?'<p class="m">'+tr('legend')+'</p>':'<p class="m">'+tr('nop')+'</p>';
  plan.forEach(function(d){var di=DN.indexOf(d.day),tdy=(d.day==DN[new Date().getDay()]);
    var sn=function(x){return I18N[LANG].sec[x]||x};var sl=[];(d.items||[]).forEach(function(t){if(t.sec&&sl.indexOf(t.sec)<0)sl.push(t.sec)});
    var lb=d.rest?tr('restDay'):(d.title||sl.map(sn).join(' + '));
    h+='<details class="dy"'+(tdy?' open':'')+'><summary><span>'+rpE(di>=0?tr('days')[di]:d.day)+(tdy?'<em class="td">'+tr('today')+'</em>':'')+(lb?'<br><span class="dsub">'+rpE(lb)+'</span>':'')+'</span></summary><div class="dyb">';
    if(d.rest){h+='<div class="c" style="white-space:normal">'+tr('restMsg')+'</div></div></details>';return}
    var cs=null,cn=0,n=0;
    (d.items||[]).forEach(function(t){var sc=t.sec||'';if(sc!==cs){cs=sc;cn=0;if(sc)h+='<div class="sh">'+rpE(sn(sc))+'</div>'}var i=cn++,k=n++;
      if(t.db){var ok=function(p){return /^[\w\-.\/() %]+$/.test(String(p||''))};
        var im=(t.im||[]).filter(ok).map(function(p){return '<img draggable="false" alt="'+rpE(t.nm)+'" src="'+DBURL+'exercises/'+encodeURI(p)+'">'}).join('');
        h+=rpCard(i,k,rpE(t.nm),'<div class="figw">'+PHCSS+'<div class="ph">'+im+'</div></div>',t,(t.ins&&t.ins.length?'<ol class="cue">'+t.ins.map(function(x){return '<li>'+rpE(x)+'</li>'}).join('')+'</ol>':''),'',sn(t.sec||''));return}
      var e=EX[t.k];if(!e)return;var pro=proSvg(t.k,GENDER,t.tempo||e.tempo);
      h+=rpCard(i,k,e.n,'<div class="figw"'+(pro&&CF3[t.k]?' data-k="'+t.k+'" data-tp="'+rpE(t.tempo||e.tempo)+'"':'')+'>'+'<svg class="fig" viewBox="0 0 200 '+(pro?180:118)+'" role="img" aria-label="'+e.n+' animation">'+(pro||e.svg)+'</svg></div>'+(pro?proLegend(t.k):''),t,'<ol class="cue">'+e.cues.map(function(c){return '<li>'+c+'</li>'}).join('')+'</ol>',e.bad,sn(t.sec||''))});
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

// ================= 3D mannequin (three.js, loaded on demand). One shared canvas, tap "3D" on a figure =================
var CF3={0:{eq:'bar',phi:0},1:{eq:'db',phi:-0.52},5:{eq:'db',phi:0},6:{eq:'bar',phi:-0.52},7:{eq:'bar',phi:0.3}};
var S3=null,S3cbs=null;
function load3(cb){if(window.THREE){cb();return}if(S3cbs){S3cbs.push(cb);return}S3cbs=[cb];var sc=document.createElement('script');sc.src='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';sc.onload=function(){var c=S3cbs;S3cbs=null;c.forEach(function(f){f()})};sc.onerror=function(){S3cbs=null;document.querySelectorAll('.figw[data-k]').forEach(function(f){f.classList.add('no3d')})};document.head.appendChild(sc)}
function init3(){var T=THREE,cv=document.createElement('canvas');cv.className='cv3';
 var R=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true});R.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
 var scene=new T.Scene(),cam=new T.PerspectiveCamera(36,1,0.1,50);
 scene.add(new T.HemisphereLight(0xffffff,0x2a2024,0.8));var key=new T.DirectionalLight(0xfff1dd,0.95);key.position.set(1.5,3,2);scene.add(key);var rim=new T.DirectionalLight(0xffc15a,0.9);rim.position.set(-2,1.5,-2);scene.add(rim);
 var V=function(x,y,z){return new T.Vector3(x,y,z)},Y=V(0,1,0);
 function mat(c,e,ei,r,m){return new T.MeshStandardMaterial({color:c,emissive:e||0,emissiveIntensity:ei||0,roughness:r==null?0.55:r,metalness:m||0})}
 var SKIN=mat(0x84726f,0,0,0.6),GOLD=mat(0xE8B54A,0x9a6200,0.9,0.4),GOLD2=mat(0xF2CD7A,0x6b4300,0.5,0.45),TRI=mat(0xA5805A,0x4a2c00,0.4,0.5),HAIR=mat(0x1d1517),DARK=mat(0x2c2326,0,0,0.5),TOP=mat(0x8a1f33,0x2a0008,0.3,0.5),CHROME=mat(0xd5d9de,0,0,0.25,0.6),PLATE=mat(0x2b2b30,0,0,0.45,0.4),BENCH=mat(0x3a2e30,0,0,0.7),FLOOR=mat(0x1a1315,0,0,0.9),RED=mat(0xE5383B,0xE5383B,0.8,0.5),ABS=mat(0x927f7c,0,0,0.6);
 function ell(g,m,x,y,z,sx,sy,sz){var o=new T.Mesh(new T.SphereGeometry(1,24,16),m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);g.add(o);return o}
 function cyl(g,m,r1,r2){var o=new T.Mesh(new T.CylinderGeometry(r2,r1,1,16,1),m);g.add(o);return o}
 function box(g,m,w,h,d,x,y,z){var o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);g.add(o);return o}
 function setLimb(o,a,b){var d=b.clone().sub(a),l=d.length()||0.0001;o.position.copy(a).add(b).multiplyScalar(0.5);o.scale.set(1,l,1);o.quaternion.setFromUnitVectors(Y,d.normalize())}
 function lerp3(a,b,t){return a.clone().add(b.clone().sub(a).multiplyScalar(t))}
 function ik(S,H,L1,L2,pole){var u=H.clone().sub(S),d=u.length(),mx=L1+L2-0.002;if(d>mx){d=mx;u.setLength(d)}if(d<0.05){d=0.05;u.setLength(d)}u.normalize();var a=(L1*L1-L2*L2+d*d)/(2*d),h=Math.sqrt(Math.max(L1*L1-a*a,0)),n=pole.clone().sub(u.clone().multiplyScalar(pole.dot(u))).normalize();return{e:S.clone().add(u.clone().multiplyScalar(a)).add(n.multiplyScalar(h)),h:S.clone().add(u.clone().multiplyScalar(d))}}
 var GEO={m:{rib:[0.29,0.14,0.225],belly:[0.2,0.11,0.17],pel:[0.15,0.1,0.2],shZ:0.235,pec:[0.13,0.055,0.115],pz:0.115,ur:0.052,fr:0.042,dr:0.075,gb:0.2,gt:0.14,hip:0.1},f:{rib:[0.26,0.125,0.19],belly:[0.2,0.1,0.14],pel:[0.16,0.105,0.22],shZ:0.2,pec:[0.12,0.05,0.1],pz:0.1,ur:0.042,fr:0.034,dr:0.06,gb:0.18,gt:0.12,hip:0.115}};
 var P0=V(0.24,-0.02,0),SH=V(-0.3,0.03,0);
 function W(p,ph){var dx=p.x-P0.x,dy=p.y-P0.y,c=Math.cos(ph),s=Math.sin(ph);return V(P0.x+dx*c-dy*s,P0.y+dx*s+dy*c,p.z)}
 function ease(t){return t<0.5?2*t*t:1-Math.pow(-2*t+2,2)/2}
 var fl=new T.Mesh(new T.CircleGeometry(1.7,48),FLOOR);fl.rotation.x=-Math.PI/2;fl.position.y=-0.56;scene.add(fl);
 var world=null,st=null,fw=null,tp=[3,1,1],az=0.95,el=0.38,rad=2.35,auto=true,idle=0,drag=null,running=false,clock=new T.Clock(),hid=0;
 function build(k,fem){var C=CF3[k],ph=C.phi,G=fem?GEO.f:GEO.m;if(world)scene.remove(world);var g=new T.Group(),tg=new T.Group();tg.position.copy(P0);tg.rotation.z=ph;g.add(tg);
  var L=function(m,x,y,z,sx,sy,sz){return ell(tg,m,x-P0.x,y-P0.y,z,sx,sy,sz)},O=function(x,y,z){return V(x-P0.x,y-P0.y,z)};
  L(SKIN,-0.17,0,0,G.rib[0],G.rib[1],G.rib[2]);L(SKIN,0.12,-0.005,0,G.belly[0],G.belly[1],G.belly[2]);L(SKIN,0.27,-0.01,0,G.pel[0],G.pel[1],G.pel[2]);
  var nk=cyl(tg,SKIN,0.05,0.045);setLimb(nk,O(-0.4,0,0),O(-0.5,0,0));L(SKIN,-0.57,0,0,0.098,0.095,0.092);
  var hc=new T.Mesh(new T.SphereGeometry(0.1,20,12,0,Math.PI*2,0,Math.PI*0.55),HAIR);hc.position.copy(O(-0.575,0.012,0));hc.rotation.z=0.5;tg.add(hc);if(fem)L(HAIR,-0.66,-0.03,0,0.05,0.06,0.04);
  var pecs=[-1,1].map(function(sd){return L(GOLD,-0.2,G.rib[1]*0.62,sd*G.pz,G.pec[0],G.pec[1],G.pec[2])});
  if(fem)L(TOP,-0.12,0.05,0,0.085,0.068,G.rib[2]*0.9);else for(var r=0;r<3;r++)[-1,1].forEach(function(sd){L(ABS,r*0.065,G.belly[1]*0.92,sd*0.032,0.03,0.02,0.027)});
  [-1,1].forEach(function(sd){var hz=G.hip,th=cyl(g,SKIN,0.075,0.055),sh=cyl(g,SKIN,0.055,0.04);setLimb(th,V(0.24,-0.02,sd*hz),V(0.6,0.04,sd*(hz+0.05)));setLimb(sh,V(0.6,0.04,sd*(hz+0.05)),V(0.7,-0.5,sd*(hz+0.06)));ell(g,SKIN,0.6,0.04,sd*(hz+0.05),0.058,0.058,0.058);ell(g,DARK,0.73,-0.525,sd*(hz+0.06),0.11,0.03,0.05)});
  var pad=box(g,BENCH,0.8,0.07,0.34,0,0,0);var pc=W(V(P0.x-0.38,P0.y-0.15,0),ph);pad.position.set(pc.x,pc.y,0);pad.rotation.z=ph;
  box(g,BENCH,0.45,0.07,0.34,0.4,-0.17,0);box(g,BENCH,0.06,0.4,0.3,0.52,-0.37,0);box(g,BENCH,0.06,0.4,0.3,0.02,-0.37,0);
  [-1,1].forEach(function(sd){box(g,DARK,0.05,1.0,0.05,-0.5,-0.06,sd*0.5)});
  var bar=null,plates=[],dbs=[];
  if(C.eq=='bar'){bar=new T.Mesh(new T.CylinderGeometry(0.014,0.014,1.6,14),CHROME);bar.rotation.x=Math.PI/2;g.add(bar);[-1,1].forEach(function(sd){[0.6,0.66].forEach(function(z){var p=new T.Mesh(new T.CylinderGeometry(0.12,0.12,0.04,28),PLATE);p.rotation.x=Math.PI/2;g.add(p);plates.push({m:p,z:sd*z})})})}
  var arms=[-1,1].map(function(sd){var A={sd:sd,S:W(V(SH.x,SH.y,sd*G.shZ),ph)};A.up=cyl(g,SKIN,G.ur,G.ur*0.82);A.fo=cyl(g,SKIN,G.fr*1.15,G.fr*0.8);A.tri=cyl(g,TRI,G.ur*1.12,G.ur);A.el=ell(g,SKIN,0,0,0,G.ur*0.78,G.ur*0.78,G.ur*0.78);A.hand=ell(g,SKIN,0,0,0,0.045,0.04,0.045);
   ell(tg,GOLD2,SH.x-P0.x,SH.y+0.01-P0.y,sd*G.shZ,G.dr,G.dr*0.95,G.dr);
   if(C.eq=='db'){var h=cyl(g,CHROME,0.014,0.014);var a=ell(g,PLATE,0,0,0,0.03,0.05,0.05),b=ell(g,PLATE,0,0,0,0.03,0.05,0.05);A.db={h:h,a:a,b:b}}return A});
  var arrow=new T.Group(),sh=new T.Mesh(new T.CylinderGeometry(0.012,0.012,0.26,10),RED),hd=new T.Mesh(new T.ConeGeometry(0.035,0.08,14),RED);hd.position.y=0.17;arrow.add(sh);arrow.add(hd);g.add(arrow);
  world=g;scene.add(g);var n=V(-Math.sin(ph),Math.cos(ph),0),c0=W(V(-0.2,0.16,0),ph);var B=V(c0.x+n.x*0.07,c0.y+n.y*0.07,0);
  st={C:C,G:G,ph:ph,arms:arms,bar:bar,plates:plates,pecs:pecs,arrow:arrow,B:B,Tp:V(B.x,B.y+0.38,0)}}
 function lift(t){var a=tp[0],b=tp[1],c=tp[2],Tt=a+b+c,p=t%Tt;if(p<a)return 1-ease(p/a);if(p<a+b)return 0;return ease((p-a-b)/c)}
 function update(t){if(!st)return;var u=lift(t),G=st.G,pos=lerp3(st.B,st.Tp,u);
  if(st.bar){st.bar.position.set(pos.x,pos.y,0);st.plates.forEach(function(p){p.m.position.set(pos.x,pos.y,p.z)})}
  st.arms.forEach(function(A){var gz=st.C.eq=='bar'?(fw&&G===GEO.f?0.27:0.3):(G.gb+(G.gt-G.gb)*u),H=V(pos.x,pos.y,A.sd*gz),r=ik(A.S,H,0.3,0.27,V(0,-0.55,A.sd*0.85));
   setLimb(A.up,A.S,r.e);setLimb(A.fo,r.e,r.h);setLimb(A.tri,lerp3(A.S,r.e,0.28),lerp3(A.S,r.e,0.82));A.el.position.copy(r.e);A.hand.position.copy(r.h);
   if(A.db){var l=V(r.h.x,r.h.y,r.h.z-0.07),m=V(r.h.x,r.h.y,r.h.z+0.07);setLimb(A.db.h,l,m);A.db.a.position.set(r.h.x,r.h.y,r.h.z-0.08);A.db.b.position.set(r.h.x,r.h.y,r.h.z+0.08)}});
  var pulse=0.75+0.25*Math.sin(t*3.2);GOLD.emissiveIntensity=0.55+0.6*pulse;GOLD2.emissiveIntensity=0.3+0.3*pulse;
  st.arrow.position.set(st.B.x,(st.B.y+st.Tp.y)/2+0.03*Math.sin(t*4),0.93);st.arrow.scale.y=1+0.08*Math.sin(t*4)}
 function cameraPos(){var tx=0.04,ty=0.1;cam.position.set(tx+rad*Math.cos(el)*Math.sin(az),ty+rad*Math.sin(el),rad*Math.cos(el)*Math.cos(az));cam.lookAt(V(tx,ty,0))}
 cv.addEventListener('pointerdown',function(e){drag={x:e.clientX};auto=false;idle=0;try{cv.setPointerCapture(e.pointerId)}catch(x){}});
 cv.addEventListener('pointermove',function(e){if(!drag)return;az-=(e.clientX-drag.x)*0.009;drag={x:e.clientX};idle=0});
 ['pointerup','pointercancel','pointerleave'].forEach(function(n){cv.addEventListener(n,function(){drag=null})});
 function size(){if(!fw)return;var w=fw.clientWidth,h=fw.clientHeight;if(!w||!h)return;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
 window.addEventListener('resize',size);
 function loop(){if(!running)return;requestAnimationFrame(loop);if(!cv.offsetParent){if(++hid>20)detach();return}hid=0;
  var dt=clock.getDelta(),t=clock.elapsedTime;if(!auto){idle+=dt;if(idle>4)auto=true}if(auto)az+=dt*0.18;update(t);cameraPos();R.render(scene,cam)}
 function detach(){running=false;if(fw){fw.classList.remove('on3');var b=fw.querySelector('.b3');if(b)b.textContent='3D'}if(cv.parentNode)cv.parentNode.removeChild(cv);fw=null}
 return{attach:function(el,k,tempo,fem){detach();var m=/(\d+)\s*-\s*(\d+)\s*-\s*(\d+)/.exec(tempo||'');tp=m?[+m[1]||1,+m[2],+m[3]||1]:[3,1,1];fw=el;build(k,fem);el.appendChild(cv);el.classList.add('on3');var b=el.querySelector('.b3');if(b)b.textContent='2D';size();clock=new T.Clock();hid=0;if(!running){running=true;loop()}},detach:detach,isOn:function(el){return fw===el}}}
var R3=new Map(),IO3=null;
function auto3(root){var list=root.querySelectorAll('.figw[data-k]');if(!list.length||!('IntersectionObserver' in window))return;
 if(IO3)IO3.disconnect();R3=new Map();
 IO3=new IntersectionObserver(function(es){es.forEach(function(e){R3.set(e.target,e.isIntersecting?e.intersectionRatio:0)});var best=null,br=0.3;R3.forEach(function(r,el){if(r>br){br=r;best=el}});
  if(best){if(!(S3&&S3.isOn(best)))toggle3(best)}else if(S3)S3.detach()},{threshold:[0,0.25,0.5,0.75,1]});
 list.forEach(function(f){IO3.observe(f)})}
function toggle3(el){if(S3&&S3.isOn(el)){S3.detach();return}load3(function(){if(!S3)S3=init3();S3.attach(el,+el.getAttribute('data-k'),el.getAttribute('data-tp'),GENDER=='female')})}
PROCSS+='<style>.figw[data-k]{aspect-ratio:1/0.98}.figw[data-k] svg{display:none}.figw[data-k].no3d svg{display:block}.figw[data-k]:after{content:"3D";position:absolute;inset:0;display:grid;place-items:center;color:var(--m);font-size:13px;letter-spacing:.2em;z-index:0}.figw.on3:after{display:none}.figw .cv3{position:absolute;inset:0;width:100%;height:100%;z-index:2;touch-action:pan-y;cursor:grab}.figw.on3:before{opacity:.5}</style>';
