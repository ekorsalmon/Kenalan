// Amplop dipasang duluan & terpisah, supaya tetap bisa dibuka walau bagian lain error
document.addEventListener('DOMContentLoaded',()=>{
 const env=document.getElementById('env'),btn=document.getElementById('envBtn');
 const openEnv=()=>{env.classList.add('open');setTimeout(()=>{env.classList.add('gone');document.body.classList.remove('lock')},1500)};
 btn.addEventListener('click',openEnv);
});
document.addEventListener('DOMContentLoaded',()=>{
const WA='6285157942880';
let zod='';
const $=s=>document.querySelector(s);
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
const chatObs=new IntersectionObserver(es=>{if(es[0].isIntersecting){[...document.querySelectorAll('.bub')].forEach((b,i)=>setTimeout(()=>b.classList.add('in'),i*650));chatObs.disconnect()}},{threshold:.3});
chatObs.observe($('#chat'));
// Galeri foto
document.querySelectorAll('[data-f]').forEach(im=>{if(window.PF&&PF[im.dataset.f])im.src=PF[im.dataset.f]});
const GP=[...document.querySelectorAll('.gp')];let pi=0;
const showP=i=>{pi=(i+GP.length)%GP.length;GP.forEach((g,j)=>g.classList.toggle('on',j===pi));
 $('#cap').textContent=GP[pi].dataset.cap+' · '+(pi+1)+'/'+GP.length;document.querySelectorAll('#seg i').forEach((x,j)=>x.classList.toggle('on',j===pi))};
$('#tzl').onclick=()=>showP(pi-1);$('#tzr').onclick=()=>showP(pi+1);showP(0);
$('#open').onclick=()=>$('#kenalan').scrollIntoView({behavior:'smooth'});
let tt;const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2200)};
$('#nope').onclick=()=>toast('Eits, baca dulu sebentar ya hehe');
$('#like').onclick=()=>{toast('Wah, makasih! Yuk baca dulu');setTimeout(()=>$('#kenalan').scrollIntoView({behavior:'smooth'}),700)};

// Keluarga
const fam=[
 ['M','Mamah','#ff4f6e','Mamah aku. Jangan kaget ya, kalau memang berjodoh, mamah bakal sayang banget sama menantunya, bisa-bisa melebihi anaknya sendiri.'],
 ['A','Ayah','#b9adf0','Ayah aku sudah berpulang. Semoga beliau tenang di sana.'],
 ['K','Kakak 1','#d6f77c','Udah berumah tangga. Alhamdulillah keluarganya rukun dan harmonis.'],
 ['K','Kakak 2','#d6f77c','Udah berumah tangga juga, sama-sama rukun dan harmonis.'],
 ['I','Kakak ipar','#ffd3dc','Kakak iparku santai dan supportif banget. Cuma gaya ngomongnya agak bar-bar, hehehe.'],
 ['D','Aku','#f6b10a','Si bungsu, satu-satunya yang masih sendiri.']];
$('#fam').innerHTML=fam.map((f,i)=>`<button class="mem" aria-pressed="false" data-i="${i}"><span class="face" style="background:${f[2]}">${f[0]}</span><span>${f[1]}</span></button>`).join('');
$('#fam').addEventListener('click',e=>{const b=e.target.closest('.mem');if(!b)return;
 document.querySelectorAll('.mem').forEach(m=>m.setAttribute('aria-pressed',m===b));
 $('#note').textContent=fam[b.dataset.i][3]});

// Misi
const misi=['Jadi pasangan yang baik','Hubungan yang menyenangkan dan gak monoton','Bikin komitmen bareng untuk tujuan yang baik','Jadi teman, sahabat, pasangan, tempat cerita dan berkeluh kesah','Membangun komunikasi yang baik'];
$('#misi').innerHTML=misi.map((m,i)=>`<button class="flip" aria-label="Misi ${i+1}"><div><span class="f">${i+1}<em>tap buat buka</em></span><span class="b">${m}</span></div></button>`).join('');
$('#misi').addEventListener('click',e=>{const b=e.target.closest('.flip');if(b)b.classList.toggle('on')});

