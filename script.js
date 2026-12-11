// ===== UBAH BAGIAN INI SAJA =====
const CONFIG = {
  nama: 'Devita Fariza Putri',                 // nama yang ulang tahun
  pengirim: 'flux',                  // tanda tangan di akhir
  tanggalLahir: '12 Desember 2007',      // tampil di atas judul
  sejak: '2026-01-15',              // tanggal pertama kalian dekat (YYYY-MM-DD)
  nomorWA: '6281388759433',         // format 62..., tanpa + atau 0 di depan
  // Taruh foto di folder "foto/" lalu tulis nama filenya di sini
  foto: [
    {src: 'foto/webcam-toy-photo18 (1).jpg', cap: 'hmms pokonya gitu dehh'},
    {src: 'foto/webcam-toy-photo44.jpg', cap: 'Hari itu aku diam-diam senyum'},
    {src: 'foto/webcam-toy-photo39.jpg', cap: 'Foto ini bikin aku salting'},
    {src: 'foto/Screenshot 2026-12-11 230201.png', cap: 'Favoritku !!!'}
  ],
  fotoLatar: 'foto/1.jpg' ,          // foto samar di bagian penutup
  pesan: [
    ['Happy birthday yaa. Akhirnya hari yang kamu tunggu datang juga.'],
    ['Semoga di umur yang baru ini, banyak hal baik datang ke hidup kamu. Semoga semua yang lagi kamu usahain pelan-pelan bisa tercapai.'],
    ['Makasih udah jadi orang yang sejauh ini selalu punya cerita, tawa, dan hal-hal kecil yang mungkin tanpa sadar bikin hari jadi lebih baik.'],
    ['Aku harap kamu selalu punya alasan buat bahagia, bahkan di hari-hari yang rasanya berat sekalipun.'],
    ['Jangan terlalu keras sama diri sendiri ya. Kamu juga pantas istirahat, bahagia, dan dapet hal-hal baik.'],
    ['Pokoknya doa terbaik buat kamu hari ini dan seterusnya. Semoga tahun ini jadi tahun yang jauh lebih indah dari sebelumnya. 🤍']
]
};
// =================================

const $ = id => document.getElementById(id);
const tidur = ms => new Promise(r => setTimeout(r, ms));
const jam = () => { const d = new Date(); return d.toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'}).replace(':', '.'); };

$('tgl').textContent = CONFIG.tanggalLahir;
$('judul').innerHTML = 'Selamat ulang tahun, <em>' + CONFIG.nama + '</em>.';
document.title = 'Untuk ' + CONFIG.nama + ', dari yang belum berani bilang';
document.body.classList.add('terkunci');

function buka(id) {
  const s = $(id);
  s.classList.add('muncul');
  s.scrollIntoView({behavior: 'smooth'});
  return s;
}

// 1. tiup lilin
let sudahTiup = false;
$('lilin').addEventListener('click', async () => {
  if (sudahTiup) return;
  sudahTiup = true;
  $('lilin').classList.add('padam');
  document.body.classList.add('padam');
  $('hint').textContent = 'Sudah gelap. Tapi aku masih di sini.';
  await tidur(2600);
  document.body.classList.remove('terkunci');
  buka('chat');
  jalankanChat();
});

// 2. pesan yang tidak pernah terkirim
async function jalankanChat() {
  const thread = $('thread');
  for (const [teks, gaya] of CONFIG.pesan) {
    const ketik = document.createElement('div');
    ketik.className = 'ketik';
    ketik.innerHTML = '<i></i><i></i><i></i>';
    thread.appendChild(ketik);
    await tidur(1300 + teks.length * 18);
    ketik.remove();
    const g = document.createElement('div');
    g.className = 'gelembung ' + gaya;
    g.textContent = teks;
    const w = document.createElement('small');
    w.textContent = jam() + ' · belum terkirim';
    g.appendChild(w);
    thread.appendChild(g);
  }
  await tidur(1800);
  buka('galeri');
  bangunGaleri();
}

// 2b. galeri polaroid
let galeriJadi = false;
function bangunGaleri() {
  if (galeriJadi) return;
  galeriJadi = true;
  const wadah = $('tumpukan');
  CONFIG.foto.forEach((f, i) => {
    const fig = document.createElement('figure');
    fig.className = 'polaroid';
    fig.tabIndex = 0;
    fig.style.setProperty('--r', (i % 2 ? 1 : -1) * (1.5 + (i * 1.3) % 3) + 'deg');
    fig.style.setProperty('--d', i * 0.35 + 's');
    const b = document.createElement('div');
    b.className = 'bingkai';
    const img = new Image();
    img.alt = f.cap;
    img.onerror = () => { fig.classList.add('kosong'); b.textContent = 'Taruh fotomu di ' + f.src; };
    img.src = f.src;
    b.appendChild(img);
    const cap = document.createElement('figcaption');
    cap.textContent = f.cap;
    fig.append(b, cap);
    const toggle = () => fig.classList.toggle('besar');
    fig.addEventListener('click', toggle);
    fig.addEventListener('keydown', e => { if (e.key === 'Enter') toggle(); });
    wadah.appendChild(fig);
  });
}
$('lanjut').addEventListener('click', () => buka('status'));

// 3. status hubungan
const respon = $('respon');
$('ubah').addEventListener('click', () => { $('pilihan').hidden = false; $('ubah').hidden = true; });

const kabur = document.querySelector('.kabur');
const lari = () => {
  kabur.style.transform = 'translate(' + (Math.random()*120-60) + 'px,' + (Math.random()*50-25) + 'px)';
  respon.textContent = 'Tombolnya menghindar. Kayak aku tiap ditanya “kita ini apa”.';
};
kabur.addEventListener('mouseenter', lari);
kabur.addEventListener('touchstart', e => { e.preventDefault(); lari(); }, {passive: false});
kabur.addEventListener('click', lari);

const goyang = document.querySelector('.goyang');
goyang.addEventListener('click', () => {
  goyang.classList.remove('bergoyang'); void goyang.offsetWidth; goyang.classList.add('bergoyang');
  respon.textContent = 'Gebetan itu fase yang sudah kita lewati sejak lama.';
});

document.querySelector('.pilih').addEventListener('click', async () => {
  $('statusNow').textContent = 'Menunggu jawabanmu';
  respon.textContent = 'Ini bukan paksaan. Cuma jujur, di hari yang pantas.';
  $('pilihan').hidden = true;
  await tidur(2200);
  akhir();
});

// 4. penutup
function akhir() {
  const hari = Math.max(1, Math.floor((Date.now() - new Date(CONFIG.sejak)) / 864e5));
  $('hari').textContent = hari + ' hari aku memikirkan kamu, dan hari ini aku berhenti pura-pura.';
  $('penutup').textContent = 'Kamu mau jadi ceritaku yang ada namanya?';
  const teks = 'Aku sudah baca semuanya, ' + CONFIG.pengirim + '. Jawabanku: ';
  $('balas').href = 'https://wa.me/' + CONFIG.nomorWA + '?text=' + encodeURIComponent(teks);
  if (CONFIG.fotoLatar) {
    const bg = document.createElement('div');
    bg.className = 'bg-foto';
    bg.style.backgroundImage = 'url("' + CONFIG.fotoLatar + '")';
    $('akhir').appendChild(bg);
  }
  buka('akhir');
}
