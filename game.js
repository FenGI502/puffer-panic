'use strict';
(()=>{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], cv=$('#sea'),g=cv.getContext('2d'), TAU=Math.PI*2, {cos,sin,hypot,atan2,min,max,abs,PI}=Math, ink='#092c49', cream='#fff8de', colors=['#ffca35','#ff776c'];
let W,H,X,Y,Z,dpr,t=0,back=document.createElement('canvas'),b=back.getContext('2d'),s=42;
const rng=()=>((s=(s*1664525+1013904223)>>>0)/4294967296), clamp=(x,a,b)=>min(b,max(a,x));
function circle(x,y,r,c,edge,w=2,ctx=g){ctx.beginPath();ctx.arc(x,y,r,0,TAU);if(c){ctx.fillStyle=c;ctx.fill()}if(edge){ctx.lineWidth=w;ctx.strokeStyle=edge;ctx.stroke()}}
function oval(x,y,r,h,c,e,w=2,a=0,ctx=g){ctx.beginPath();ctx.ellipse(x,y,r,h,a,0,TAU);ctx.fillStyle=c;ctx.fill();if(e){ctx.lineWidth=w;ctx.strokeStyle=e;ctx.stroke()}}
function path(p,c,e,w=2,ctx=g){let x=new Path2D(p);if(c){ctx.fillStyle=c;ctx.fill(x)}if(e){ctx.strokeStyle=e;ctx.lineWidth=w;ctx.stroke(x)}}
function resize(){
 W=innerWidth;H=innerHeight;dpr=min(devicePixelRatio,2);let portrait=W/H<=1.1;
 X=W/2;Y=H*(portrait?(phase==='menu'||phase==='wait'?.535:.49):.51);
 Z=min(W*(portrait?.44:.232),H*(portrait?.248:.368))/250;
 document.body.style.setProperty('--rad',Z*250+'px');document.body.style.setProperty('--mid',Y+'px');
 for(let c of [cv,back]){c.width=W*dpr;c.height=H*dpr}
 b.setTransform(dpr,0,0,dpr,0,0);s=44;
 let gr=b.createRadialGradient(X,Y,0,X,Y,hypot(W,H)*.56);
 ['#50e1d2','#1bb8be','#057f9d','#075275','#073753'].forEach((v,i)=>gr.addColorStop(i/4,v));
 b.fillStyle=gr;b.fillRect(0,0,W,H);
 b.save(); b.translate(X,Y); b.scale(Z,Z);
 for(let i=0;i<180;i++){
  let x=(rng()-.5)*W/Z,y=(rng()-.5)*H/Z;
  oval(x,y,2+rng()*43,1+rng()*3,'#bffff913',null,0,-.25,b)
 }
 for(let i=0;i<9;i++){
  let sx=(rng()-.5)*W/Z,sy=(rng()-.5)*H/Z;
  b.save();b.translate(sx,sy);b.rotate(-.5+rng());b.scale(i%2?1:-1,1)
  for(let k=0;k<6;k++){b.save();b.translate(27*k,rng()*65);let f=.35+rng()*.5;b.scale(f,f);
   path('M-12 0Q-6 -10 13 0L20 -6 19 6 13 1Q-5 9 -12 0','#03436543',null,1,b);b.restore()}
  b.restore()
 }
 for(let r=274;r<max(W,H)/Z;r+=48){
  b.beginPath();for(let a=0;a<6.32;a+=.012){let v=r+4*sin(a*17+r/30)+2*cos(a*33);b.lineTo(v*cos(a),v*sin(a))}
  b.strokeStyle='#99f8ee12';b.lineWidth=2;b.stroke()
 }
 for(let j of [-1,1])for(let k of [-1,1]){
  b.save();b.translate(j*W/Z/2,k*H/Z/2);b.scale(-j,-k);b.scale(.82,.82)
  for(let i=0;i<16;i++){b.save();b.translate(rng()*185-20,-5);b.rotate(-.42+rng()*.98);let sc=.4+rng()*1.4;b.scale(sc,sc);
    path('M0 0 Q-28 -52 -6 -83 T-4 -155 Q28 -110 10 -76 T22 0',i<10?'#06446594':'#072f52ae',null,0,b)
    path('M10 0Q-7 -50 1 -73 T-1 -139',null,'#1eb4b132',2,b);b.restore()}
  for(let i=0;i<20;i++){let x=rng()*210;circle(x,0,13+rng()*40,i%3?'#092f50':'#054161',null,0,b)}
  b.restore()
 }
 b.restore()
 // A fixed layer of speckled paper under moving water.
 for(let i=0;i<W*H/120;i++) {b.fillStyle=rng()>.5?'#fffcce22':'#00394b1d';b.fillRect(rng()*W,rng()*H,1+rng()*1.4,1)}
}
function arena(r){
 circle(0,10,r+16,'#002c4e4a');circle(0,0,r+21,null,'#9af7e986',3);
 let water=g.createRadialGradient(-36,-83,5,0,0,r);water.addColorStop(0,'#83efdc');water.addColorStop(.72,'#44d9d2');water.addColorStop(1,'#1ab4bf');
 circle(0,0,r,water);circle(0,0,r-14,null,'#05849c45',13);
 g.save();g.clip();
 for(let i=0;i<60;i++){let x=sin(i*31)*228+sin(t+i)*5,y=cos(23*i)*213;
  oval(x,y,4+7*(1+sin(i*7+t)),1+sin(i)*.4,'#f2fff231',null,0,-.24)}
 for(let i=0;i<3;i++){g.save();g.rotate(t*(i%2?-.08:.08)+i);g.setLineDash([42,17,7,9,26,18]);circle(0,0,r-24-6*i,null,'#eaffed66',1.8);g.restore()}
 g.setLineDash([4,9]);circle(0,0,r*.57,null,'#faffdb68',2);g.setLineDash([]);
 circle(0,0,26,'#149bad24','#e2fff455',2);path('M-2 -15 L-13 2 H-3 L-6 15 L14 -4 L3 -3 L7 -15Z','#fcffce99');g.restore();
 // Weave the rope and fasten the life buoys.
 circle(0,2,r,null,ink,18);circle(0,0,r,null,'#bb7345',13);circle(0,-1,r,null,'#ffe2a2',10);
 let n=Math.round(r*.47);
 for(let i=0;i<n;i++){g.save();g.rotate(TAU*i/n);path('M-4 -'+(r-6)+' l8 -11',null,'#b4703e',2.8);g.restore()}
 for(let i=0;i<8;i++){g.save();g.rotate(TAU*i/8+PI/8);g.translate(0,-r+sin(t*2+i)*1.2);
  circle(0,1,14,'#fb5a50',ink,2.6);g.setLineDash([8.25,8.25]);circle(0,0,10.5,null,cream,6.6);g.setLineDash([]);
  circle(0,0,5,'#16899d',ink,1.9);g.restore()}
}
function fish(p,i,menu=false,face=null){
 let ang=face??atan2(people[1-i].y-p.y,people[1-i].x-p.x),f=menu?1.51:p.rad/38;
 g.save();g.translate(p.x,p.y+(menu?sin(t*2+i)*4:0));
 oval(-4,11*f,43*f,34*f,'#00537655');g.rotate(ang);g.scale(f,(cos(ang)<0?-1:1)*f);
 let c=colors[i],shade=i?'#e34c59':'#f49b21',light=i?'#ffad92':'#ffdf58',q=p.hold,blink=t%4.1;
 if(p.dash>0){for(let k=0;k<4;k++)oval(-50-k*13,14*sin(k*14),18-k*2,4-k*.6,'#ffffd5ba')}
 if(!menu && (q>0||p.cool<=0)){
  g.save();g.globalAlpha=q?.95:.5;
  let l=54+q*36;path('M45 0H'+l,null,ink,6);path('M45 0H'+l,null,cream,3);
  g.translate(l,0);path('M0 -7L11 0L0 7Z',c,ink,2);g.restore()
 }
 g.lineWidth=3;g.save();g.translate(-34,0);g.rotate(.3*sin(12*t+i));path('M2 -4Q-23 -28 -21 -4Q-29 20 -16 16L2 5Z',shade,ink,3.1);
 path('M-5 0L-17 -5M-5 2L-16 8',null,c,2.4);g.restore();
 path('M-14 -30Q-5 -57 8 -35',shade,ink,3);
 // A continuous scalloped silhouette for the little spines.
 for(let k=0;k<11;k++){let a=k*TAU/11;if(cos(a)>.74)continue;g.save();g.rotate(a);path('M32 -9L44 0L32 9Z',sin(a)>.5?cream:c,ink,3);g.restore()}
 circle(0,0,37.5,c,ink,3.3);
 for(let k=0;k<11;k++){let a=k*TAU/11;if(cos(a)>.74)continue;g.save();g.rotate(a);path('M31 -8L42 0L31 8Z',sin(a)>.5?cream:c);g.restore()}
 path('M-34 -10Q-24 -42 11 -34Q-15 -32 -34 -10',light);
 path('M-35 4Q-18 22 9 11Q25 5 35 8Q26 36 0 36Q-29 34 -35 4',cream);
 path('M-34 5Q-19 28 9 27Q29 26 34 12Q22 36 0 36Q-27 34 -34 5','#ebbe7c70');
 for(let [x,y,r] of [[-24,-14,3.3],[-16,-23,3],[-8,-15,2.5],[-28,-3,2.1],[-26,9,2.6],[-6,-28,1.7]])circle(x,y,r,shade);
 oval(-11,-28,8,2.5,'#fff9c4c9',null,0,-.48);
 g.save();g.translate(-14,5);g.rotate(.26*cos(t*11+i));path('M3 0Q-1 -10 -13 -4Q-23 -2 -13 9Q-5 15 3 0Z',light,ink,2.5);
 path('M-1 1L-12 3',null,shade,2);g.restore();
 oval(1,8,6,3,i?'#fe5156':'#ff887d');
 if(blink>3.96||p.dash>.085){path('M0 -12L12 -6L1 -3M26 -8L32 -11',null,ink,3.6)}
 else{oval(9,-8,7,9.5,cream,ink,2.6);oval(11,-7,4.5,6.8,ink);circle(12,-10,1.9,'white');oval(29,-9,3.4,6,ink);circle(30,-11,1,'white')}
 if(q>.15)circle(22,5,5.8,ink,ink);else path('M14 4Q21 14 29 3Q22 9 14 4Z','#e65c4f',ink,2.8);
 if(q>.7)path('M1 -19L15 -15M28 -15L33 -20',null,ink,3);
 if(q){g.beginPath();g.arc(0,0,49,-PI/2,-PI/2+TAU*q);g.lineWidth=5;g.strokeStyle=q>.73?'#fffbc1':ink;g.stroke()}
 g.restore()
}
const calm=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let fxTime=0,fxX=0,fxY=0,hitNo=0;
function slam(x,y,speed){
 fxX=x;fxY=y;fxTime=.32;
 if(!calm)shake=min(8,speed/85);
 burst(x,y,calm?6:20,'#ffea65');sound(138,39,.18,.1)
}
function celebration(){
 g.save();
 const bob=calm?0:4*sin(t*3);
 if(!calm)for(let k=0;k<38;k++){
  let x=sin(k*5.77)*(190+k%6*7),y=(t*(34+k%13)+k*57)%430-215;
  if(abs(x)<115)continue;
  g.save();g.translate(x,y);g.rotate(k+t*1.7);g.fillStyle=[cream,colors[0],colors[1]][k%3];g.fillRect(-3,-6,6,12);g.restore()
 }
 g.translate(0,11+bob);g.scale(1.32,1.32);
 const hero={x:0,y:0,rad:38,cool:0,dash:0,hold:0};
 fish(hero,won,true,won===0?-.08:PI+.08);
 g.save();g.translate(won===0?-4:4,-62);g.rotate(.09*sin(t*2));
 path('M-24 -13 L-11 -6 L0 -22 L11 -6 L24 -13 L19 6 L-19 6Z','#ffcf35',ink,3);
 path('M-18 0H18',null,'#fff9c8',2.6);
 for(let [x,y] of [[-24,-13],[0,-22],[24,-13]])circle(x,y,3.7,'#ff7963',ink,1.8);
 g.restore();g.restore()
}
function draw(){
 g.setTransform(1,0,0,1,0,0);g.drawImage(back,0,0);g.setTransform(dpr,0,0,dpr,0,0);g.lineCap='round';g.lineJoin='round';
 g.translate(X,Y);g.scale(Z,Z);
 for(let i=0;i<58;i++){let x=sin(i*34.6)*W/Z*.51+7*cos(t+i),h=H/Z,y=h*.52-(i*91+t*(7+i%12))%(h*1.04),r=1+(i%6)**1.4;
  circle(x,y,r,'#e7fffe13','#cfffee65',1);circle(x-r*.35,y-r*.5,r*.17,'#fffaddae')}
 g.translate(shake*sin(129*t),shake*cos(98*t));arena(phase==='end'?250:rad);
 if(phase==='end'){celebration();return}
 if(fxTime>0&&!calm){
  g.save();g.globalAlpha=fxTime/.32;
  circle(fxX,fxY,17+230*(.32-fxTime),null,cream,4);
  circle(fxX,fxY,11+190*(.32-fxTime),null,'#fadd6d',2);g.restore()
 }
 let menu=phase==='menu'||phase==='wait';
 people.forEach((p,i)=>fish(p,i,menu));
 for(let a of spray){g.globalAlpha=min(1,a.life*3);circle(a.x,a.y,a.r,a.c)}g.globalAlpha=1;
 if(menu){
  g.save();g.rotate(-.16);g.textAlign='center';g.textBaseline='middle';g.font='italic 1000 31px "Arial Black", sans-serif';g.lineWidth=8;g.strokeStyle=ink;g.strokeText('VS',0,1);g.fillStyle=cream;g.fillText('VS',0,0);g.restore();
  for(let i of [-1,1])for(let k=0;k<3;k++){g.save();g.rotate(k*PI/3+i+t*.28);g.translate(0,87+k*17);let u=.66+sin(t*3+k)*.2;g.scale(u,u);path('M0 -9 Q0 0 7 0 Q0 0 0 9 Q0 0 -7 0Q0 0 0 -9','#fffde0');g.restore()}
 }
}

let zh=location.protocol==='file:'||location.hostname==='offline.invalid'||navigator.language.startsWith('zh'), muted=false,audio,
 mode='solo', phase='menu',people=[],win=[0,0],round=1,rad=250,clock=0,wait=0,won=-1,shake=0,spray=[],aiWait=.45,aiTarget=.6,room=null,seat=0,guest=false,stamp=0,frameCount=0,remote=null,notice=0,link='',joinBusy=false,roomTick=0;
const txt=(z,e)=>zh?z:e, labels=()=>mode==='solo'?[txt('玩家','YOU'),txt('电脑','BOT')]:[txt('金豚','GOLD'),txt('红豚','CORAL')];
function sound(f,end,d=.14,vol=.05){
 if(!audio||muted)return;
 let o=audio.createOscillator(),a=audio.createGain(),at=audio.currentTime;
 o.type='sine';o.frequency.value=f;o.frequency.exponentialRampToValueAtTime(end,at+d);
 a.gain.setValueAtTime(vol,at);a.gain.exponentialRampToValueAtTime(.0001,at+d);o.connect(a);a.connect(audio.destination);o.start();o.stop(at+d)
}
function unlock(){try{audio??=new AudioContext();if(audio.state==='suspended')audio.resume()}catch{}}
function toast(text){$('#toast').hidden=false;$('#toast').textContent=text;clearTimeout(notice);notice=setTimeout(()=>$('#toast').hidden=true,4300)}
function burst(x,y,n,c){for(let i=0;i<n;i++){let a=TAU*Math.random(),v=40+Math.random()*230;spray.push({x,y,dx:v*cos(a),dy:v*sin(a),r:1+Math.random()*5,life:.25+.36*Math.random(),c:i%2?c:cream})}}
function resetFish(){
 people=[-1,1].map(k=>({x:k*108,y:phase==='menu'||phase==='wait'?0:k*(round%2?12:-16),dx:0,dy:0,rad:38,hold:0,down:false,cool:0,dash:0,power:0}));
 clock=0;rad=250;wait=0;fxTime=0;held.clear();aiWait=.32+Math.random()*.65;aiTarget=.36+Math.random()*.55;
}
const pads=$$('.pad');
function paintControls(){
 for(let i=0;i<2;i++){
  const el=pads[i],p=people[i];if(el.disabled)continue;
  const state=phase!=='play'?'idle':p.hold>0?'charging':p.cool>.001?'cooling':'idle';
  const value=state==='cooling'?1-p.cool/.58:state==='charging'?p.hold:0;
  const label=state==='charging'?txt('松开冲撞','Release'):state==='cooling'?txt('恢复中','Recover'):txt('按住蓄力','Hold');
  if(el.dataset.state!==state || el.lastElementChild.textContent!==label){
   el.dataset.state=state;el.lastElementChild.textContent=label;
  }
  const fill=value.toFixed(2);
  if(el.style.getPropertyValue('--fill')!==fill)el.style.setProperty('--fill',fill)
 }
}
function refresh(){
 let play=['play','break'].includes(phase),menu=phase==='menu',end=phase==='end',waiting=phase==='wait';
 if(phase!=='play')pads.forEach(pad=>pad.classList.remove('held'));
 document.body.className=mode+(play?' play':end?' win':'');
 $('#net').hidden=!hasOnline();$('#help').disabled=!!room&&!menu;document.documentElement.lang=txt('zh-CN','en');
 $('#lang').textContent=txt('EN','中');$('#sound').ariaLabel=txt('声音','Sound');$('#sound').setAttribute('aria-pressed',String(!muted));
 $('#sound').innerHTML='<svg viewBox="0 0 24 24"><path d="M2 9H6L12 4V20L6 15H2Z"/><path d="'+(muted?'M16 9L22 15M16 15L22 9':'M15 9Q18 12 15 15M18 6Q24 12 18 18')+'" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';
 $('nav').hidden=!menu;$('#home').hidden=menu;$('#home').textContent=txt('返回','Exit');
 for(let [id,label] of [['solo',txt('人机练习','Solo')],['duo',txt('同屏双人','Local 2P')],['net',txt('好友联机','Online')]]){
  $('#'+id).textContent=label;$('#'+id).classList.toggle('on',mode===id);$('#'+id).setAttribute('aria-pressed',String(mode===id))
 }
 for(let [i,panel] of $$('.pilot').entries()){
  panel.querySelector('.tag').textContent=labels()[i]+(mode==='net'&&seat===i?txt(' · 你',' · YOU'):'');
  let stars=panel.querySelector('.stars');stars.ariaLabel=win[i]+txt(' 分',' points');
  stars.innerHTML=[0,1,2].map(k=>'<svg viewBox="0 0 40 40"><path stroke="'+ink+'" stroke-width="3" stroke-linejoin="round" fill="'+(k<win[i]?'#ffdf4c':'#117492')+'" d="M20 3L25 14L38 16L29 25L31 38L20 32L9 38L11 25L2 16L15 14Z"/></svg>').join('');
  let pad=panel.querySelector('.pad'),bot=mode==='solo'&&i;
  pad.disabled=!!(bot||mode==='net'&&i!==seat);pad.querySelector('b').textContent=bot?'AI':mode==='net'?(i===seat?'A':'•'):(i?'L':'A');
  pad.querySelector('span').textContent=pad.disabled?(bot?txt('自动','Auto'):txt('对手','Rival')):txt('按住蓄力','Hold');
 }
 $('#goal').textContent=menu?txt('把对手撞出绳圈！','Bump them overboard!'):waiting?txt('等待好友加入','Waiting for a friend'):end?'':txt('第 '+round+' 回合','ROUND '+round);
 $('#hint').textContent=menu?txt('先赢三回合获胜','First to three wins'):waiting?txt('房间号 ','Room ')+(room?.roomCode||''):end?'':clock>6?txt('缩圈中','Tide rising'):'';
 $('#foot').hidden=play;$('#go').hidden=waiting||(guest&&end);$('#copy').hidden=!waiting;$('#copy').textContent=link?txt('复制邀请链接','Copy invite link'):txt('复制房间号','Copy room code');
 $('#go span').textContent=end?txt('再来一局','Rematch'):mode==='net'?txt('邀请好友','Invite a friend'):txt('开始对战','Play now');
 $('#tips').textContent=end?win[0]+'  –  '+win[1]+(guest?txt(' · 等待房主',' · Waiting for host'):''):waiting?txt('好友进入后自动开局','Starts when your friend joins'):txt('按住蓄力，松开冲撞','Hold to puff · Release to dash');
 $('#announce').textContent=end||phase==='break'?(won<0?txt('平手！','DRAW!'):labels()[won]+(end?txt('获胜！',' WINS!'):txt('得分！',' +1'))):'';
 $('#close').textContent=txt('知道了','Close');paintControls();
}
function kick(p,i){
 let other=people[1-i],a=atan2(other.y-p.y,other.x-p.x),power=p.hold;
 p.power=power;p.hold=0;p.buffered=false;p.down=false;p.cool=.58;p.dash=.19;
 let speed=330+power*650;p.dx=p.dx*.18+cos(a)*speed;p.dy=p.dy*.18+sin(a)*speed;
 sound(280+power*200,85,.23);burst(p.x,p.y,9,colors[i])
}
function act(i,down){
 if(phase!=='play'||i>1||i<0)return;
 let p=people[i];if(!down)p.buffered=false;if(down){if(p.cool>0){p.buffered=true;return}if(p.cool<=0&&!p.down){p.down=true;p.hold=.02;sound(320,610,.12,.018)}}
 else if(p.down)kick(p,i)
}
function press(i,d){
 if(mode==='net'&&i!==seat||mode==='solo'&&i===1)return;
 if(phase==='menu'&&d){if(mode==='net'){netbox();return}start()}
 if(phase!=='play')return;
 $$('.pad')[i].classList.toggle('held',d);
 if(guest){room?.emit('puff',{down:d},room.hostPlayerId);return}act(i,d)
}
function start(){
 if(guest||joinBusy)return;
 unlock();win=[0,0];round=1;won=-1;spray=[];phase='play';resetFish();refresh();resize();sync();sound(390,770)
}
function exit(msg){
 let current=room;setBusy(false);room=null;guest=false;seat=0;remote=null;link='';stamp++;current?.leave();
 phase='menu';if(mode==='net'&&!hasOnline())mode='solo';win=[0,0];round=1;resetFish();spray=[];refresh();resize();
 if(msg)toast(msg)
}
function point(i){
 won=i;if(i>=0)win[i]++;
 phase=win.includes(3)?'end':'break';wait=1.14;shake=calm?0:7;
 for(let p of people){p.down=false;p.hold=0;burst(p.x,p.y,22,colors[max(i,0)])}
 $$('.pad').forEach(v=>v.classList.remove('held'));sound(330,phase==='end'?1100:670,.35);
 refresh();if(phase==='end')resize();sync()
}
function step(dt){
 if(phase==='break'){wait-=dt;if(wait<=0){round++;phase='play';resetFish();refresh();sound(450,730);sync()}return}
 if(phase!=='play')return;
 let prev=clock;clock+=dt;if(prev<=6&&clock>6)refresh();
 rad=max(53,250-19*max(0,clock-6));
 if(mode==='solo'){
  let p=people[1];aiWait-=dt;
  if(p.down&&p.hold>=aiTarget){act(1,false);aiWait=.65+Math.random()*.72;aiTarget=.36+Math.random()*.61}
  else if(!p.down&&aiWait<=0&&p.cool<=0)act(1,true)
 }
 for(let i=0;i<2;i++){
  let p=people[i];p.dash=max(0,p.dash-dt);p.cool=max(0,p.cool-dt);
  if(p.buffered&&p.cool<=0){p.buffered=false;act(i,true)}
  if(p.down){p.hold=min(1,p.hold+dt*1.16);if(p.hold>=1){kick(p,i);if(mode==='solo'&&i===1)aiWait=.95}}
  p.rad=38+16*p.hold+(p.dash>0?12*p.power:0);
  let fr=Math.exp(-dt*(p.down?4.2:3.35));
  p.dx=(p.dx+dt*54*cos(clock*1.6+i*PI))*fr;
  p.dy=(p.dy+dt*73*sin(clock*2.6+i*PI+round))*fr;
  p.x+=p.dx*dt;p.y+=p.dy*dt
 }
 let [a,b]=people,x=b.x-a.x,y=b.y-a.y,d=hypot(x,y)||.01,over=a.rad+b.rad-d;
 if(over>0){
  x/=d;y/=d;let v=(a.dx-b.dx)*x+(a.dy-b.dy)*y;
  let ma=1+.6*a.hold+(a.dash?1.7*a.power:0),mb=1+.6*b.hold+(b.dash?1.7*b.power:0),sum=ma+mb;
  a.x-=x*over*mb/sum;a.y-=y*over*mb/sum;b.x+=x*over*ma/sum;b.y+=y*over*ma/sum;
  if(v>0){
   let j=1.84*v/sum;
   a.dx-=j*mb*x;a.dy-=j*mb*y;b.dx+=j*ma*x;b.dy+=j*ma*y;
   if(v>145){hitNo++;slam((a.x+b.x)/2,(a.y+b.y)/2,v);a.dash=b.dash=0}
  }
 }
 let out=people.map(p=>hypot(p.x,p.y)>rad);
 if(out.includes(true))point(out[0]&&out[1]?-1:out[0]?1:0);
 else if(clock>17){let diff=hypot(a.x,a.y)-hypot(b.x,b.y);point(abs(diff)<.2?-1:diff>0?1:0)}
}
function help(){
 for(const key of held.keys())release(key);$('#roomForm').hidden=true;$('#box h2').textContent=txt('河豚碰碰','Puffer Panic!');
 $('#box p').textContent=txt('黄方按 A，红方按 L。也可以按屏幕左右两侧。按住会自动瞄准，松开冲撞，蓄满时自动出击。膨胀能减轻击退，出击后有短暂冷却。身体中心越过绳圈就输，先赢三回合获胜。','Gold holds A, Coral holds L. Or hold your half of the screen. Aim is automatic. Release to dash, or wait for a full puff. Charging helps resist hits. After a dash, recover briefly. Knock their center past the rope. First to three!');
 $('#box').showModal()
}
const held=new Map();
function take(id,i){
 if(joinBusy||phase==='break'||phase==='end'||phase==='wait')return;
 if(![...held.values()].includes(i))press(i,true);
 if(phase==='play')held.set(id,i)
}
function release(id){
 if(!held.has(id))return;
 const i=held.get(id);held.delete(id);
 if(![...held.values()].includes(i))press(i,false)
}
addEventListener('keydown',e=>{
 if($('#box').open||e.repeat||e.ctrlKey||e.altKey||e.metaKey)return;
 if(e.key==='Escape'){if(phase!=='menu'||joinBusy)exit();return}
 if(!['KeyA','KeyL','Space'].includes(e.code))return;
 if(e.code==='Space'&&e.target.tagName==='BUTTON'&&phase!=='play')return;
 e.preventDefault();let i=mode==='net'?seat:mode==='duo'&&e.code==='KeyL'?1:0;
 if(mode==='solo'&&e.code==='KeyL')return;take(e.code,i)
});
addEventListener('keyup',e=>release(e.code));
addEventListener('pointerdown',e=>{
 unlock();if($('#box').open||e.button>0)return;
 let i=$$('.pad').indexOf(e.target.closest('.pad'));
 if(i<0){if(e.target!==cv||phase!=='play')return;i=mode==='net'?seat:mode==='duo'&&e.clientX>X?1:0}
 e.preventDefault();e.target.setPointerCapture(e.pointerId);take(e.pointerId,i)
});
for(let type of ['pointerup','pointercancel','lostpointercapture'])addEventListener(type,e=>release(e.pointerId));
addEventListener('blur',()=>{for(let k of held.keys())release(k)});
addEventListener('resize',resize);
$('#lang').onclick=()=>{zh=!zh;refresh()};
$('#home').onclick=()=>exit();$('#go').onclick=()=>mode==='net'&&!room?netbox():start();
$('#help').onclick=help;$('#close').onclick=()=>$('#box').close();
$('#sound').onclick=()=>{unlock();muted=!muted;refresh();sound(340,560)};
for(let id of ['solo','duo','net'])$('#'+id).onclick=()=>{mode=id;refresh();sound(380,550,.09);if(id==='net')netbox()};

function hasOnline(){return !!(window.IUIU_CONFIG?.projectId&&window.IUIU_CONFIG?.publishableKey)}
function setBusy(active){
 joinBusy=active;
 $('#connectMsg').hidden=!active;
 $('#connectMsg span').textContent=txt('正在连接房间…','Joining the room…');
 $('#cancel').textContent=txt('取消','Cancel');
 $('header').inert=$('nav').inert=$('#foot').inert=active
}
$('#cancel').onclick=()=>exit();
function netbox(){
 if(!hasOnline()){mode='solo';refresh();return}
 $('#box h2').textContent=txt('好友联机','Play online');
 $('#box p').textContent=txt('创建房间后分享邀请，或输入好友的房间号。','Create a private room or enter a friend’s code.');
 $('#create').textContent=txt('创建房间','Create room');$('#join').textContent=txt('加入','Join');$('#code').placeholder=txt('房间号','Room code');$('#or').textContent=txt('或','or');
 $('#roomForm').hidden=false;$('#box').showModal()
}
function sync(){
 if(!room||guest||!room.connected)return;
 const players=people.map(p=>Object.fromEntries(Object.entries(p).map(([k,v])=>[k,typeof v==='number'?Math.round(v*100)/100:v])));
 room.setRoomState({duel:{players,win:win.slice(),round,phase,rad:Math.round(rad),clock:Math.round(clock*10)/10,won,seq:++frameCount,hitNo}})
}
let lastSeq=0;
function received(packet){
 if(!guest||!packet||!Array.isArray(packet.players)||packet.players.length!==2||!['play','break','end','wait'].includes(packet.phase)||!Array.isArray(packet.win)||packet.win.length!==2)return;
 if(!Number.isSafeInteger(packet.seq)||packet.seq<=lastSeq||!Number.isInteger(packet.round)||packet.round<1||!Number.isFinite(packet.clock)||![-1,0,1].includes(packet.won))return;
 if(packet.phase==='end'&&packet.won===-1)return;
 if(packet.players.some(p=>!p||!['x','y','rad','hold','dash','cool','power'].every(k=>Number.isFinite(p[k])&&abs(p[k])<5000)||p.rad<1||p.rad>80||p.hold<0||p.hold>1))return;
 if(!Number.isFinite(packet.rad)||packet.rad<40||packet.rad>260||!packet.win.every(i=>Number.isInteger(i)&&i>=0&&i<=3))return;
 const change=phase!==packet.phase||round!==packet.round,update=change||clock<=6&&packet.clock>6;
 if(!change&&remote&&packet.phase==='play'){
  if(packet.hitNo>hitNo)slam((people[0].x+people[1].x)/2,(people[0].y+people[1].y)/2,320);
  packet.players.forEach((p,i)=>{
   if(p.dash>0&&remote[i].dash<=0){sound(280+p.power*200,85,.23);burst(p.x,p.y,9,colors[i])}
   else if(p.hold>0&&remote[i].hold===0)sound(320,610,.12,.018)
  })
 }
 lastSeq=packet.seq;hitNo=packet.hitNo||0;
 phase=packet.phase;win=packet.win;round=packet.round;won=packet.won;rad=packet.rad;clock=packet.clock;remote=packet.players;
 if(change){
  held.clear();people=remote.map(p=>({...p}));
  if(phase==='break'||phase==='end'){sound(330,phase==='end'?1100:670,.35);burst(0,0,22,cream)}
  else if(phase==='play')sound(450,730);
  resize()
 }
 if(update)refresh()
}
const validRoom=code=>typeof code==='string'&&/^[a-z0-9_-]{1,32}$/i.test(code);
// Only copy a public play URL. Never share the deployment iframe or its query parameters.
function inviteLink(code){
 if(!validRoom(code))return '';
 try{
  let u=new URL(location.href);
  if(top!==self){
   if(!document.referrer)return '';
   u=new URL(document.referrer);
   if(u.origin!=='https://11i.xyz'||!/^\/[\w.-]+\/[\w.-]+\/?$/.test(u.pathname))return '';
  }
  if(!/^https?:$/.test(u.protocol))return '';
  const clean=new URL(u.origin+u.pathname);
  clean.searchParams.set('iuiu_room',code);return clean.href
 }catch{return ''}
}
async function connect(code){
 if(joinBusy||room||phase!=='menu'||!hasOnline())return;
 if(code&&!validRoom(code)){toast(txt('请检查房间号','Check your room code'));return}
 const token=++stamp;$('#box').close();setBusy(true);
 let timer;
 try{
  const opening=(async()=>{
   const {createGameClient}=await import('./iuiu.js');
   const cfg=window.IUIU_CONFIG,session=await window.iuiu?.getSession?.();
   if(stamp!==token)throw Error('Cancelled');
   const client=createGameClient({...cfg,initialSession:session||undefined,autoGuest:true,analytics:{enabled:false}});
   const rr=code?await client.rooms.join(code,{autoReconnect:false}):await client.rooms.create({name:'Puffer Panic',maxPlayers:2,isPublic:false},{autoReconnect:false});
   if(stamp!==token){rr.leave();throw Error('Closed')}return rr
  })();
  const rr=await Promise.race([opening,new Promise((_,rej)=>timer=setTimeout(()=>rej(Error('Timeout')),12000))]);
  if(token!==stamp||!rr.connected||!!code===rr.isHost||!validRoom(rr.roomCode)){rr.leave();throw Error('Invalid room')}
  setBusy(false);$('#toast').hidden=true;room=rr;mode='net';guest=!!code;seat=guest?1:0;
  phase='wait';lastSeq=0;hitNo=0;link=inviteLink(rr.roomCode);resetFish();refresh();resize();
  const check=()=>{
   if(room!==rr)return;
   if(rr.humans.length<2&&(phase!=='wait'||guest)){exit(txt('好友已离开','Friend left'));return}
   if(!guest&&rr.humans.length===2&&phase==='wait')start()
  };
  rr.onPlayersChange(check);rr.onStatusChange(st=>{if(room===rr&&st==='disconnected')exit(txt('连接已断开','Disconnected'))});
  rr.onHostChange((id,me)=>{if(room===rr&&guest&&me)exit(txt('房主已离开','Host left'))});
  if(guest){rr.onStateChange(state=>{if(room===rr)received(state.duel)});received(rr.state.duel)}
  else{rr.on('puff',(payload,id)=>{if(room===rr&&typeof payload?.down==='boolean'&&id!==rr.myPlayerId&&rr.humans.some(p=>p.playerId===id))act(1,payload.down)});sync()}
  check()
 }catch(e){if(stamp===token)exit(txt('连接失败，请核对房间号和网络','Cannot connect. Check the code and network.'))}
 finally{if(stamp===token)setBusy(false);clearTimeout(timer)}
}
$('#create').onclick=()=>connect('');
$('#join').onclick=()=>{const v=$('#code').value.trim();if(v)connect(v);else $('#code').focus()};
$('#code').onkeydown=e=>{if(e.key==='Enter')$('#join').click()};
$('#copy').onclick=async()=>{
 const code=room?.roomCode;if(!code)return;
 try{await navigator.clipboard.writeText(link||code);toast(link?txt('邀请链接已复制','Invite copied'):txt('房间号已复制','Room code copied'))}
 catch{toast(txt('请分享房间号 ','Share code ')+code)}
};
let last=0;
function frame(ms){
 let dt=min(.05,(ms-last)/1000);last=ms;
 if(!$('#box').open||room){
  t+=dt;
  if(guest&&remote){for(let i=0;i<2;i++){let p=people[i],v=remote[i],a=1-Math.exp(-dt*32);people[i]={...v,x:p.x+(v.x-p.x)*a,y:p.y+(v.y-p.y)*a}}}
  else if(!guest){let left=dt;while(left>.00001){let d=min(left,1/120);step(d);left-=d}
   if(room&&phase==='play'&&(roomTick+=dt)>.055){sync();roomTick=0}
  }
  fxTime=max(0,fxTime-dt);shake=max(0,shake-dt*30);for(let a of spray){a.x+=a.dx*dt;a.y+=a.dy*dt;a.life-=dt}spray=spray.filter(a=>a.life>0);
 }
 if(phase==='play')paintControls();draw();requestAnimationFrame(frame)
}
resetFish();refresh();resize();requestAnimationFrame(frame);
const requestedRoom=new URLSearchParams(location.search).get('iuiu_room');
let consumed=false,readySent=false;
function platformReady(){
 const channel=window.iuiu?.channel;
 if(channel?.lifecycle?.gameReady&&!readySent){
  readySent=true;
  try{Promise.resolve(channel.lifecycle.gameReady()).catch(()=>{})}catch{}
 }
 if(!hasOnline())return;
 if($('#net').hidden)refresh();
 const code=requestedRoom||channel?.context?.autoRoomCode;
 if(!consumed&&validRoom(code)&&phase==='menu'&&!joinBusy&&!room&&!$('#box').open){
  consumed=true;mode='net';refresh();connect(code)
 }
}
platformReady();addEventListener('load',platformReady,{once:true});
let probes=0;
const waitingPlatform=setInterval(()=>{
 platformReady();if(++probes>=40||consumed||phase!=='menu')clearInterval(waitingPlatform)
},150);
})();
