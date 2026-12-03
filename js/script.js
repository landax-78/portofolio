const $=s=>document.querySelector(s),icons={mail:'M2 5h20v14H2z M2 6l10 7L22 6',menu:'M3 6h18M3 12h18M3 18h18',folder:'M2 6q0-2 2-2h5l3 3h8q2 0 2 2v9q0 2-2 2H4q-2 0-2-2z M2 10h20',user:'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21v-2q0-5 8-5t8 5v2',edit:'M15 5l4 4M4 16L17 3q1-1 2 0l2 2q1 1 0 2L8 20l-5 1z',down:'M12 3v12m-5-5 5 5 5-5M3 16v5h18v-5',close:'M5 5l14 14M19 5L5 19',flow:'M8 2h8v6H8zM12 8v5M5 17v-4h14v4M2 17h6v5H2zM16 17h6v5h-6z',db:'M3 6a9 4 0 1 1 18 0 9 4 0 1 1-18 0M3 6v12a9 4 0 0 0 18 0V6M3 12a9 4 0 0 0 18 0',code:'M7 6l-6 6 6 6M17 6l6 6-6 6M14 3l-4 18'};
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[k]+'"/></svg>';
document.querySelectorAll('i').forEach(i=>i.outerHTML=icon(i.dataset.icon));
const media={"wahyu": "assets/wahyu.webp", "stok": "assets/stok.png", "validasi": "assets/validasi.png", "katalog": "assets/katalog.png", "cari": "assets/cari.png", "detail": "assets/detail.png", "kota": "assets/kota.png", "ubah": "assets/ubah.png", "junit": "assets/junit.png", "keranjang": "assets/keranjang.png", "produk": "assets/produk.png", "tambah": "assets/tambah.png", "erd": "assets/erd.png"};
// Daftar bagian dan kolom profil
const groups=[
  ['tentang','Tentang Saya',['Nama lengkap','Nama panggilan','Program studi','Perguruan tinggi','Semester','Domisili','Profil singkat']],
  ['keahlian','Keahlian',["Web Development", "UI/UX Design", "Database", "Pemrograman", "Tools", "Pemodelan Sistem"]],
  ['proyek','Proyek tambahan',['Nama proyek','Peran','Teknologi','Analisis kebutuhan','Rancangan sistem','Hasil proyek','Tautan proyek']],
  ['pengalaman','Pengalaman',['Organisasi atau perusahaan','Jabatan','Periode','Tanggung jawab dan pencapaian']],
  ['kontak','Kontak',['Email','WhatsApp','Instagram']]];
