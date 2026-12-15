/* JarkomLab platform layer: dashboard, belajar, badge, navigator ujian, profil. Semua data lokal (localStorage). */
(function(){
var MODS=[9,10,11,12,13,14,15],LBL={9:'Routing dan OSPF',10:'VLAN dan Trunking',11:'Socket Programming',12:'Aplikasi Web, DNS, Email',13:'Keamanan Jaringan',14:'WLAN dan Mobilitas',15:'IoT, SDN, NFV'},uid=0;
var TD=function(){return new Date().toLocaleDateString('sv')};
function fix(d){d=d&&typeof d=='object'?d:{};var o={mod:{},hist:[],learned:{},bm:{},notes:{},days:[],badges:{},dxp:{d:'',x:0,n:0},qd:{d:'',x:0,n:0},ex:{d:'',x:0,n:0}};
MODS.forEach(function(m){var v=d.mod&&d.mod[m];o.mod[m]=Array.isArray(v)?[+v[0]||0,+v[1]||0]:[0,0];if(d.learned&&d.learned[m])o.learned[m]=1;if(d.notes&&typeof d.notes[m]=='string')o.notes[m]=d.notes[m].slice(0,2000)});
if(Array.isArray(d.hist))o.hist=d.hist.slice(-40).filter(function(h){return h&&typeof h.s=='number'}).map(function(h){return{k:h.k=='e'?'e':'p',s:Math.max(0,Math.min(100,+h.s||0)),n:+h.n||0,d:String(h.d||'').slice(0,10),u:+h.u||0}});
if(d.bm&&typeof d.bm=='object')Q.forEach(function(it){if(d.bm[it.n])o.bm[it.n]=1});
if(d.badges&&typeof d.badges=='object')['first','cons','perf','mast','exam'].forEach(function(k){if(d.badges[k])o.badges[k]=1});
if(Array.isArray(d.days))o.days=d.days.filter(function(x){return/^\d{4}-\d\d-\d\d$/.test(x)}).slice(-60);
['dxp','qd','ex'].forEach(function(k){if(d[k]&&typeof d[k].d=='string')o[k]={d:d[k].d.slice(0,10),x:+d[k].x||0,n:+d[k].n||0}});return o}
var D;try{D=fix(JSON.parse(LS('jd')||'{}'))}catch(e){D=fix({});setTimeout(function(){toast('Data tersimpan rusak, progres direset')},500)}
function save(){LS('jd',JSON.stringify(D))}
function day(k){if(D[k].d!=TD())D[k]={d:TD(),x:0,n:0};return D[k]}
function touch(){if(D.days.indexOf(TD())<0){D.days.push(TD());D.days=D.days.slice(-60)}}
function sd(){var s=D.days.indexOf(TD())<0?1:0,n=0;for(;;s++){if(D.days.indexOf(new Date(Date.now()-s*864e5).toLocaleDateString('sv'))<0)break;n++}return n}
var BG=[['first','👣','First Step','Selesaikan 1 latihan',function(){return D.hist.some(function(h){return h.k=='p'})}],['cons','🔥','Consistent Learner','Belajar 3 hari berturut-turut',function(){return sd()>=3}],['perf','💯','Perfect Score','Nilai 100 (minimal 5 soal)',function(){return D.hist.some(function(h){return h.s==100&&h.n>=5})}],['mast','🎓','Module Master','Pelajari ketujuh modul',function(){return Object.keys(D.learned).length>=7}],['exam','📝','Exam Ready','Selesaikan simulasi UAS',function(){return D.hist.some(function(h){return h.k=='e'})}]];
function bdg(){BG.forEach(function(b){if(!D.badges[b[0]]&&b[4]()){D.badges[b[0]]=1;U.xp+=50;LS('jx',U.xp);save();confetti();setTimeout(function(){toast('🏅 Badge '+b[2]+' · +50 XP')},900)}})}
function rec(k,s,n,u){touch();D.hist.push({k:k,s:s,n:n,d:TD(),u:u||0});D.hist=D.hist.slice(-40);save();bdg()}
/* ---- XP latihan: dibatasi 300 XP/hari agar tidak bisa di-farming ---- */
ding=function(ok,it){if(MODE=='exam')return;touch();var m=D.mod[it.p],q=day('qd');m[1]++;q.n++;
if(ok){m[0]++;U.streak++;var x=day('dxp'),g=Math.max(0,Math.min({E:10,M:15,H:25}[it.lv||'M'],300-x.x));x.x+=g;U.xp+=g;toast(g?'✅ +'+g+' XP'+(U.streak>2?' · 🔥 '+U.streak:''):'✅ Benar! (batas XP harian tercapai)');if(U.streak%5==0)confetti()}
else{U.streak=0;toast(P(['Tidak apa-apa, baca pembahasannya ya 💪','Salah itu bagian dari belajar 📖','Hampir! Pelajari cara hitungnya 🔍']))}
var nl=lvl();if(nl>U.lv){U.lv=nl;confetti();modal('<h2>🎉 Level naik!</h2><p>Kamu sekarang <b>'+LN[nl]+'</b>.</p><button class="go" data-a="x">Lanjut belajar</button>')}
LS('jx',U.xp);save();hud();bdg();var n=$('nx');if(n)n.style.display='inline-block'};
var _ep=endP;endP=function(){var n=PS.ix.length;rec('p',Math.round(st.b/n*100),n);_ep()};
/* ---- Simulasi: pengaturan, navigator, tandai, guard kumpul ganda ---- */
window.examIx=function(){var m=sel('em'),n=+sel('en')[0]||40,p=[];Q.forEach(function(it,i){if(!m.length||m.indexOf(''+it.p)>=0)p.push(i)});return sh(p).slice(0,n)};
cnt=function(){var n=0;PS.ids.forEach(function(id,i){var e=$(id),ok=e.querySelector('input:checked')||[].some.call(e.querySelectorAll('input[type=text],textarea'),function(t){return t.value.trim()});if(ok)n++;var b=document.querySelector('.qn [data-g="'+i+'"]');if(b)b.className=(ok?'ok ':'')+(PS.fl&&PS.fl[i]?'fl':'')});var a=$('an');if(a)a.textContent='Terjawab '+n+'/'+PS.ids.length;return n};
var _se=startE;startE=function(){if(MODE=='exam'&&PS.ids&&!PS.done)return;mclose();_se();PS.t0=Date.now();PS.done=0;PS.fl={};
document.querySelector('.exb').insertAdjacentHTML('beforeend','<div class="qn">'+PS.ids.map(function(_,i){return'<button data-g="'+i+'">'+(i+1)+'</button>'}).join('')+'</div>');
PS.ids.forEach(function(id,i){$(id).previousElementSibling.insertAdjacentHTML('beforeend','<button class="rr" data-f="'+i+'">🚩 Tandai</button>')})};
var _fe=finE;finE=function(){if(PS.done)return;PS.done=1;_fe();var N=PS.ids.length,sc=Math.round(st.b/N*100),un=N-cnt(),u=Math.min(Math.round((Date.now()-PS.t0)/1000),PS.dur*60),g=st.b*20,e=day('ex'),aw=e.n<2?g:0,bx=$('md').firstChild;e.n++;U.xp+=aw-g;LS('jx',U.xp);
PS.ids.forEach(function(id){var o=M[id],m=D.mod[o.it.p];m[1]++;if(o.ok)m[0]++});
bx.innerHTML=bx.innerHTML.replace('XP +'+g,'XP +'+aw+(aw||!g?'':' (batas 2 simulasi ber-XP per hari)'));
bx.querySelector('.big').insertAdjacentHTML('afterend','<p>Tidak dijawab: <b>'+un+'</b> · Waktu: <b>'+Math.floor(u/60)+' mnt '+u%60+' dtk</b></p>');
bx.insertAdjacentHTML('beforeend','<button data-a="exam">Ulangi simulasi</button>');rec('e',sc,N,u);hud()};
/* ---- Dashboard ---- */
function weak(){var w=null,a;MODS.forEach(function(m){var v=D.mod[m];if(v[1]>=3&&(w===null||v[0]/v[1]<D.mod[w][0]/D.mod[w][1]))w=m});if(w!==null&&D.mod[w][0]/D.mod[w][1]<.8)return'Rekomendasi: ulangi Pertemuan '+w+' ('+Math.round(D.mod[w][0]/D.mod[w][1]*100)+'% benar).';a=MODS.filter(function(m){return!D.learned[m]})[0];return a?'Rekomendasi: lanjut ke Pertemuan '+a+' · '+LBL[a]+'.':'Semua modul sudah dipelajari. Saatnya simulasi UAS!'}
function dash(){var A=0,C=0,ex=D.hist.filter(function(h){return h.k=='e'}).pop(),tg=day('qd').n;MODS.forEach(function(m){A+=D.mod[m][1];C+=D.mod[m][0]});
$('dash').innerHTML='<div class="kp"><div><b>'+Object.keys(D.learned).length+'/7</b>modul dipelajari</div><div><b>'+A+'</b>soal dikerjakan</div><div><b>'+(A?Math.round(C/A*100):0)+'%</b>akurasi</div><div><b>'+(ex?ex.s:'–')+'</b>simulasi terakhir</div><div><b>'+sd()+'</b>hari beruntun</div><div><b>'+U.xp+'</b>total XP</div></div>'+
'<div class="cd"><b>🎯 Tantangan harian: '+Math.min(tg,10)+'/10 soal</b><div class="pb"><i style="width:'+Math.min(100,tg*10)+'%"></i></div><p style="margin:0">'+weak()+' <button data-a="learn">Buka Belajar</button></p></div>'+
'<div class="cd"><b>🏅 Badge</b> <span class="bd">'+BG.map(function(b){return'<span class="'+(D.badges[b[0]]?'':'off')+'" title="'+b[2]+': '+b[3]+'">'+b[1]+'</span>'}).join('')+'</span></div>'+
'<div class="cd"><b>🕘 Riwayat terakhir</b>'+(D.hist.length?D.hist.slice(-5).reverse().map(function(h){return'<p style="margin:4px 0">'+(h.k=='e'?'Simulasi UAS':'Latihan')+' · '+h.d+' · nilai <b>'+h.s+'</b> ('+h.n+' soal)</p>'}).join(''):'<p style="margin:4px 0">Belum ada aktivitas. Mulai latihan pertamamu!</p>')+'</div>'}
var _gh=goHome;goHome=function(){_gh();dash()};
/* ---- Learning Center (materi disusun dari bank soal, rumus, dan pembahasan di file) ---- */
function mod(m){var rl=[],seen={},tp='',nm=[];Q.forEach(function(it,i){if(it.p!=m)return;var q;try{q=it.g?it.g():it.s[0]}catch(e){return}nm.push(it.n);if(q.r&&!seen[q.r]){seen[q.r]=1;rl.push(q.r)}
tp+='<div class="cd tp"><div class="hd"><span class="tag">'+T[it.ty]+'</span>'+TG(it)+'<button class="rr" data-a="lbm" data-k="'+i+'">'+(D.bm[it.n]?'★ Tersimpan':'☆ Simpan')+'</button><h2>'+it.n+'</h2></div><details><summary>Contoh soal dan pembahasan</summary>'+card(it,q,0,'lx'+uid++)+'</details></div>'});
return'<details class="mod" data-m="'+m+'"><summary><b>Pertemuan '+m+' · '+LBL[m]+'</b> <span id="ls'+m+'">'+(D.learned[m]?'✅':'')+'</span></summary><p><b>Tujuan:</b> mampu menyelesaikan '+nm.length+' topik soal: '+nm.join('; ')+'.</p>'+(rl.length?'<div class="cd"><p class="lb">Rumus dan poin penting</p><ul>'+rl.map(function(r){return'<li>'+r+'</li>'}).join('')+'</ul></div>':'')+tp+'<p class="lb">Catatan pribadi</p><textarea data-n="'+m+'" maxlength="2000" placeholder="Tulis catatanmu di sini (tersimpan di perangkat ini)"></textarea><button class="go" data-a="lmark" data-m="'+m+'"'+(D.learned[m]?' disabled>✅ Sudah dipelajari':'>Tandai sudah dipelajari')+'</button> <button data-a="lnext" data-m="'+m+'">Lanjut ke modul berikutnya →</button></details>'}
function learn(){view('learn');$('list').innerHTML='<div class="cd"><b>📘 Learning Center</b> · '+Object.keys(D.learned).length+'/7 modul dipelajari<input type="text" id="sq" maxlength="40" placeholder="Cari topik atau rumus (mis. OSPF, RSA, VLAN)"></div>'+MODS.map(mod).join('');
document.querySelectorAll('textarea[data-n]').forEach(function(t){t.value=D.notes[t.getAttribute('data-n')]||''})}
/* ---- Profil, ekspor/impor, reset, FAQ ---- */
function me(){view('me');var bm=Q.filter(function(it){return D.bm[it.n]}).map(function(it){return it.n+' (P'+it.p+')'});
$('list').innerHTML='<div class="cd"><b>👤 Profil</b><input type="text" id="pn" maxlength="20" placeholder="Nama panggilan"><button class="go" data-a="pname">Simpan nama</button> <button data-a="theme">🌓 Ganti tema</button></div><div class="cd"><b>⭐ Topik tersimpan</b><p>'+(bm.length?bm.join('; '):'Belum ada. Simpan topik dari menu Belajar.')+'</p></div><div class="cd"><b>💾 Data progres</b><p>Data tersimpan di browser perangkat ini dan tidak tersinkron otomatis ke perangkat lain. Gunakan ekspor/impor untuk memindahkan.</p><button class="go" data-a="exp">Ekspor</button> <button data-a="imp">Impor</button> <button data-a="rst">Reset data</button><input type="file" id="pf" accept=".json" style="display:none"></div><div class="cd"><b>❓ Panduan</b><details><summary>Apa bedanya Latihan dan Simulasi?</summary><p>Latihan: tanpa waktu, pembahasan langsung. Simulasi: ada timer, pembahasan baru muncul setelah dikumpulkan.</p></details><details><summary>Bagaimana XP dihitung?</summary><p>Latihan benar 10–25 XP (maks 300/hari), modul dipelajari 30 XP sekali, simulasi 20 XP per benar (2 simulasi pertama per hari), badge 50 XP.</p></details><details><summary>Seberapa aman nilai ujian?</summary><p>Situs ini berjalan penuh di browser, jadi nilainya untuk belajar mandiri, bukan ujian resmi.</p></details></div>';$('pn').value=U.name}
function theme(){var c=document.documentElement.getAttribute('data-theme')||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'),n=c=='dark'?'light':'dark';document.documentElement.setAttribute('data-theme',n);LS('jt',n)}
if(LS('jt')=='dark'||LS('jt')=='light')document.documentElement.setAttribute('data-theme',LS('jt'));
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('button');if(!b)return;var a=b.getAttribute('data-a'),g=b.getAttribute('data-g'),f=b.getAttribute('data-f'),m=+b.getAttribute('data-m');
if(g!==null){$('e'+g).parentNode.scrollIntoView();return}
if(f!==null){PS.fl[f]=!PS.fl[f];b.textContent=PS.fl[f]?'🚩 Ditandai':'🚩 Tandai';cnt();return}
if(a=='home')goHome();else if(a=='learn')learn();else if(a=='me')me();else if(a=='theme')theme();
else if(a=='prac0'||a=='exam0'){goHome();$(a=='prac0'?'pm':'xm').scrollIntoView()}
else if(a=='lbm'){var it=Q[+b.getAttribute('data-k')];if(D.bm[it.n])delete D.bm[it.n];else D.bm[it.n]=1;b.textContent=D.bm[it.n]?'★ Tersimpan':'☆ Simpan';save()}
else if(a=='lmark'&&!D.learned[m]){D.learned[m]=1;U.xp+=30;LS('jx',U.xp);touch();save();b.disabled=true;b.textContent='✅ Sudah dipelajari';$('ls'+m).textContent='✅';toast('📘 Modul dipelajari · +30 XP');hud();bdg()}
else if(a=='lnext'){var d=document.querySelector('details.mod[data-m="'+m+'"]'),n=document.querySelector('details.mod[data-m="'+(m+1)+'"]');if(d)d.open=false;if(n){n.open=true;n.scrollIntoView()}else toast('Ini modul terakhir. Coba Simulasi UAS!')}
else if(a=='pname'){U.name=($('pn').value||'').trim().slice(0,20);LS('jn',U.name);toast('Nama disimpan')}
else if(a=='exp'){var l=document.createElement('a');l.href=URL.createObjectURL(new Blob([JSON.stringify({v:1,xp:U.xp,name:U.name,best:U.best,d:D})],{type:'application/json'}));l.download='progres-jarkomlab.json';l.click();setTimeout(function(){URL.revokeObjectURL(l.href)},999)}
else if(a=='imp')$('pf').click();
else if(a=='rst')modal('<h2>Reset semua data?</h2><p>Progres, badge, catatan, dan XP akan dihapus permanen.</p><button class="go" data-a="rst2">Ya, hapus</button><button data-a="x">Batal</button>');
else if(a=='rst2'){['jx','jn','jb','jd'].forEach(function(k){try{localStorage.removeItem(k)}catch(e){}});location.reload()}});
document.addEventListener('change',function(e){if(e.target.id!='pf'||!e.target.files[0])return;var f=e.target.files[0];if(f.size>2e5)return toast('File terlalu besar');var r=new FileReader();r.onload=function(){try{var o=JSON.parse(r.result);if(!o||typeof o.d!='object')throw 0;D=fix(o.d);U.xp=Math.max(0,Math.floor(+o.xp)||0);U.best=Math.max(0,Math.min(100,+o.best||0));U.name=String(o.name||'').slice(0,20);LS('jx',U.xp);LS('jb',U.best);LS('jn',U.name);save();hud();toast('Progres berhasil diimpor');me()}catch(x){toast('File tidak valid, data tidak diubah')}};r.readAsText(f)});
document.addEventListener('input',function(e){var t=e.target;if(t.id=='sq'){var v=t.value.trim().toLowerCase();document.querySelectorAll('details.mod').forEach(function(d){var n=0;d.querySelectorAll('.tp').forEach(function(c){var s=!v||c.textContent.toLowerCase().indexOf(v)>=0;c.style.display=s?'':'none';if(s)n++});d.style.display=n?'':'none';if(v&&n)d.open=true})}
if(t.getAttribute&&t.getAttribute('data-n')){clearTimeout(t.s);t.s=setTimeout(function(){D.notes[t.getAttribute('data-n')]=t.value.slice(0,2000);save()},400)}});
goHome();
})();
