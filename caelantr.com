
<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>CAELAN | Premium Sportswear</title>
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{background:#f4f0e7;color:#171914;font-family:Arial,sans-serif}
header{background:#11150f;color:#f4f0e7;padding:23px 6%;display:flex;justify-content:space-between;align-items:center}
.logo{font-size:28px;letter-spacing:7px;font-weight:700}
nav a{color:#f4f0e7;text-decoration:none;margin-left:24px;font-size:12px;letter-spacing:2px}
.hero{min-height:570px;background:linear-gradient(90deg,rgba(0,0,0,.72),rgba(0,0,0,.05)),url('https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=1600') center/cover;display:flex;align-items:center;padding:8%;color:white}
.hero h1{font-size:clamp(48px,9vw,100px);letter-spacing:8px}
.hero p{margin:20px 0;font-size:14px;letter-spacing:3px}
.btn{display:inline-block;background:#e9e3d5;color:#171914;padding:16px 30px;text-decoration:none;font-size:12px;letter-spacing:2px;border:0;cursor:pointer}
.section{padding:75px 6%}
.heading{text-align:center;margin-bottom:40px}
.heading small{letter-spacing:4px;color:#65705b}
.heading h2{font-size:32px;letter-spacing:5px;margin-top:12px}
.products{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}
.product img{width:100%;height:370px;object-fit:cover;background:#ddd}
.product h3{margin-top:15px;font-size:15px;letter-spacing:2px}
.product p{margin:9px 0 15px;font-size:14px}
.product button{background:#172015;color:white;padding:13px 20px;border:0;cursor:pointer;letter-spacing:1px}
.about{background:#172015;color:#eee9dd;text-align:center;padding:85px 10%}
.about h2{letter-spacing:6px;font-size:30px;margin-bottom:20px}
.about p{line-height:2;color:#c5c7ba;max-width:650px;margin:auto}
footer{background:#10130f;color:#ddd;padding:40px 6%;text-align:center}
footer p{font-size:11px;letter-spacing:3px;margin-top:15px}
.cart{font-size:12px;letter-spacing:1px}
@media(max-width:650px){
nav a{margin-left:9px;font-size:10px}
.logo{font-size:21px;letter-spacing:4px}
header{padding:20px 4%}
.hero{min-height:470px}
.products{grid-template-columns:repeat(2,1fr);gap:12px}
.product img{height:230px}
.section{padding:55px 4%}
}
</style>
</head>
<body>

<header>
<div class="logo">CAELAN</div>
<nav>
<a href="#collection">KOLEKSİYON</a>
<a href="#about">HİKÂYEMİZ</a>
<span class="cart">SEPET (<span id="count">0</span>)</span>
</nav>
</header>

<section class="hero">
<div>
<p>DEFINED BY MOVEMENT</p>
<h1>CAELAN</h1>
<p>MOVE WITH PURPOSE.</p>
<a href="#collection" class="btn">KOLEKSİYONU KEŞFET</a>
</div>
</section>

<section class="section" id="collection">
<div class="heading">
<small>THE FIRST COLLECTION</small>
<h2>YENİ KOLEKSİYON</h2>
</div>

<div class="products">
<div class="product">
<img src="https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=700" alt="Premium üst giyim">
<h3>CAELAN ESSENTIAL TOP</h3>
<p>₺ — Fiyat yakında</p>
<button onclick="add()">SEPETE EKLE</button>
</div>

<div class="product">
<img src="https://images.unsplash.com/photo-1551028719-00167b16eac5?w=700" alt="Premium giyim">
<h3>CAELAN SIGNATURE</h3>
<p>₺ — Fiyat yakında</p>
<button onclick="add()">SEPETE EKLE</button>
</div>

<div class="product">
<img src="https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=700" alt="Spor giyim">
<h3>CAELAN ACTIVE</h3>
<p>₺ — Fiyat yakında</p>
<button onclick="add()">SEPETE EKLE</button>
</div>
</div>
</section>

<section class="about" id="about">
<h2>MORE THAN CLOTHING.</h2>
<p>CAELAN is a movement. Modern design, timeless aesthetics and purposeful details. Created for those who move forward.</p>
</section>

<footer>
<div class="logo">CAELAN</div>
<p>MOVE WITH PURPOSE.</p>
<p>© 2026 CAELAN. ALL RIGHTS RESERVED.</p>
</footer>

<script>
let count=0;
function add(){
count++;
document.getElementById('count').textContent=count;
}
</script>
</body>
</html>