const saved=JSON.parse($('#record').textContent),key='magang-si-v1';let data=saved||{};try{if(!saved)data=JSON.parse(localStorage.getItem(key))||{}}catch{}
const validKeys=new Set([...groups.flatMap(g=>g[2]),'photo','profileRevision','contactsReviewed']);
for(const k of Object.keys(data))if(!validKeys.has(k))delete data[k];
if(!saved&&![3,5].includes(data.profileRevision)){
// Data awal untuk profil baru
Object.assign(data,{
  'Perguruan tinggi':'Universitas Teknologi Digital Indonesia',
  'Organisasi atau perusahaan':'Pura Pakualaman, Yogyakarta',
  'Jabatan':'Data Curation Intern',
  'Periode':'2026',
  'Tanggung jawab dan pencapaian':'Assisted in curating and organizing cultural heritage collections, including traditional batik, historical archives, and cultural artifacts. Contributed to documenting and managing collection data to support the preservation and organization of historical and cultural information.'});
}
if(!saved && data.profileRevision!==5){
// Data awal untuk profil baru
Object.assign(data,{
  "Nama lengkap": "Ismail Wahyu Ginanjar", "Nama panggilan": "Wahyu", "Semester": "5", "Domisili": "Bantul, Yogyakarta", "Profil singkat": "Saya Wahyu, mahasiswa semester 5 Sistem Informasi di Universitas Teknologi Digital Indonesia. Saya tertarik pada pengembangan web dan desain UI/UX. Dalam proyek kuliah, saya membuat alur transaksi yang memeriksa ketersediaan stok dan fitur pencarian katalog buku. Saat magang di Pura Pakualaman, saya turut mendokumentasikan koleksi budaya dan menata datanya.", "Web Development": "HTML, CSS, JavaScript, PHP, Laravel, Bootstrap, Tailwind CSS", "UI/UX Design": "Figma, Canva, Wireframing, Prototyping", "Database": "MySQL, SQL, phpMyAdmin", "Pemrograman": "Python, Java, C++", "Tools": "VS Code, XAMPP, Git, GitHub", "Pemodelan Sistem": "Draw.io, UML, ERD, Flowchart"});
data.photo=media.wahyu;
}
data['Program studi']='Sistem Informasi';
if(!saved && !data.contactsReviewed && !data['Periode'])data['Periode']='2026';
if(!saved && !data.contactsReviewed) for(const [k,v] of Object.entries({"Email":"wahyulandax78@gmail.com","WhatsApp":"08895813706","Instagram":"@_wahyu.landax"})) if(!data[k])data[k]=v;
const esc=v=>String(v||'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const val=k=>{let v=data[k];if(!v)return '<span class="empty">Kosong</span>';let url=k==='Email'?'mailto:'+v:/^https?:\/\//i.test(v)?v:'';if(k==='WhatsApp'){
let num=v.replace(/[^0-9]/g,'').replace(/^0/,'62').replace(/^8/,'628');
url=/^\d{8,15}$/.test(num)?'https://wa.me/'+num:'';
}
if(k==='Instagram'){
let handle=v.replace(/^(?:https?:\/\/)?(?:www\.)?instagram\.com\//i,'').replace(/^@/,'').split(/[/?#]/)[0];
url=/^[a-zA-Z0-9_.]{1,30}$/.test(handle)?'https://www.instagram.com/'+handle+'/':'';
}
return url?'<a target="_blank" rel="noopener" href="'+esc(url)+'">'+esc(v)+'</a>':'<strong>'+esc(v)+'</strong>'};
let draft='';
function portrait(v,small=false){
return '<div class="portrait">'+(v?'<img alt="Foto profil" src="'+esc(v)+'">':'<div>'+icon('user')+'Foto profil<small>Kosong</small>'+(!small&&!saved?'<button class="btn" onclick="edit()">Unggah Foto</button>':'')+'</div>')+'</div>'
}
const studies=[
  ['TokoKita · Toko Online','Proyek tim · Laravel · Blade · MySQL','Dua anggota tim, dua sisi aplikasi. Pelanggan mencari produk dan berbelanja, sementara admin mengelola katalog dan mengonfirmasi pembayaran.','Dalam tim beranggotakan dua orang, kami mengembangkan toko online dengan arsitektur MVC dan Eloquent ORM. Pelanggan dapat memfilter produk, mengatur isi keranjang, dan melakukan checkout dengan pembayaran manual. Admin mengelola kategori, foto produk, pesanan, dan pembayaran. Kami mendokumentasikan pengujian CRUD dan validasi, termasuk batas jumlah barang di keranjang. Diagram basis data menghubungkan tujuh entitas dari pengguna hingga pembayaran.','Tugas Proyek Kecil · Teknologi Framework · 2026 · Tim dua orang',[['keranjang','Keranjang pelanggan dan batas jumlah pembelian'],['produk','Panel admin untuk mengelola produk'],['tambah','Formulir tambah produk dan foto'],['erd','Diagram relasi tujuh entitas TokoKita']]],
  ['Penjualan & Kontrol Stok','Laravel · Query Builder · MySQL','Formulir transaksi, pembaruan stok, dan riwayat penjualan.','Saya menguji dua kondisi pada transaksi air mineral. Pembelian dua unit mengurangi stok dari tujuh menjadi lima dan masuk ke riwayat penjualan. Ketika enam unit diminta, sistem menolak transaksi karena stok tersisa lima.','Teknologi Framework, pertemuan 7, hlm. 33–34',[['stok','Stok dan riwayat setelah transaksi'],['validasi','Peringatan ketika jumlah pembelian melebihi stok']]],
  ['Katalog Buku','Laravel · Eloquent · MySQL','Pencarian buku dan tampilan detail berdasarkan ID.','Saya membuat formulir untuk mencatat buku dan menghubungkan setiap judul dengan penerbitnya. Pengguna bisa mengetik kata kunci, memeriksa hasil pencarian, lalu membuka informasi buku dari daftar.','Teknologi Framework, pertemuan 5, hlm. 44–45',[['katalog','Formulir input katalog'],['cari','Hasil pencarian buku'],['detail','Informasi detail buku']]],
  ['Data Provinsi & Kota','Laravel · Blade · Eloquent','Pengelolaan data wilayah dengan formulir dan validasi.','Saya menerapkan operasi tambah, lihat, ubah, dan hapus pada data wilayah. Saat memasukkan kota, pengguna memilih provinsi dari daftar. Formulir memeriksa kelengkapan kedua isian sebelum data disimpan.','Teknologi Framework, pertemuan 4, hlm. 40–41',[['kota','Formulir tambah kota'],['ubah','Formulir ubah kota']]],
  ['Pengujian Aplikasi Java','Java · JUnit · Apache Ant','Tujuh pengujian kalkulator dan konversi suhu berhasil.','Saya menyusun skenario uji untuk operasi aritmetika dan konversi suhu, termasuk pembagian dengan nol. Saya membandingkan hasil aktual dengan nilai yang diharapkan menggunakan JUnit. Apache Ant menjalankan tujuh pengujian tanpa kegagalan, galat, atau tes yang dilewati.','Software Quality Assurance, pertemuan 8, hlm. 17–18',[['junit','Ringkasan tujuh hasil uji JUnit']]]
];
function projects(){
return '<section id="proyek"><div class="mono">Dokumentasi praktikum</div><h2>Proyek pilihan<span>.</span></h2><div class="works">'+studies.map(([name,tech,desc,detail,src,pics],idx)=>
'<article class="work"><button type="button" onclick="study('+idx+')"><div class="cover"><img src="'+media[pics[0][0]]+'" alt="'+pics[0][1]+'"></div><div class="caption"><small>'+tech+'</small><h3>'+name+'</h3><p>'+desc+'</p><b>Lihat studi kasus</b></div></button></article>').join('')+'</div></section>'
}
function study(i){
const [name,tech,desc,detail,src,pics]=studies[i],d=$('#case');
d.innerHTML='<div class="title"><h2>'+name+'</h2><button aria-label="Tutup studi kasus" onclick="this.parentElement.parentElement.close()">'+icon('close')+'</button></div><p>'+detail+'</p>'+pics.map(([key,label])=>'<figure><figcaption>'+label+'</figcaption><img src="'+media[key]+'" alt="'+label+'"></figure>').join('')+'<small>'+src+'</small>';
d.showModal();d.scrollTop=0
}
function render(){
let name=data['Nama lengkap']||'';
$('#identity').textContent=name||'Nama · Kosong';
$('.brand span').innerHTML=esc(data['Nama panggilan']||name.split(' ')[0]||'Portofolio')+'<b>.</b>';
$('#place').textContent=data.Domisili||'Kosong';
$('main').innerHTML=groups.map(([id,title,fields],n)=>{
if(!n)return '<section id="tentang" class="bio"><div><div class="mono">Tentang Saya</div><h2 class="big">'+(name?esc(name):'Mahasiswa')+'<br><b>Sistem Informasi.</b></h2><p>'+(data['Profil singkat']?esc(data['Profil singkat']):'Profil singkat · Kosong')+'</p><div class="grid">'+fields.filter(k=>k!=='Profil singkat').map(k=>'<div class="item"><small>'+k+'</small>'+val(k)+'</div>').join('')+'</div>'+(!saved?'<button class="btn primary" onclick="edit()">'+icon('edit')+'Edit Profil</button>':'')+'</div>'+portrait(data.photo)+'</section>';
if(id==='keahlian')return '<section id="keahlian"><div class="title"><h2>Keahlian<span>.</span></h2></div><div class="grid">'+fields.map((k,j)=>'<article class="panel">'+icon(['code','edit','db','code','folder','flow'][j])+'<h3>'+esc(k)+'</h3><div class="tags">'+(data[k]?data[k].split(',').map(v=>'<span>'+esc(v.trim())+'</span>').join(''):val(k))+'</div></article>').join('')+'</div></section>';
if(id==='proyek'){
let extra=fields.some(k=>data[k])?'<section><h3>Proyek tambahan</h3><div class="grid">'+fields.map(k=>'<div class="item"><small>'+k+'</small>'+val(k)+'</div>').join('')+'</div></section>':'';
return projects()+extra
}
if(id==='pengalaman')return '<section id="pengalaman"><div class="title"><h2>Pengalaman<span>.</span></h2></div><article class="job"><div><h3>'+val('Jabatan')+'</h3><p>'+val('Organisasi atau perusahaan')+'</p></div><div class="period">Periode · '+val('Periode')+'</div><div class="description" lang="en">'+val('Tanggung jawab dan pencapaian')+'</div></article></section>';
let content=fields.map((k,j)=>n===1?'<article class="panel">'+icon(['flow','db','code'][j])+'<h3>'+k+'</h3><p>'+val(k)+'</p></article>':'<div class="item '+(k==='Profil singkat'||k==='Tanggung jawab dan pencapaian'?'wide':'')+'"><small>'+k+'</small>'+val(k)+'</div>').join('');
return '<section id="'+id+'"><div class="title"><h2>'+title+'<span>.</span></h2>'+(!saved&&!n?'<button onclick="edit()">'+icon('edit')+'Edit Profil</button>':'')+'</div><div class="grid">'+content+'</div></section>'}).join('');
if(saved)$('#download').remove();else prepare()
}
render();
function menu(v){$('nav').classList.toggle('open',v);$('#menu').setAttribute('aria-expanded',v)}
$('#menu').onclick=()=>menu(!$('nav').classList.contains('open'));$('nav').onclick=()=>menu(false);
function edit(){
draft=data.photo||'';
$('form').innerHTML=groups.map(([,t,fields],n)=>'<fieldset><legend>'+t+'</legend><div class="grid">'+fields.map(k=>{let long=n===1||/singkat|kebutuhan|Rancangan|Hasil|pencapaian/.test(k),type=k==='Email'?'email':k==='WhatsApp'?'tel':k==='Tautan proyek'?'url':'text';return '<label class="'+(long?'wide':'')+'">'+k+(long?'<textarea name="'+k+'" placeholder="Kosong">'+esc(data[k])+'</textarea>':'<input name="'+k+'" type="'+type+'" value="'+esc(data[k])+'" placeholder="'+(type==='url'?'https://…':k==='WhatsApp'?'08… atau +62…':k==='Instagram'?'@namapengguna':'Kosong')+'" '+(k==='Program studi'?'readonly':'')+'>')+'</label>'}).join('')+'</div></fieldset>').join('')+'<button class="btn primary">Simpan Perubahan</button>'; $('form').insertAdjacentHTML('afterbegin','<div class="picEdit"><div id="preview" style="width:110px;flex:none">'+portrait(draft,true)+'</div><div><label>Foto profil · JPG, PNG, WebP<input id="file" type="file" accept="image/jpeg,image/png,image/webp"></label><button id="remove" type="button">Hapus foto</button><div role="status" id="warning"></div></div></div>');
$('form').prepend($('form .primary'));const file=$('#file'),save=$('form .primary'),remove=$('#remove'),warning=$('#warning');
function show(){ $('#preview').innerHTML=portrait(draft,true);remove.hidden=!draft }
show();
remove.onclick=()=>{draft='';file.value='';warning.textContent='';show()};
file.onchange=async()=>{
let f=file.files[0];if(!f)return;
save.disabled=remove.disabled=true;warning.textContent='Memuat foto…';
let url=URL.createObjectURL(f);
try{
if(!['image/jpeg','image/png','image/webp'].includes(f.type))throw Error();
const im=new Image();im.src=url;await im.decode();
const c=document.createElement('canvas'),ratio=Math.min(1,1080/Math.max(im.width,im.height));
c.width=Math.max(1,Math.round(im.width*ratio));c.height=Math.max(1,Math.round(im.height*ratio));
c.getContext('2d').drawImage(im,0,0,c.width,c.height);if(file!==$('#file'))return;
draft=c.toDataURL('image/webp',.9);show();warning.textContent='Foto siap disimpan.';
}catch{warning.textContent='Foto tidak dapat dibaca. Pilih file JPG, PNG, atau WebP.'}
finally{URL.revokeObjectURL(url);save.disabled=remove.disabled=false}
};
$('dialog').showModal();$('dialog').scrollTop=0}
function toast(s){$('#notice').textContent=s;$('#notice').hidden=false;setTimeout(()=>$('#notice').hidden=true,4500)}
$('form').onsubmit=e=>{e.preventDefault();data=Object.fromEntries([...new FormData(e.target)].map(([k,v])=>[k,v.trim()]));data.profileRevision=5;data.contactsReviewed=true;data.photo=draft;$('dialog').close();render();try{localStorage.setItem(key,JSON.stringify(data));toast('Perubahan tersimpan di peramban ini.')}catch{toast('Penyimpanan diblokir. Unduh salinan sebelum menutup halaman.')}};
// Simpan salinan yang dapat dibuka tanpa folder proyek.
function prepare() {
  const a = $('#download');
  if (a.href) URL.revokeObjectURL(a.href);
  const payload = JSON.stringify({...data,photo:data.photo===media.wahyu?fotoAsli:data.photo}).replaceAll('<', '\\u003c');
  const page = templateEkspor.replace('type="application/json">null</script>',
    () => 'type="application/json">' + payload + '</script>');
  a.href = URL.createObjectURL(new Blob([page], {type: 'text/html'}));
}
