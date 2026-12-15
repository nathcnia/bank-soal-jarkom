var M={},st={a:0,b:0},fp=0,ft='all';
function ol(a){return'<ol class="st">'+a.map(function(s){return'<li>'+s+'</li>'}).join('')+'</ol>'}
function sol(it,q){if(it.ty=='es')return'<div class="sol"><b>Jawaban model</b><p>'+q.f+'</p><b>Poin penilaian</b><ul>'+q.kw.map(function(x){return'<li>'+x[1]+'</li>'}).join('')+'</ul></div>';
var h='<div class="sol"><b class="sh">'+(it.ty=='fill'?'Cara hitung':'Pembahasan')+'</b>';if(q.r)h+='<div class="rm"><span>Rumus / aturan</span>'+q.r+'</div>';h+=ol(q.w);
if(q.x&&q.x.length)h+='<b class="sh">Jebakan umum (dicoret)</b><ul class="xs">'+q.x.map(function(e){return'<li><s>'+e[0]+'</s> '+e[1]+'</li>'}).join('')+'</ul>';
if(it.ty=='fill'||it.ty=='mc')h+='<p class="fin">Jawaban: '+q.f+'</p>';return h+'</div>'}
function card(it,q,live,id){var h='<div class="cd'+(live?' l':'')+'" id="'+id+'"><p class="lb">'+(live?'Latihan serupa (kerjakan dulu)':'Soal contoh')+'</p>';if(live)h+='<p class="lock">Pembahasan terbuka setelah kamu menekan Periksa.</p>';h+='<div class="qt">'+q.q+'</div>';
if(it.ty=='mc'||it.ty=='chk'){h+='<ul class="mc '+(it.ty=='chk'?'ch ':'')+(live?'live':'s')+'">';q.o.forEach(function(o,i){var tf=it.ty=='mc'?q.k==i:q.k[i];h+='<li data-l="'+String.fromCharCode(65+i)+'."'+(live?'':' class="'+(tf?'y':'n')+'"')+'>'+(live?'<label><input type="'+(it.ty=='mc'?'radio':'checkbox')+'" name="'+id+'" value="'+i+'"> '+o+'</label>':o)+'</li>'});h+='</ul>'}
if(live){if(it.ty=='fill')h+='<input type="text" inputmode="decimal" placeholder="Ketik jawaban'+(q.u?' ('+q.u+')':'')+'" aria-label="Jawaban">';if(it.ty=='es')h+='<textarea placeholder="Ketik jawabanmu di sini" aria-label="Jawaban essay"></textarea>';h+='<button class="go" data-c="'+id+'">Periksa</button><div class="res"></div>'}
return h+sol(it,q)+'</div>'}
function sec(i){var it=Q[i],a=it.g?it.g():it.s[0],b=it.g?it.g():it.s[1];M['a'+i]={it:it,q:a};M['b'+i]={it:it,q:b};return'<div class="hd"><span class="tag">'+T[it.ty]+'</span><span class="tag p">Pertemuan '+it.p+'</span>'+TG(it)+(it.g?'<button class="rr" data-r="'+i+'">Acak soal baru</button>':'')+'<h2>'+it.n+'</h2></div>'+card(it,a,0,'a'+i)+(b?card(it,b,1,'b'+i):'')}
function build(){var h='';Q.forEach(function(it,i){h+='<section id="s'+i+'" data-p="'+it.p+'" data-ty="'+it.ty+'" data-lv="'+(it.lv||'M')+'">'+sec(i)+'</section>'});document.getElementById('list').innerHTML=h;flt()}
function flt(){document.querySelectorAll('section').forEach(function(s){s.style.display=((!fp||s.getAttribute('data-p')==fp)&&(ft=='all'||s.getAttribute('data-ty')==ft)&&(fl=='all'||s.getAttribute('data-lv')==fl))?'':'none'})}
function msg(rs,ok,t){rs.className='res '+(ok?'ok':'no');rs.style.display='block';rs.textContent=t}
function chk(id){var o=M[id],it=o.it,q=o.q,el=document.getElementById(id),lis=el.querySelectorAll('ul.mc li'),ok=false,m='',rs=el.querySelector('.res');
if(it.ty=='mc'){var s=el.querySelector('input:checked');if(!s)return msg(rs,0,'Pilih satu jawaban dulu.');var i=+s.value;ok=i==q.k;m=ok?'Benar!':'Belum tepat. Jawaban yang benar: '+String.fromCharCode(65+q.k)+'.';lis.forEach(function(l,j){l.className=j==q.k?'y':'n'+(j==i?' u':'')});el.querySelector('ul').className='mc r'}
else if(it.ty=='chk'){var bad=0;lis.forEach(function(l,j){var c=l.querySelector('input').checked,t=q.k[j]==1;if(c!=t)bad++;l.className=(t?'y':'n')+(c!=t?' u':'')});ok=bad==0;m=ok?'Benar semua!':(q.o.length-bad)+' dari '+q.o.length+' pilihan sudah tepat. Pilihan salah mengurangi skor di ujian.';el.querySelector('ul').className='mc ch r'}
else if(it.ty=='fill'){var v=el.querySelector('input').value.replace(',','.').replace(/[^0-9.\-]/g,'');if(v==='')return msg(rs,0,'Isi jawaban dulu.');ok=Math.abs(parseFloat(v)-q.k)<=q.tol;m=ok?'Benar!':'Belum tepat. Jawaban yang benar: '+q.f+'.'}
else{var t=el.querySelector('textarea').value;if(t.trim().length<10)return msg(rs,0,'Tulis jawabanmu dulu.');var n=0,li='';q.kw.forEach(function(x){var h=new RegExp(x[0],'i').test(t);if(h)n++;li+='<li'+(h?'':' class="x"')+'>'+(h?'✓ ':'✗ ')+x[1]+'</li>'});ok=n>=Math.ceil(q.kw.length*.75);m='Poin kunci terpenuhi: '+n+' dari '+q.kw.length+'. Bandingkan dengan jawaban model (pengecekan kata kunci hanya perkiraan).';el.querySelector('.sol').insertAdjacentHTML('beforeend','<b>Hasil pengecekan</b><ul>'+li+'</ul>')}
msg(rs,ok,m);el.querySelector('.sol').style.display='block';el.querySelectorAll('input,textarea').forEach(function(x){x.disabled=true});el.querySelector('.go').disabled=true;st.a++;if(ok)st.b++;o.ok=ok;ding(ok,it);document.getElementById('stat').textContent='Dikerjakan '+st.a+' · Benar '+st.b}
document.addEventListener('click',function(e){var t=e.target,g=function(k){return t.getAttribute&&t.getAttribute(k)},c=g('data-c'),r=g('data-r'),p=g('data-p'),y=g('data-t');
if(c)chk(c);if(r!==null&&r!==undefined&&r!==''){document.getElementById('s'+r).innerHTML=sec(+r)}
if(p!==null&&p!==undefined){fp=+p;document.querySelectorAll('#fp button').forEach(function(b){b.className=b==t?'on':''});flt()}
if(y){ft=y;document.querySelectorAll('#ft button[data-t]').forEach(function(b){b.className=b==t?'on':''});flt()}
if(t.id=='all')build()});
function exam(){var ix=sh(Q.map(function(_,i){return i})).slice(0,40),h='<div class="cd"><p class="lb">Simulasi UAS: '+ix.length+' soal acak lintas modul dan level</p><p class="lock">Kerjakan semua lalu tekan Periksa di tiap soal. Skor tampil di bar atas. <button id="xe">Kembali ke bank soal</button></p></div>';
st={a:0,b:0};document.getElementById('stat').textContent='Dikerjakan 0 · Benar 0 (dari '+ix.length+')';
ix.forEach(function(i,n){var it=Q[i],q=it.g?it.g():it.s[R(0,it.s.length-1)],id='b'+i;M[id]={it:it,q:q};h+='<section style="display:block"><div class="hd"><span class="tag">No. '+(n+1)+'</span><span class="tag">'+T[it.ty]+'</span>'+TG(it)+'<span class="tag p">Pertemuan '+it.p+'</span></div>'+card(it,q,1,id)+'</section>'});
document.getElementById('list').innerHTML=h;scrollTo(0,0)}
document.addEventListener('click',function(e){var t=e.target,l=t.getAttribute&&t.getAttribute('data-l');if(l){fl=l;document.querySelectorAll('#fl button[data-l]').forEach(function(b){b.className=b==t?'on':''});flt()}if(t.id=='ex')exam();if(t.id=='xe'){st={a:0,b:0};document.getElementById('stat').textContent='Dikerjakan 0 · Benar 0';build()}});