// Prinsip
const pr=[['Komunikasi','Aku percaya setiap hubungan yang baik berawal dari komunikasi yang baik. Kalau ada apa-apa, diomongin, bukan dipendam.'],
 ['Trust','Kepercayaan itu penting banget. Tanpa saling percaya, hubungan bakal capek dijalanin.'],
 ['Jujur','Jujur jadi kunci utama. Mending pahit di awal daripada jadi masalah belakangan.']];
const showTab=i=>{document.querySelectorAll('.tab').forEach((t,j)=>t.setAttribute('aria-selected',i===j));$('#panel').innerHTML=`<h3 style="margin-bottom:8px">${pr[i][0]}</h3><p style="margin:0">${pr[i][1]}</p>`};
$('#tabs').innerHTML=pr.map((p,i)=>`<button class="tab" role="tab" data-i="${i}">${p[0]}</button>`).join('');
$('#tabs').addEventListener('click',e=>{const t=e.target.closest('.tab');if(t)showTab(+t.dataset.i)});
showTab(0);

// Challenge
const ch=['Olahraga bareng minimal 2 minggu sekali','Hidup sehat bareng 3 hari sekali','Baca 1 buku sebulan, terus saling cerita','Nyobain 1 tempat makan baru tiap bulan'];
$('#chal').innerHTML=ch.map((c,i)=>`<label class="chk"><input type="checkbox" value="${i}">${c}</label>`).join('');

// Giliran kamu
const qs=[['weekend','Weekend idealmu?',['Rebahan di rumah','Olahraga','Jalan-jalan','Kulineran']],
 ['ngobrol','Enaknya ngobrol lewat?',['Chat','Telepon','Ketemu langsung']],
 ['kesan','Kesan pertama baca proposal ini?',['Unik juga','Lucu','Kaget, tapi oke','Masih bingung']]];
const ans={};
$('#qs').innerHTML=qs.map(q=>`<div class="q"><b>${q[1]}</b><div class="opts" data-k="${q[0]}">${q[2].map(o=>`<button class="opt" type="button" aria-pressed="false">${o}</button>`).join('')}</div></div>`).join('');
$('#qs').addEventListener('click',e=>{const b=e.target.closest('.opt');if(!b)return;const g=b.parentElement;
 g.querySelectorAll('.opt').forEach(o=>o.setAttribute('aria-pressed',o===b));ans[g.dataset.k]=b.textContent;build()});
const build=()=>{
 const n=$('#nama').value.trim();
 const picks=[...document.querySelectorAll('#chal input:checked')].map(i=>ch[i.value]);
 let t=`Halo Deruz, aku ${n||'…'}. Udah baca proposal kenalannya.`;
 if(zod)t+=`\nZodiakku: ${zod}.`;
 if(ans.kesan)t+=`\nKesan pertama: ${ans.kesan}.`;
 if(ans.weekend)t+=`\nWeekend idealku: ${ans.weekend}.`;
 if(ans.ngobrol)t+=`\nAku lebih suka ngobrol lewat ${ans.ngobrol.toLowerCase()}.`;
 if(picks.length)t+=`\nChallenge yang aku pilih: ${picks.join(', ')}.`;
 $('#preview').textContent=t;
 $('#wa').href=`https://wa.me/${WA}?text=${encodeURIComponent(t)}`;return t};
$('#nama').addEventListener('input',build);
$('#chal').addEventListener('change',build);
build();
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(build());$('#copied').textContent='Pesan udah disalin.'}catch(e){$('#copied').textContent='Gagal nyalin otomatis, salin manual dari kotak di atas ya.'}};

