// ===== EDIT DI SINI =====
const WA_NUMBER = "6285890110216";
const VOUCHER_CODE = "NEWLIVE01";
// [minimal jumlah aplikasi berbeda, persen diskon] - urut dari terbesar
const TIERS = [[5, 15], [3, 10], [1, 5]];

// Harga & paket masih DUMMY
const P = (id, name, idn, en, price) => ({ id, name, desc: { id: idn, en }, price });
const A = (id, name, cat, color, domain, idn, en, plans) => ({ id, name, cat, color, plans, info: { id: idn, en },
  logo: `https://www.google.com/s2/favicons?domain=${domain}&sz=128` }); // boleh ganti ke file sendiri, mis. "assets/netflix.png"

const APPS = [
 A("youtube","YouTube Premium","video","#e0262f","youtube.com","Nonton tanpa iklan, bisa diputar di latar belakang, termasuk YouTube Music.","Ad-free videos, background play, includes YouTube Music.",[
  P("famplan","Famplan","Gmail kamu diundang jadi anggota keluarga, 1 bulan","Your Gmail joins a family group, 1 month",12000),
  P("famhead","Famhead","Kamu jadi pengelola, bisa undang hingga 5 anggota","You manage the group, invite up to 5 members",35000),
  P("indplan","Individual","Premium di Gmail kamu sendiri tanpa grup, 1 bulan","Premium on your own Gmail, no group, 1 month",28000)]),
 A("netflix","Netflix","video","#a30d16","netflix.com","Film dan serial. Pilih sesuai jumlah perangkat yang dipakai.","Films and series. Choose by how many devices you use.",[
  P("p1u","1 Profil 1 Perangkat","Akun bersama, profil sendiri, 1 perangkat","Shared account, own profile, 1 device",35000),
  P("p2u","1 Profil 2 Perangkat","Profil sendiri, bisa masuk di 2 perangkat","Own profile, sign in on 2 devices",60000),
  P("full","Private","Satu akun penuh untukmu","A whole account for you",150000)]),
 A("spotify","Spotify","music","#12893f","spotify.com","Musik tanpa iklan dan bisa diunduh untuk offline.","Ad-free music with offline downloads.",[
  P("ind","Individual","1 akun pribadi, 1 bulan","1 personal account, 1 month",25000),
  P("duo","Duo","2 akun premium untuk berdua, 1 bulan","2 premium accounts for two people, 1 month",40000),
  P("famplan","Famplan","Akunmu diundang ke paket keluarga","Your account joins a family plan",18000),
  P("famhead","Famhead","Kamu pengelola keluarga, bisa undang anggota","You manage the family and invite members",55000)]),
 A("disney","Disney+","video","#153a8f","disneyplus.com","Film dan serial keluarga, animasi, dan dokumenter.","Family films, series, animation and documentaries.",[
  P("share","Sharing","Akun bersama, 1 perangkat, 1 bulan","Shared account, 1 device, 1 month",25000),
  P("priv","Private","Akun dipakai sendiri, 1 bulan","Your own account, 1 month",65000),
  P("year","Private 12 Bulan","Akun sendiri, aktif setahun","Your own account for a year",600000)]),
 A("capcut","CapCut Pro","edit","#23232b","capcut.com","Buka efek, template, dan fitur edit video Pro.","Unlocks Pro effects, templates and video tools.",[
  P("team","Team","Akunmu diundang ke tim Pro, 1 bulan","Your account joins a Pro team, 1 month",20000),
  P("priv","Private","Akun Pro untukmu sendiri, 1 bulan","Your own Pro account, 1 month",55000),
  P("week","7 Hari","Untuk satu proyek singkat","For one quick project",10000)]),
 A("vidio","Vidio","video","#d61f5c","vidio.com","Serial lokal, siaran TV, dan tayangan olahraga.","Local series, live TV and sports.",[
  P("mob","Platinum Mobile","Hanya di HP, 1 bulan","Phone only, 1 month",18000),
  P("all","Platinum Semua Perangkat","HP, laptop, dan TV, 1 bulan","Phone, laptop and TV, 1 month",35000),
  P("sport","Paket Olahraga","Termasuk tayangan liga pilihan","Includes selected sports leagues",50000)]),
 A("iqiyi","iQIYI","video","#00803c","iq.com","Drama Asia, anime, dan variety show dengan subtitle.","Asian dramas, anime and variety shows with subtitles.",[
  P("std","Standard Sharing","Kualitas HD, akun bersama","HD quality, shared account",12000),
  P("prem","Premium Sharing","Kualitas lebih tinggi, akun bersama","Higher quality, shared account",18000),
  P("priv","Premium Private","Akun premium untukmu sendiri","Your own premium account",35000)]),
 A("getcontact","Getcontact","tool","#1270c4","getcontact.com","Kenali penelepon tak dikenal dan lihat tag nomor.","Identify unknown callers and view number tags.",[
  P("m1","Premium 1 Bulan","Diaktifkan di nomor kamu","Activated on your number",20000),
  P("m6","Premium 6 Bulan","Lebih hemat untuk pemakaian rutin","Better value for regular use",90000),
  P("y1","Premium 12 Bulan","Aktif setahun di nomor kamu","Active for a year on your number",160000)]),
 A("picsart","Picsart","edit","#8b2bc4","picsart.com","Edit foto dengan filter, template, dan alat Pro.","Photo editing with Pro filters, templates and tools.",[
  P("team","Team","Akunmu diundang ke tim, 1 bulan","Your account joins a team, 1 month",15000),
  P("priv","Private","Akun Pro untukmu sendiri, 1 bulan","Your own Pro account, 1 month",40000),
  P("year","Private 12 Bulan","Akun Pro aktif setahun","Pro account for a year",300000)])
];