var $=function(i){return document.getElementById(i)},MODE='',PS={},TM=null,QUO=['Satu soal hari ini, satu langkah lebih dekat ke nilai A. 🚀','Jangan hafal nomor port, pahami alurnya. 🧠','Salah di latihan itu murah, salah di UAS itu mahal. 😉','Konsisten 10 soal sehari mengalahkan begadang semalam. 🌙','Setiap paket punya jalannya. Begitu juga kamu. 🛣️','Ping, traceroute, lulus! ✅'];
var LS=function(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
var U={xp:+LS('jx')||0,name:LS('jn')||'',best:+LS('jb')||0,streak:0},LN=['Pemula','Rajin','Jago','Master','Suhu Jarkom'];
function lvl(){return Math.min(4,Math.floor(U.xp/150))}U.lv=lvl();
function hud(){var l=lvl(),pc=l>=4?100:Math.round((U.xp-l*150)/1.5);$('hr').innerHTML='⭐ '+U.xp+' XP · 🔥 '+U.streak+' · '+LN[l]+' <span class="xb"><i style="width:'+pc+'%"></i></span>'}
function toast(m){var e=$('ts');e.textContent=m;e.className='on';clearTimeout(e.t);e.t=setTimeout(function(){e.className=''},2300)}
function modal(h){$('md').firstChild.innerHTML=h;$('md').className='mdl on'}
function mclose(){$('md').className='mdl'}
function confetti(){for(var i=0;i<60;i++){var e=document.createElement('i');e.className='cf';e.textContent=P(['🎉','⭐','✨','🎊','💙']);e.style.left=R(0,100)+'vw';e.style.animationDuration=R(2,4)+'s';e.style.fontSize=R(14,28)+'px';document.body.appendChild(e);setTimeout(function(n){return function(){n.remove()}}(e),4300)}}
function view(v){MODE=v;document.body.setAttribute('data-v',v);document.body.className=v=='exam'?'exm':'';$('bk').style.display=v=='home'?'none':'';scrollTo(0,0)}
function goHome(){clearInterval(TM);view('home');hud();$('hi').textContent='Halo, '+(U.name||'Mahasiswa')+'! Siap taklukkan UAS Jarkom? 🚀';$('bs').textContent=U.best?'🏅 Skor terbaikmu: '+U.best+'/100':'Belum pernah simulasi. Yuk coba!';$('s1').textContent=Q.length}
function ding(ok,it){if(MODE=='exam')return;if(ok){U.streak++;var g={E:10,M:15,H:25}[it.lv||'M'];U.xp+=g;toast('✅ +'+g+' XP'+(U.streak>2?' · 🔥 streak '+U.streak:''));if(U.streak%5==0){confetti();toast('🔥 Streak '+U.streak+'! Kamu on fire')}}else{U.streak=0;toast(P(['Tidak apa-apa, baca pembahasannya ya 💪','Salah itu bagian dari belajar 📖','Hampir! Pelajari cara hitungnya 🔍']))}
var nl=lvl();if(nl>U.lv){U.lv=nl;confetti();modal('<h2>🎉 Level naik!</h2><p>Kamu sekarang <b>'+LN[nl]+'</b>. Terus lanjutkan!</p><button class="go" data-a="x">Lanjut belajar</button>')}LS('jx',U.xp);hud();var n=$('nx');if(n)n.style.display='inline-block'}
function sel(id){return[].slice.call(document.querySelectorAll('#'+id+' button.on')).map(function(b){return b.getAttribute('data-v')})}
function startP(){var m=sel('cm'),l=sel('cl')[0],t=sel('ct')[0],n=+sel('cn')[0],pool=[];Q.forEach(function(it,i){if((!m.length||m.indexOf(''+it.p)>=0)&&(l=='all'||it.lv==l)&&(t=='all'||it.ty==t))pool.push(i)});
if(!pool.length)return toast('Tidak ada soal untuk kombinasi itu. Ubah filter dulu ya.');PS={ix:sh(pool).slice(0,n),i:0,xp0:U.xp};st={a:0,b:0};U.streak=0;view('prac');showP()}
function showP(){var it=Q[PS.ix[PS.i]],q=it.g?it.g():it.s[R(0,it.s.length-1)],id='p'+PS.i;M[id]={it:it,q:q};
$('list').innerHTML='<div class="cd"><div class="pb"><i style="width:'+Math.round(PS.i/PS.ix.length*100)+'%"></i></div><div class="hd" style="margin:0"><span class="tag">Soal '+(PS.i+1)+' / '+PS.ix.length+'</span><span class="tag">'+T[it.ty]+'</span>'+TG(it)+'<span class="tag p">Pertemuan '+it.p+'</span></div></div>'+card(it,q,1,id)+'<p style="text-align:center"><button class="go" id="nx" style="display:none">'+(PS.i+1<PS.ix.length?'Soal berikutnya →':'Lihat hasil 🏁')+'</button></p>';scrollTo(0,0)}
function endP(){var n=PS.ix.length,pc=Math.round(st.b/n*100);if(pc>=70)confetti();modal('<h2>'+(pc>=80?'🏆 Mantap!':pc>=50?'👍 Lumayan!':'💪 Terus semangat!')+'</h2><p>Benar <b>'+st.b+'</b> dari '+n+' ('+pc+'%). XP didapat: <b>+'+(U.xp-PS.xp0)+'</b></p><p>'+(pc>=80?'Kamu siap mencoba Simulasi UAS!':'Ulangi topik yang masih salah, pembahasannya ada di tiap soal.')+'</p><button class="go" data-a="prac2">Latihan lagi</button><button data-a="quit">Menu utama</button>')}
function cnt(){var n=0;PS.ids.forEach(function(id){var e=$(id);if(e.querySelector('input:checked')||[].some.call(e.querySelectorAll('input[type=text],textarea'),function(t){return t.value.trim()}))n++});var a=$('an');if(a)a.textContent='Terjawab '+n+'/'+PS.ids.length;return n}
function tk(){PS.t--;var m=Math.floor(PS.t/60),s=PS.t%60;$('tm').textContent=m+':'+(s<10?'0':'')+s;if(PS.t<=0){toast('Waktu habis!');finE()}}
function startE(){var ix=examIx(),dm=+sel('ed')[0]||90;if(!ix.length)return toast('Tidak ada soal');PS={ix:ix,t:dm*60,dur:dm,ids:[]};st={a:0,b:0};view('exam');
var h='<div class="cd exb"><div><b id="tm">'+dm+':00</b> · <span id="an">Terjawab 0/'+ix.length+'</span></div><button class="go" data-a="fin">Selesai dan nilai</button></div>';
ix.forEach(function(i,n){var it=Q[i],q=it.g?it.g():it.s[R(0,it.s.length-1)],id='e'+n;PS.ids.push(id);M[id]={it:it,q:q};h+='<section style="display:block"><div class="hd"><span class="tag">No. '+(n+1)+'</span><span class="tag">'+T[it.ty]+'</span><span class="tag p">Pertemuan '+it.p+'</span></div>'+card(it,q,1,id)+'</section>'});
$('list').innerHTML=h;clearInterval(TM);TM=setInterval(tk,1000)}
function finE(){clearInterval(TM);document.body.className='';st={a:0,b:0};var by={};PS.ids.forEach(function(id){chk(id);var o=M[id],p=o.it.p;by[p]=by[p]||[0,0];by[p][1]++;if(o.ok)by[p][0]++;$(id).classList.add(o.ok?'okc':'bad')});
[].forEach.call(document.querySelectorAll('#list .cd.l .sol'),function(e){e.style.display='block'});
var N=PS.ids.length,sc=Math.round(st.b/N*100),gr=sc>=85?'A':sc>=70?'B':sc>=55?'C':sc>=40?'D':'E';if(sc>U.best){U.best=sc;LS('jb',sc)}U.xp+=st.b*20;LS('jx',U.xp);hud();if(sc>=70)confetti();
var bars=Object.keys(by).sort(function(a,b){return a-b}).map(function(p){var v=by[p];return'<div class="br"><span>P'+p+'</span><i><b style="width:'+Math.round(v[0]/v[1]*100)+'%"></b></i><em>'+v[0]+'/'+v[1]+'</em></div>'}).join('');
modal('<h2>Hasil simulasi UAS</h2><p class="big">'+sc+'<small>/100</small> · Nilai '+gr+'</p><p>Benar '+st.b+' dari '+N+'. XP +'+st.b*20+'.</p>'+bars+'<p>'+(sc>=70?'Keren! Pertahankan ritme belajarmu. 🎉':'Fokus ke modul dengan bar terpendek, lalu coba lagi. 💪')+'</p><button class="go" data-a="rev">Lihat pembahasan</button><button data-a="quit">Menu utama</button>')}
document.addEventListener('click',function(e){var t=e.target,b=t.closest?t.closest('button'):null;if(!b)return;var a=b.getAttribute('data-a'),cp=b.parentNode;
if(cp&&cp.classList&&cp.classList.contains('chips')){if(cp.getAttribute('data-m'))b.classList.toggle('on');else{[].forEach.call(cp.children,function(c){c.classList.remove('on')});b.classList.add('on')}return}
if(b.id=='nx'){PS.i++;PS.i<PS.ix.length?showP():endP();return}
if(a=='prac'||a=='prac2'){mclose();startP()}else if(a=='exam')startE();else if(a=='bank'){view('bank');build()}
else if(a=='menu'){if(MODE=='exam')modal('<h2>Keluar dari simulasi?</h2><p>Jawabanmu akan hilang.</p><button class="go" data-a="quit">Ya, keluar</button><button data-a="x">Lanjut mengerjakan</button>');else goHome()}
else if(a=='quit'){mclose();goHome()}else if(a=='x')mclose();else if(a=='rev'){mclose();scrollTo(0,0)}
else if(a=='fin'){var k=PS.ids.length-cnt();if(k>0)modal('<h2>Selesaikan simulasi?</h2><p>Masih '+k+' soal belum terjawab.</p><button class="go" data-a="fin2">Ya, nilai sekarang</button><button data-a="x">Kembali</button>');else finE()}
else if(a=='fin2'){mclose();finE()}
else if(a=='name'){U.name=($('nm').value||'').trim().slice(0,20);LS('jn',U.name);mclose();goHome();toast('Halo, '+(U.name||'Mahasiswa')+'! Semangat belajar 💙')}});
['input','change'].forEach(function(v){document.addEventListener(v,function(){if(MODE=='exam')cnt()})});

build();
goHome();$('qt2').textContent=P(QUO);setInterval(function(){$('qt2').textContent=P(QUO)},7000);if(!U.name)modal('<h2>👋 Selamat datang!</h2><p>Alur belajar: <b>Belajar</b> materi, <b>Latihan</b> tanpa waktu, lalu <b>Simulasi UAS</b>. Siapa namamu?</p><input type="text" id="nm" maxlength="20" placeholder="Nama panggilan"><button class="go" data-a="name">Mulai belajar</button>');
var cv=document.getElementById('rain'),x=cv.getContext('2d'),W,Hh,dr=[],rp=[],col='170,215,255',fr=0,mq=matchMedia('(prefers-reduced-motion: reduce)');
function nd(r){var z=Math.random();return{x:Math.random()*(W+200)-100,y:r?Math.random()*Hh:-30,l:10+z*22,v:9+z*14,a:.18+z*.4,g:Hh*(.8+Math.random()*.2)}}
function rs(){W=cv.width=innerWidth;Hh=cv.height=innerHeight;dr=[];for(var i=0;i<Math.min(240,W*Hh/6500|0);i++)dr.push(nd(true))}
function tick(){if(fr++%30===0){try{col=getComputedStyle(document.documentElement).getPropertyValue('--rain').trim()||col}catch(e){}}
x.clearRect(0,0,W,Hh);x.lineCap='round';
for(var i=0;i<dr.length;i++){var d=dr[i];x.strokeStyle='rgba('+col+','+d.a+')';x.lineWidth=d.a>.4?1.4:.9;x.beginPath();x.moveTo(d.x,d.y);x.lineTo(d.x-d.l*.18,d.y-d.l);x.stroke();d.y+=d.v;d.x-=d.v*.18;if(d.y>d.g){if(d.a>.3&&rp.length<40)rp.push({x:d.x,y:d.g,r:1,a:.5});dr[i]=nd(false)}}
for(var j=rp.length-1;j>=0;j--){var q=rp[j];x.strokeStyle='rgba('+col+','+q.a+')';x.lineWidth=1;x.beginPath();x.ellipse(q.x,q.y,q.r*2.2,q.r*.6,0,0,6.283);x.stroke();q.r+=.5;q.a-=.015;if(q.a<=0)rp.splice(j,1)}
if(!mq.matches)requestAnimationFrame(tick)}
addEventListener('resize',rs);rs();if(mq.matches)tick();else requestAnimationFrame(tick);