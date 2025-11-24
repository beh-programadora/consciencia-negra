:root{
  --bg:#fffdfb;
  --card:#ffffff;
  --accent:#2b6b5a;
  --accent-light:#3f8d78;
  --accent-soft:#e8f3ef;
  --muted:#6b6b6b;
  --focus: #ffb84d;
  --max-width:1100px;
  --radius:14px;
  --ff: Inter, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
}

/* ------------------------------------------------------- */
/* BASE                                                    */
/* ------------------------------------------------------- */

*{box-sizing:border-box}
html{
  font-family:var(--ff);
  line-height:1.55;
  color:#111;
  background:var(--bg);
  -webkit-font-smoothing:antialiased
}
img{max-width:100%;height:auto;display:block}
.container{max-width:var(--max-width);margin:0 auto;padding:24px}

/* ------------------------------------------------------- */
/* HEADER — FIXO E COLORIDO                                */
/* ------------------------------------------------------- */

header.site-header{
  background:linear-gradient(90deg, #2b6b5a, #3f8d78);
  padding:18px 0;
  position:fixed;
  top:0;
  left:0;
  width:100%;
  z-index:999;
  box-shadow:0 4px 18px rgba(0,0,0,0.12);
}

body {
  padding-top:90px; /* evita que o conteúdo suba pra baixo do header fixo */
}

.brand{display:flex;gap:12px;align-items:center}
.brand img{
  width:56px;height:56px;
  border-radius:10px;
  box-shadow:0 6px 18px rgba(16,24,32,0.18)
}
.site-title{
  font-size:1.28rem;
  font-weight:700;
  color:white;
}

nav.main-nav{margin-left:auto}
nav.main-nav ul{
  list-style:none;
  display:flex;
  gap:12px;
  padding:0;margin:0
}
nav.main-nav a{
  display:inline-block;
  padding:8px 14px;
  border-radius:10px;
  text-decoration:none;
  color:white;
  font-weight:600;
  transition:all .18s ease;
  background:rgba(255,255,255,0.08);
}
nav.main-nav a:hover,
nav.main-nav a:focus{
  background:white;
  color:var(--accent);
  transform:translateY(-2px);
}

/* ------------------------------------------------------- */
/* HERO                                                    */
/* ------------------------------------------------------- */

.hero{
  display:grid;
  grid-template-columns:1fr 420px;
  gap:24px;
  align-items:center;
  padding:36px 0
}

.card{
  background:var(--card);
  border-radius:var(--radius);
  padding:24px;
  box-shadow:0 6px 18px rgba(16,24,32,0.06);
  transition:transform .25s ease,box-shadow .25s ease
}
.card:hover{
  transform:translateY(-6px)
}

.card h3{margin-top:0}
.meta{color:var(--muted);font-size:.95rem}

a.cta{
  background:var(--accent);
  color:white;
  padding:10px 14px;
  border-radius:12px;
  text-decoration:none;
  display:inline-block;
  font-weight:700;
  transition:opacity .16s ease
}
a.cta:focus{
  outline:3px solid var(--focus);
  outline-offset:3px
}

small.credits{
  display:block;
  font-size:.8rem;
  color:var(--muted);
  margin-top:12px
}

/* ------------------------------------------------------- */
/* GRID                                                    */
/* ------------------------------------------------------- */

.grid{
  display:grid;
  grid-template-columns:repeat(3,1fr);
  gap:18px;
  margin-top:18px
}

/* ------------------------------------------------------- */
/* TIPOGRAFIA — MAIS COR NOS TÍTULOS                       */
/* ------------------------------------------------------- */

h1,h2,h3{
  letter-spacing:-0.3px;
}

h1{
  font-size:1.9rem;
  line-height:1.28;
  color:var(--accent);
}
h2{
  font-size:1.45rem;
  margin-bottom:12px;
  color:var(--accent-light);
}

p{
  font-size:1.05rem;
  margin-bottom:12px;
  color:#222;
}

/* ------------------------------------------------------- */
/* ANIMAÇÃO                                                */
/* ------------------------------------------------------- */

@keyframes floaty{
  0%{transform:translateY(0)}
  50%{transform:translateY(-6px)}
  100%{transform:translateY(0)}
}

.illustration{
  animation:floaty 6s ease-in-out infinite
}

/* ------------------------------------------------------- */
/* HISTÓRIA — MAIS COR E ELEGÂNCIA                         */
/* ------------------------------------------------------- */

.section-history {
  margin-top: 48px;
  padding: 32px;
  background: var(--accent-soft);
  border-radius: var(--radius);
  box-shadow: 0 6px 18px rgba(16, 24, 32, 0.08);
  border: 1px solid rgba(43,107,90,0.15);
}

.section-history h2 {
  margin-bottom: 20px;
  font-size: 1.6rem;
  color: var(--accent);
}

/* timeline */
.section-history .timeline {
  list-style: none;
  margin: 0;
  padding-left: 38px;
  border-left: 3px solid var(--accent);
  display: flex;
  flex-direction: column;
  gap: 26px;
}

.section-history .timeline li {
  position: relative;
  padding-left: 8px;
  font-size: 1.08rem;
  line-height: 1.62;
  color: #1a1a1a;
  max-width: 75ch;
  background: white;
  padding: 16px;
  border-radius: 10px;
  box-shadow:0 3px 12px rgba(0,0,0,0.05);
}

.section-history .timeline li strong {
  color: var(--accent);
  font-weight: 700;
}

.section-history .timeline li::before {
  content: "";
  position: absolute;
  left: -22px;
  top: 22px;
  width: 13px;
  height: 13px;
  background: var(--accent);
  border-radius: 50%;
  box-shadow: 0 0 0 4px rgba(43,107,90,0.2);
}

.section-history p {
  margin-top: 18px;
  font-size: 1.1rem;
  color: #333;
  max-width: 82ch;
}

/* ------------------------------------------------------- */
/* PERSONALIDADES — MAIS COR                               */
/* ------------------------------------------------------- */

.personalidades-section {
  margin-top: 48px;
}

.personalidades-section h2 {
  font-size: 1.6rem;
  margin-bottom: 10px;
  color: var(--accent);
}

.personalidades-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 26px;
  margin-top: 24px;
}