// Zodiak
const Z=[['Aries','api'],['Taurus','tanah'],['Gemini','udara'],['Cancer','air'],['Leo','api'],['Virgo','tanah'],['Libra','udara'],['Scorpio','air'],['Sagitarius','api'],['Capricorn','tanah'],['Aquarius','udara'],['Pisces','air']];
const zmsg={tanah:'Air ketemu tanah, katanya pasangan yang bikin sesuatu tumbuh. Kamu yang bikin stabil, aku yang ngerawat.',air:'Sama-sama air. Katanya gampang nyambung soal perasaan, tinggal jangan sama-sama baperan aja.',api:'Air ketemu api, katanya bisa bikin uap. Rame, tapi seru kalau komunikasinya jalan.',udara:'Air ketemu udara, katanya bisa jadi hujan. Beda cara mikir, tapi bisa saling ngelengkapin.'};
const setZ=i=>{const [n,el]=Z[i];zod=n;$('#zname').textContent=n;$('#zel').textContent='elemen '+el;
 $('#zout').innerHTML=n==='Taurus'?'<b>Cancer + Taurus</b> katanya salah satu pasangan zodiak paling cocok. Sama-sama setia, sama-sama suka yang tenang dan rumahan. Taurus yang kalem dan teguh, Cancer yang perhatian dan ngemong. '+zmsg.tanah:'<b>Cancer + '+n+'</b>. '+zmsg[el]+' Yang penting komunikasinya cocok.';build()};
$('#zsel').innerHTML='<option value="">Pilih zodiak</option>'+Z.map((z,i)=>z[0]==='Taurus'?'':`<option value="${i}">${z[0]}</option>`).join('');
$('#zy').onclick=()=>{$('#zpick').hidden=true;setZ(1)};
$('#zn').onclick=()=>{$('#zpick').hidden=false;$('#zsel').focus()};
$('#zsel').onchange=e=>{if(e.target.value!=='')setZ(+e.target.value)};

// Amplop

// Progress
const onScroll=()=>{const h=document.documentElement;$('#prog').style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%'};
addEventListener('scroll',onScroll,{passive:true});
// Angka
const statObs=new IntersectionObserver(es=>{if(!es[0].isIntersecting)return;statObs.disconnect();
 document.querySelectorAll('#stats b').forEach(b=>{const n=+b.dataset.n,t0=performance.now();const step=t=>{const k=Math.min(1,(t-t0)/1200);b.textContent=Math.round(n*(1-(1-k)**3));if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)})},{threshold:.4});
statObs.observe($('#stats'));
const sigObs=new IntersectionObserver(es=>{if(es[0].isIntersecting){$('#sig').classList.add('in');sigObs.disconnect()}},{threshold:.6});
sigObs.observe($('#sig'));
// Green flag
const gf=['Gak pernah ada riwayat selingkuh','Gak bakal ngelarang kamu temenan sama siapa pun','Kalau ada masalah diomongin, bukan dipendam','Niatnya serius, ada rencana sampai nikah','Mamah udah siap sayang sama menantu','Mau support apa pun yang lagi kamu kejar'];
$('#flags').innerHTML=gf.map(g=>`<button class="flag" type="button" aria-pressed="false"><i></i>${g}</button>`).join('');
const vtxt=['','Oke, satu dulu juga gapapa.','Mulai keliatan ya.','Setengah jalan nih.','Dikit lagi…','Hampir semua, hehe.','Lulus seleksi tahap 1. Lanjut ke tahap ngobrol?'];
$('#flags').addEventListener('click',e=>{const b=e.target.closest('.flag');if(!b)return;b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');
 const c=document.querySelectorAll('.flag[aria-pressed=true]').length;$('#meter').style.width=(c/gf.length*100)+'%';$('#verdict').textContent=vtxt[c];if(c===gf.length)confetti()});
// Confetti
const confetti=()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const cs=['#f6b10a','#ff5a5f','#ffd3dc','#2e9d5b','#ffffff'];
 for(let i=0;i<70;i++){const d=document.createElement('div');d.className='conf';d.style.left=Math.random()*100+'vw';d.style.background=cs[i%cs.length];d.style.animationDuration=(1.8+Math.random()*1.8)+'s';d.style.animationDelay=Math.random()*.4+'s';d.style.borderRadius=i%3?'2px':'50%';document.body.appendChild(d);setTimeout(()=>d.remove(),4500)}};

// Penutup
$('#yes').href=`https://wa.me/${WA}?text=${encodeURIComponent('Halo Deruz, udah baca proposalnya. Boleh, kita ngobrol :)')}`;
$('#yes').addEventListener('click',confetti);
$('#wait').onclick=()=>{$('#reply').textContent='Santai aja, gak ada deadline. Makasih udah mau baca sampai sini.'};
});