.personalidade-card {
  background: var(--card);
  border-radius: var(--radius);
  padding: 22px;
  box-shadow: 0 6px 18px rgba(0,0,0,0.08);
  transition: transform .25s, box-shadow .25s;
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 14px;
  border: 1px solid rgba(43,107,90,0.15);
}

.personalidade-card:hover {
  transform: translateY(-6px);
  box-shadow:0 8px 22px rgba(0,0,0,0.12);
}

.personalidade-card img {
  width: 150px;
  height: 150px;
  object-fit: cover;
  border-radius: 14px;
  margin: 0 auto;
  box-shadow: 0 4px 16px rgba(0,0,0,0.12);
  border: 4px solid var(--accent-soft);
}

.personalidade-card h3 {
  margin: 0;
  font-size: 1.23rem;
  font-weight: 700;
  color: var(--accent);
}

.personalidade-card p {
  font-size: 1.02rem;
  color: var(--muted);
  line-height: 1.48;
}

/* ------------------------------------------------------- */
/* FOOTER                                                  */
/* ------------------------------------------------------- */

.site-footer{
  margin-top:48px;
  padding:24px 0;
  border-top:1px solid rgba(0,0,0,0.05);
  font-size:.95rem;
  color:var(--muted);
  text-align:center;
}

/* ------------------------------------------------------- */
/* RESPONSIVIDADE                                          */
/* ------------------------------------------------------- */

@media (max-width:900px){
  .hero{grid-template-columns:1fr}
  .grid{grid-template-columns:repeat(2,1fr)}
  h1{font-size:1.6rem}
}

@media (max-width:700px){
  .section-history .timeline {
    padding-left: 24px;
    gap: 20px;
  }

  .section-history .timeline li::before {
    width: 11px;
    height: 11px;
    left: -18px;
  }
}

@media (max-width:480px){
  .grid{grid-template-columns:1fr}
  .container{padding:16px}

  .section-history {
    padding: 22px;
  }

  .personalidade-card img {
    width: 120px;
    height: 120px;
  }
}
/* ------------------------------------------------------- */
/* TEMA ESCURO                                             */
/* ------------------------------------------------------- */

.dark {
  --bg: #0f0f0f;
  --card: #1a1a1a;
  --accent: #4cc3a5;
  --accent-light: #5ee3c4;
  --accent-soft: #162b27;
  --muted: #c7c7c7;
  --focus: #ffd68a;
  color: #f7f7f7;
}

.dark body {
  background: var(--bg);
  color: #f7f7f7;
}

.dark p {
  color: #ddd;
}

.dark header.site-header {
  background: linear-gradient(90deg, #1b4f44, #2b6b5a);
  box-shadow: 0 4px 18px rgba(0, 0, 0, 0.8);
}

.dark nav.main-nav a {
  color: white;
  background: rgba(255,255,255,0.1);
}

.dark nav.main-nav a:hover {
  background: white;
  color: var(--accent);
}

.dark .card,
.dark .section-history,
.dark .personalidade-card {
  background: var(--card);
  border-color: rgba(255,255,255,0.08);
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.4);
}

.dark .section-history .timeline li {
  background: #222;
  color: #eee;
}
/* Botão do tema */
#theme-toggle {
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px;
  border-radius: 50%;
  transition: background 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
}

#theme-toggle:hover {
  background: rgba(0,0,0,0.07);
}

/* Ícone */
.theme-icon {
  width: 22px;
  height: 22px;
  display: block;
  position: relative;
}

/* Ícone do sol */
.theme-icon.sun {
  background: #facc15; /* amarelo */
  border-radius: 50%;
  box-shadow:
    0 -8px 0 #facc15,
    0 8px 0 #facc15,
    8px 0 0 #facc15,
    -8px 0 0 #facc15,
    6px 6px 0 #facc15,
    -6px 6px 0 #facc15,
    6px -6px 0 #facc15,
    -6px -6px 0 #facc15;
}

/* Ícone da lua */
.theme-icon.moon {
  background: #fff;
  border-radius: 50%;
  box-shadow: inset -6px 0 0 #000;
}
