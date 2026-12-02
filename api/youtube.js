<!doctype html>
<html lang="en" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#09090a">
<title>LOWDIEE — Studio</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>
/* =========================================================
   LOWDIEE — Studio  ·  v2 "Noir" (dark + red)
   Hero art: put hero.png / hero.jpg next to this file to replace
   the animated red silk in the subscribers card (see CONFIG).
   ========================================================= */
:root{
  --ease:cubic-bezier(.22,1,.36,1);
  --spring:cubic-bezier(.34,1.42,.64,1);
  --bg:#09090a;--side:#0e0e10;--surface:#141416;--card:#141416;--card-hover:#18181b;
  --line:#232327;--line2:#33333a;
  --text:#f4f4f5;--text2:rgba(244,244,245,.66);--text3:rgba(244,244,245,.4);
  --pill:#1c1c1f;--pill-on:#2f2f35;--pill-on-text:#fff;
  --accent:#ff2d46;--accent2:#ff6b7a;--accent-soft:rgba(255,45,70,.14);
  --green:#30d158;--track:#26262b;
  --shadow:0 24px 60px -30px rgba(0,0,0,.8);
  --glare:rgba(255,255,255,.045);--glass:var(--card);
  color-scheme:dark;
}
:root[data-theme=light]{
  --bg:#eceef1;--side:#f7f8fa;--surface:#ffffff;--card:#ffffff;--card-hover:#ffffff;
  --line:#e2e4e8;--line2:#cfd3d9;
  --text:#0f0f11;--text2:rgba(15,15,17,.64);--text3:rgba(15,15,17,.42);
  --pill:#eef0f3;--pill-on:#0f0f11;--pill-on-text:#fff;
  --green:#1fa94c;--track:#e6e8ec;
  --shadow:0 22px 50px -30px rgba(20,20,40,.28);
  --glare:rgba(255,45,70,.035);
  color-scheme:light;
}
*{box-sizing:border-box;margin:0;padding:0}
html{-webkit-text-size-adjust:100%}
body{font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","SF Pro Text",Inter,system-ui,sans-serif;color:var(--text);background:var(--bg);min-height:100svh;overflow-x:hidden;-webkit-font-smoothing:antialiased;letter-spacing:-.012em;transition:background .5s var(--ease),color .5s var(--ease)}
button{font:inherit;color:inherit;border:0;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent}
a{color:inherit;text-decoration:none;-webkit-tap-highlight-color:transparent}
button:focus-visible,a:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
svg{display:block}
.num{font-variant-numeric:tabular-nums}
::selection{background:var(--accent);color:#fff}
.glass{background:var(--card);border:1px solid var(--line)}

/* ---------- layout ---------- */
.app{display:grid;grid-template-columns:264px minmax(0,1fr);min-height:100svh}
.side{position:sticky;top:0;height:100svh;display:flex;flex-direction:column;padding:22px 16px 18px;background:var(--side);border-right:1px solid var(--line);overflow-y:auto;scrollbar-width:none;animation:slideL .9s var(--ease) backwards;transition:background .5s,border-color .5s}
.brand{display:flex;align-items:center;gap:10px;font-weight:800;font-size:21px;letter-spacing:-.06em;padding:4px 8px 22px}
.brand-mark{width:30px;height:30px;border-radius:9px;background:linear-gradient(180deg,#ff4258,#e3122d);display:grid;place-items:center;box-shadow:0 8px 22px -8px var(--accent),inset 0 1px 0 rgba(255,255,255,.3);flex:none}
.brand-mark svg{width:12px;height:12px;fill:#fff;margin-left:2px}
.brand sup{font-size:9px;font-weight:600;color:var(--text3);letter-spacing:.04em;margin-left:2px}
.cta{display:flex;align-items:center;justify-content:center;gap:10px;height:52px;border-radius:18px;background:linear-gradient(180deg,#ff3b52,#e3122d);color:#fff;font-weight:650;font-size:14.5px;box-shadow:0 16px 32px -14px rgba(255,45,70,.75),inset 0 1px 0 rgba(255,255,255,.28);margin-bottom:18px;transition:transform .5s var(--spring),box-shadow .4s}
.cta:hover{transform:translateY(-2px);box-shadow:0 22px 40px -14px rgba(255,45,70,.85),inset 0 1px 0 rgba(255,255,255,.28)}
.cta:active{transform:scale(.97)}
.cta svg{width:18px;height:18px;stroke:currentColor;fill:none;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.cta.spinning svg,.iconbtn.spinning svg,.dock-plus.spinning svg{animation:spin .9s var(--ease)}
.side-sec{font-size:10.5px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--text3);padding:14px 10px 8px}
.nav{position:relative;display:flex;flex-direction:column;gap:2px}
.nav-ind{position:absolute;left:0;right:0;top:0;height:50px;border-radius:15px;background:var(--pill);transition:transform .6s var(--spring),height .4s var(--ease),background .5s;z-index:0}
.navbtn{position:relative;z-index:1;display:flex;align-items:center;gap:12px;height:50px;padding:0 8px;border-radius:15px;font-size:14px;font-weight:560;color:var(--text2);transition:color .3s;text-align:left;width:100%}
.navbtn .ic{width:34px;height:34px;border-radius:11px;display:grid;place-items:center;flex:none;transition:background .45s var(--ease),color .3s,box-shadow .45s,transform .5s var(--spring)}
.navbtn svg{width:18px;height:18px;stroke:currentColor;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.navbtn:hover{color:var(--text)}
.navbtn:hover .ic{transform:scale(1.08)}
.navbtn.on{color:var(--text);font-weight:650}
.navbtn.on .ic{background:linear-gradient(180deg,#ff4258,#e3122d);color:#fff;box-shadow:0 8px 20px -8px var(--accent)}
.navbtn kbd{margin-left:auto;font:600 10.5px/1 inherit;color:var(--text3);padding:4px 7px;border:1px solid var(--line);border-radius:7px}
.side-foot{margin-top:auto;padding-top:18px;display:flex;flex-direction:column;gap:12px}
.side-foot .seg{display:flex}.side-foot .seg button{flex:1;justify-content:center}
.me-card{display:flex;align-items:center;gap:11px;padding:10px;border-radius:16px;background:var(--surface);border:1px solid var(--line);min-width:0;transition:background .5s,border-color .5s}
.me-card div{min-width:0}
.me-card b{display:block;font-size:14px;font-weight:650;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.me-card small{display:flex;align-items:center;gap:6px;font-size:11.5px;color:var(--text3);margin-top:2px}
.avatar{width:38px;height:38px;border-radius:12px;flex:none;overflow:hidden;background:linear-gradient(135deg,#3a3a40,#1c1c20);display:grid;place-items:center;font-weight:800;color:#fff;font-size:15px}
.avatar img{width:100%;height:100%;object-fit:cover}

.main{min-width:0;display:flex;flex-direction:column}
.topbar{position:sticky;top:0;z-index:6;display:flex;align-items:center;gap:14px;height:74px;padding:0 32px;background:color-mix(in srgb,var(--bg) 80%,transparent);-webkit-backdrop-filter:blur(18px) saturate(160%);backdrop-filter:blur(18px) saturate(160%);border-bottom:1px solid var(--line);animation:drop .9s var(--ease) .1s backwards;transition:background .5s,border-color .5s}
.m-brand{display:none}
.crumb{display:flex;align-items:center;gap:8px;font-size:15px;font-weight:650;white-space:nowrap}
.crumb span{color:var(--text3);font-weight:500}
.crumb b{display:inline-block;transition:opacity .3s,transform .4s var(--ease)}
.crumb b.out{opacity:0;transform:translateY(6px)}
.ask{flex:1;min-width:0;max-width:560px;margin:0 auto;display:flex;align-items:center;gap:11px;height:44px;padding:0 16px 0 7px;border-radius:14px;background:var(--surface);border:1px solid var(--line);overflow:hidden}
.orb{width:30px;height:30px;border-radius:10px;flex:none;background:radial-gradient(circle at 35% 30%,#ff8a96,#ff2d46 45%,#8c0016);position:relative;box-shadow:0 0 18px -2px rgba(255,45,70,.6);animation:orb 3.2s ease-in-out infinite}
.orb::after{content:'';position:absolute;inset:9px;border-radius:50%;background:#fff;opacity:.9;animation:orbDot 3.2s ease-in-out infinite}
.ask-text{font-size:13.5px;color:var(--text2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;transition:opacity .45s var(--ease),transform .45s var(--ease),filter .45s}
.ask-text.out{opacity:0;transform:translateY(8px);filter:blur(4px)}
.ask-text b{color:var(--text);font-weight:650}
.topright{display:flex;align-items:center;gap:8px}
.gpill{display:flex;align-items:center;gap:11px;height:44px;padding:0 14px 0 6px;border-radius:14px;background:var(--surface);border:1px solid var(--line);white-space:nowrap}
.gp-ic{width:32px;height:32px;border-radius:10px;background:var(--pill);display:grid;place-items:center;color:var(--accent)}
.gp-ic svg{width:15px;height:15px;fill:currentColor;margin-left:2px}
.gpill small{display:block;font-size:9.5px;font-weight:700;letter-spacing:.1em;color:var(--text3)}
.gpill b{font-size:14px;font-weight:700;letter-spacing:-.02em}
.gpill b span{color:var(--accent);font-weight:650}
.iconbtn{width:44px;height:44px;border-radius:14px;background:var(--surface);border:1px solid var(--line);display:grid;place-items:center;transition:transform .5s var(--spring),background .3s,border-color .3s}
.iconbtn:hover{transform:scale(1.06);border-color:var(--line2)}
.iconbtn:active{transform:scale(.94)}
.iconbtn svg{width:18px;height:18px;stroke:currentColor;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
#themeBtn{display:none}

/* segmented with sliding pill */
.seg{position:relative;display:inline-flex;padding:4px;border-radius:14px;background:var(--bg);border:1px solid var(--line);isolation:isolate;transition:background .5s,border-color .5s}
.seg .ind{position:absolute;left:0;top:3px;bottom:3px;width:0;border-radius:10px;background:var(--pill-on);z-index:-1;box-shadow:0 4px 14px rgba(0,0,0,.25);transition:transform .6s var(--spring),width .6s var(--spring),background .5s}
.seg button{position:relative;padding:8px 15px;border-radius:10px;font-size:13px;font-weight:600;color:var(--text2);white-space:nowrap;display:flex;align-items:center;gap:6px;transition:color .35s var(--ease)}
.seg button.on{color:var(--pill-on-text)}
.seg button svg{width:15px;height:15px;stroke:currentColor;fill:none;stroke-width:2}

.window{position:relative;width:100%;max-width:1320px;margin:0 auto;padding:34px 32px 20px;transition:height .7s var(--ease)}

.view{display:none}
.view.active{display:block}
.view.active .rise{animation:rise 1s var(--ease) backwards;animation-delay:calc(var(--i,0) * 60ms + 80ms)}

.view-head{display:flex;justify-content:space-between;align-items:flex-end;gap:20px;margin-bottom:26px;flex-wrap:wrap}
.eyebrow{font-size:13px;font-weight:600;color:var(--text3);margin-bottom:8px;display:flex;align-items:center;gap:8px}
.view-head h2{font-size:clamp(30px,3.8vw,46px);font-weight:700;letter-spacing:-.045em;line-height:1.02}
.dim{color:var(--text3)}
.chip{display:inline-flex;align-items:center;gap:8px;font-size:12px;font-weight:600;color:var(--text2);padding:8px 13px;border-radius:12px;background:var(--surface);border:1px solid var(--line);white-space:nowrap}
.live{width:7px;height:7px;border-radius:50%;background:var(--accent);box-shadow:0 0 0 0 var(--accent);animation:pulse 2.4s infinite}
.live.off{background:#ff9f0a;animation:none}

/* ---------- cards ---------- */
.grid{position:relative;display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:28px}
/* organic connections */
.links{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none;z-index:3;opacity:0;transition:opacity 1.2s var(--ease) .9s}
.links.on{opacity:1}
.links .wire{fill:none;stroke:var(--text3);stroke-width:1.5;stroke-linecap:round;stroke-dasharray:.1 6.5;animation:flow 1.8s linear infinite;transition:stroke .4s,stroke-width .4s}
.links .wire.hot{stroke:var(--accent);stroke-width:2.2}
.links .port{fill:var(--text);transition:fill .4s}
.links .ring2{fill:none;stroke:var(--text3);stroke-width:1;opacity:.6}
.links .packet{fill:var(--accent);filter:drop-shadow(0 0 5px var(--accent))}
.links g.hot .port{fill:var(--accent)}
.node{position:absolute;z-index:4;width:26px;height:26px;margin:-13px 0 0 -13px;border-radius:50%;overflow:hidden;pointer-events:none;background:linear-gradient(135deg,#3a3a40,#1c1c20);box-shadow:0 0 0 2px var(--bg),0 0 0 3.5px var(--accent),0 6px 14px rgba(0,0,0,.3);display:grid;place-items:center;font-size:11px;font-weight:800;color:#fff;opacity:0;transform:scale(.4);transition:opacity .6s var(--ease),transform .8s var(--spring)}
.links.on ~ .node{opacity:1;transform:scale(1)}
.node img{width:100%;height:100%;object-fit:cover}
@keyframes flow{to{stroke-dashoffset:-13.2}}
.card{position:relative;z-index:1;border-radius:24px;background:var(--card);padding:24px;overflow:hidden;min-width:0;border:1px solid var(--line);transition:background .5s var(--ease),border-color .4s,transform .7s var(--spring),box-shadow .6s var(--ease)}
:root[data-theme=light] .card{box-shadow:0 1px 2px rgba(20,20,40,.04)}
.card::before{content:'';position:absolute;inset:0;pointer-events:none;background:radial-gradient(420px circle at var(--mx,50%) var(--my,50%),var(--glare),transparent 42%);opacity:0;transition:opacity .5s var(--ease)}
.card:hover{background:var(--card-hover);border-color:var(--line2);transform:translateY(-3px);box-shadow:var(--shadow)}
.card:hover::before{opacity:1}
.s3{grid-column:span 3}.s4{grid-column:span 4}.s5{grid-column:span 5}.s6{grid-column:span 6}.s7{grid-column:span 7}.s8{grid-column:span 8}.s12{grid-column:span 12}
.label{font-size:13.5px;font-weight:600;color:var(--text2);display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.tag{font-size:11px;font-weight:600;padding:3px 9px;border-radius:999px;background:var(--pill);color:var(--text2)}
.tag.win{color:var(--accent);background:var(--accent-soft)}
.big{font-size:clamp(46px,6.4vw,92px);font-weight:700;letter-spacing:-.055em;line-height:1;margin:18px 0 10px}
.mid{font-size:clamp(32px,3.4vw,46px);font-weight:700;letter-spacing:-.045em;line-height:1;margin:22px 0 8px}
.sub{font-size:13px;color:var(--text3);line-height:1.45}
.sub b{color:var(--text2);font-weight:600}

/* hero (subscribers) */
#totalViews{font-size:clamp(44px,5vw,78px)}
.hero{--text:#fff;--text2:rgba(255,255,255,.72);--text3:rgba(255,255,255,.46);--track:rgba(255,255,255,.13);--pill:rgba(255,255,255,.09);
  color:#fff;background:#050506!important;border-color:#1d1d21!important;padding:0;display:flex;flex-direction:column;border-radius:30px;min-height:390px}
:root[data-theme=light] .hero{box-shadow:0 30px 60px -30px rgba(10,10,20,.55)!important}
.silk{position:absolute;inset:0;z-index:0;pointer-events:none;will-change:transform}
.silk svg{position:absolute;right:-10%;top:-28%;width:82%;height:150%;overflow:visible;-webkit-mask-image:linear-gradient(90deg,transparent 4%,#000 46%);mask-image:linear-gradient(90deg,transparent 4%,#000 46%)}
.silk img{position:absolute;right:0;top:0;width:70%;height:100%;object-fit:cover;opacity:0;transition:opacity 1.2s var(--ease);-webkit-mask-image:linear-gradient(90deg,transparent,#000 45%);mask-image:linear-gradient(90deg,transparent,#000 45%)}
.silk.has-img svg{display:none}.silk.has-img img{opacity:1}
.hero-body{position:relative;z-index:2;flex:1;display:flex;gap:28px;align-items:center;justify-content:space-between;padding:30px 32px 22px}
.goal-left{flex:1;min-width:0}
.hero .tag{background:rgba(255,255,255,.1);color:rgba(255,255,255,.8);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}
.hero .big{font-size:clamp(52px,6.6vw,100px)}
.goal-rail{position:relative;height:7px;border-radius:99px;background:var(--track);margin-top:22px;max-width:560px}
.goal-fill{position:absolute;left:0;top:0;bottom:0;width:0;border-radius:99px;background:linear-gradient(90deg,#b3001d,#ff2d46 60%,#ff7a85);box-shadow:0 0 18px rgba(255,45,70,.55);transition:width 2s var(--ease) .3s}
.goal-fill::after{content:'';position:absolute;right:-7px;top:50%;width:14px;height:14px;margin-top:-7px;border-radius:50%;background:#fff;box-shadow:0 0 0 5px rgba(255,45,70,.3),0 2px 10px rgba(0,0,0,.4)}
.goal-rail i{position:absolute;top:-4px;width:2px;height:15px;border-radius:2px;background:rgba(255,255,255,.16)}
.ticks{position:relative;height:18px;margin-top:10px;font-size:11px;font-weight:600;color:var(--text3);max-width:560px}
.ticks span{position:absolute;transform:translateX(-50%);transition:color .6s}
.ticks span:last-child{transform:translateX(-100%)}
.ticks span.hit{color:#fff}
.ring{position:relative;width:min(190px,28vw);aspect-ratio:1;flex:none;border-radius:50%;background:rgba(0,0,0,.28);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);box-shadow:inset 0 0 0 1px rgba(255,255,255,.08)}
.ring svg{width:100%;height:100%;transform:rotate(-90deg)}
.ring .trk{stroke:var(--track)}
.ring .val{transition:stroke-dashoffset 2.2s var(--ease) .35s;filter:drop-shadow(0 0 8px rgba(255,45,70,.6))}
.ring-c{position:absolute;inset:0;display:grid;place-content:center;text-align:center}
.ring-c b{font-size:clamp(26px,2.9vw,38px);font-weight:700;letter-spacing:-.05em}
.ring-c span{font-size:11px;font-weight:600;color:var(--text3);margin-top:2px}
.silver{background:linear-gradient(180deg,#fff 0%,#e9e9ee 60%,#a9a9b2 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.hero-acts{position:relative;z-index:2;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;padding:0 8px 8px}
.act{display:flex;flex-direction:column;justify-content:space-between;align-items:flex-start;height:96px;padding:15px 16px;border-radius:22px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.07);-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);color:#fff;font-size:14px;font-weight:650;text-align:left;transition:transform .55s var(--spring),background .35s}
.act:hover{transform:translateY(-3px);background:rgba(255,255,255,.12)}
.act:active{transform:scale(.97)}
.act svg{width:20px;height:20px;stroke:currentColor;fill:none;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;transition:transform .5s var(--spring)}
.act:hover svg{transform:translate(2px,-2px)}
.act.light{background:#fff;color:#0f0f11;border-color:#fff}
.act.light:hover{background:#fff}

.pair{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:20px}
.pair div{padding:12px 14px;border-radius:16px;background:var(--pill)}
.pair span{display:block;font-size:11px;font-weight:600;color:var(--text3)}
.pair b{display:block;font-size:19px;font-weight:700;letter-spacing:-.03em;margin-top:4px}

.bar1{height:6px;border-radius:99px;background:var(--track);margin-top:14px;overflow:hidden}
.bar1 span{display:block;height:100%;width:0;border-radius:99px;background:var(--accent);transition:width 1.8s var(--ease) .4s}

/* chart */
.chart-top{display:flex;justify-content:space-between;align-items:flex-start;gap:12px}
.chart{position:relative;height:200px;margin-top:22px;display:flex;align-items:flex-end;gap:clamp(3px,.6vw,8px)}
.chart .col{flex:1;height:100%;display:flex;align-items:flex-end;cursor:default}
.chart .bar{width:100%;min-height:3px;border-radius:8px 8px 4px 4px;background:linear-gradient(180deg,rgba(255,255,255,.42),rgba(255,255,255,.1));transform:scaleY(0);transform-origin:bottom;transition:transform 1.1s var(--spring),background .3s,opacity .3s}
:root[data-theme=light] .chart .bar{background:linear-gradient(180deg,rgba(15,15,17,.32),rgba(15,15,17,.08))}
.chart .bar.top{background:linear-gradient(180deg,#ff4258,rgba(255,45,70,.25));box-shadow:0 0 24px -4px rgba(255,45,70,.6)}
.chart.on .bar{transform:scaleY(1)}
.chart:hover .bar{opacity:.45}
.chart .col:hover .bar{opacity:1}
.avgline{position:absolute;left:0;right:0;border-top:1.5px dashed var(--text3);pointer-events:none;opacity:0;transition:opacity .8s 1s,bottom 1s var(--ease)}
.chart.on .avgline{opacity:.7}
.avgline span{position:absolute;right:0;top:-22px;font-size:11px;font-weight:600;color:var(--text2);background:var(--pill);padding:2px 8px;border-radius:99px;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}
.axis{display:flex;justify-content:space-between;margin-top:12px;font-size:11px;font-weight:600;color:var(--text3)}
.empty{display:grid;place-items:center;height:100%;width:100%;color:var(--text3);font-size:13px}

/* standout */
.standout{display:flex;flex-direction:column}
.thumb{position:relative;border-radius:20px;overflow:hidden;background:var(--pill);aspect-ratio:16/10;margin-top:16px}
.thumb img{width:100%;height:100%;object-fit:cover;transition:transform 1.2s var(--ease)}
.standout:hover .thumb img{transform:scale(1.07)}
.thumb .play{position:absolute;right:12px;bottom:12px;width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.85);color:#1d1d1f;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);transition:transform .5s var(--spring)}
.standout:hover .play{transform:scale(1.12)}
.play svg{width:14px;height:14px;fill:currentColor;margin-left:2px}
.st-title{font-size:16px;font-weight:650;letter-spacing:-.02em;margin-top:14px;line-height:1.3;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.stats{display:flex;gap:6px;flex-wrap:wrap;margin-top:12px}
.stats span{font-size:12px;font-weight:600;padding:6px 10px;border-radius:99px;background:var(--pill);color:var(--text2)}
.stats b{color:var(--text)}

/* rows */
.rows{margin-top:10px}
.row{display:grid;grid-template-columns:34px 48px minmax(0,1fr) 96px 86px 128px;gap:14px;align-items:center;padding:10px 12px;margin:0 -12px;border-radius:18px;transition:background .35s var(--ease),transform .6s var(--spring)}
a.row:hover{background:var(--pill);transform:scale(1.008)}
.rk{font-size:13px;font-weight:700;color:var(--text3);text-align:center}
.th{width:48px;aspect-ratio:9/16;border-radius:10px;overflow:hidden;background:var(--pill)}
.th img{width:100%;height:100%;object-fit:cover;transition:transform .8s var(--ease)}
a.row:hover .th img{transform:scale(1.12)}
.ttl{min-width:0}
.ttl b{display:block;font-size:15px;font-weight:600;letter-spacing:-.02em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ttl span{display:block;font-size:12px;color:var(--text3);margin-top:4px}
.cell{text-align:right;font-size:15px;font-weight:650;letter-spacing:-.02em}
.cell small{display:block;font-size:11px;color:var(--text3);font-weight:600;margin-top:3px}
.rate{display:flex;flex-direction:column;align-items:flex-end;gap:7px}
.rate .bar1{width:100%;margin:0;height:5px}
.thead{display:grid;grid-template-columns:34px 48px minmax(0,1fr) 96px 86px 128px;gap:14px;padding:0 0 10px;border-bottom:1px solid var(--line);font-size:11px;font-weight:700;color:var(--text3);text-transform:uppercase;letter-spacing:.06em}
.thead span:nth-child(n+4){text-align:right}
.compact .row{grid-template-columns:30px 40px minmax(0,1fr) 84px 76px}
.compact .th{width:40px}
.compact .rate .bar1{display:none}
.list-top{display:flex;justify-content:space-between;align-items:center;gap:10px}
.link{font-size:13px;font-weight:600;color:var(--accent);display:inline-flex;align-items:center;gap:4px;transition:gap .4s var(--spring)}
.link:hover{gap:8px}

.ins{display:flex;flex-direction:column;gap:2px;margin-top:10px}
.ins div{display:flex;justify-content:space-between;align-items:baseline;gap:12px;padding:13px 0;border-bottom:1px solid var(--line)}
.ins div:last-child{border-bottom:0}
.ins span{font-size:13px;color:var(--text2)}
.ins b{font-size:17px;font-weight:700;letter-spacing:-.03em;text-align:right}
.ins small{display:block;font-size:11px;font-weight:500;color:var(--text3);text-align:right;margin-top:2px;max-width:150px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}

/* shorts view */
.controls{display:flex;gap:10px;flex-wrap:wrap}
.summary{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:22px}
.summary .card{padding:18px 20px;border-radius:22px}
.summary b{display:block;font-size:clamp(22px,2.4vw,30px);font-weight:700;letter-spacing:-.04em;margin-top:8px}
.note{font-size:12px;color:var(--text3);margin-top:16px;text-align:center}

/* competitors */
.stack{display:grid;gap:20px}
.chans{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:20px}
.cchip{--c:#fff;display:inline-flex;align-items:center;gap:9px;padding:5px 14px 5px 5px;border-radius:99px;background:var(--pill);font-size:13px;font-weight:600;transition:opacity .45s var(--ease),transform .55s var(--spring),background .3s}
.cchip:hover{transform:translateY(-2px);background:var(--card-hover)}
.cchip.off{opacity:.35}
.cchip.off .av{filter:grayscale(1)}
.av{flex:none;width:26px;height:26px;border-radius:50%;overflow:hidden;background:linear-gradient(135deg,#e9e9ee,#8e8e94);display:grid;place-items:center;font-size:11px;font-weight:800;color:#1d1d1f;box-shadow:0 0 0 2px var(--c,transparent);transition:filter .4s}
.av img{width:100%;height:100%;object-fit:cover}
.you{flex:none;font-size:10px;font-weight:700;padding:2px 7px;border-radius:99px;background:var(--accent);color:#fff}
.lc{position:relative;height:280px;margin-top:22px;touch-action:pan-y}
.lc svg{width:100%;height:100%;overflow:visible}
.lc .gl{stroke:var(--line);stroke-dasharray:2 5}
.lc .yl{fill:var(--text3);font-size:11px;font-weight:600}
.lc .ln{fill:none;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;transition:opacity .3s}
.lc .ar{opacity:.16}
.lc .mk{stroke-width:2.5;stroke:rgba(30,30,32,.6)}
.lc .guide{stroke:var(--text2);stroke-dasharray:3 4;opacity:0;transition:opacity .2s}
.lc .hd{opacity:0;transition:opacity .2s;stroke:#fff;stroke-width:2}
.lc.hover .guide,.lc.hover .hd{opacity:1}
.lc-tip{position:absolute;top:6px;left:0;pointer-events:none;min-width:200px;padding:12px 14px;border-radius:16px;background:rgba(28,28,30,.88);color:#fff;-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px);font-size:12px;opacity:0;transform:translateY(6px) scale(.97);transition:opacity .25s,transform .4s var(--spring);z-index:5}
.lc.hover .lc-tip{opacity:1;transform:none}
.lc-tip h5{font-size:13px;font-weight:700}
.lc-tip small{display:block;font-size:10px;opacity:.55;margin:2px 0 8px;text-transform:uppercase;letter-spacing:.06em}
.lc-tip div{display:flex;align-items:center;gap:8px;padding:3px 0}
.lc-tip i{width:8px;height:8px;border-radius:50%;flex:none}
.lc-tip span{flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:140px}
.lc-tip b{font-variant-numeric:tabular-nums}
.lc-axis{display:flex;justify-content:space-between;margin:10px 0 0 48px;font-size:11px;font-weight:600;color:var(--text3)}
.card-head{display:flex;justify-content:space-between;align-items:flex-start;gap:14px;flex-wrap:wrap}
.bhead,.brow{display:grid;grid-template-columns:28px minmax(0,1fr) 170px 80px 80px 90px;gap:14px;align-items:center}
.bhead,.uhead{padding:16px 0 10px;border-bottom:1px solid var(--line);font-size:11px;font-weight:700;color:var(--text3);text-transform:uppercase;letter-spacing:.06em}
.bhead span:nth-child(n+3),.uhead span:nth-child(n+3){text-align:right}
.brow{padding:12px;margin:0 -12px;border-radius:18px;transition:background .35s var(--ease)}
a.brow:hover,.brow:hover{background:var(--pill)}
.brow.me{background:var(--accent-soft)}
.bname{display:flex;align-items:center;gap:12px;min-width:0}
.bname .av{width:38px;height:38px;font-size:14px}
.bname div{min-width:0}
.bname b{display:flex;align-items:center;gap:7px;font-size:15px;font-weight:650;letter-spacing:-.02em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bname small{display:block;font-size:12px;color:var(--text3);margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bavg{display:flex;flex-direction:column;align-items:flex-end;gap:7px;font-size:15px;font-weight:650}
.bavg .bar1{width:100%;margin:0;height:5px}
.bavg .bar1 span{background:var(--c)}
.uhead,.urow{display:grid;grid-template-columns:44px minmax(0,1fr) 92px 70px 84px 72px 70px;gap:14px;align-items:center}
.urow{padding:10px 12px;margin:0 -12px;border-radius:18px;transition:background .35s var(--ease),transform .6s var(--spring)}
a.urow:hover{background:var(--pill);transform:scale(1.006)}
.urow .th{width:44px}
.uch{display:flex;align-items:center;gap:6px;margin-top:5px;font-size:12px;color:var(--text3)}
.uch .av{width:16px;height:16px;font-size:8px;box-shadow:0 0 0 1.5px var(--c)}
.fmt{justify-self:end;font-size:11px;font-weight:700;padding:3px 9px;border-radius:99px;background:rgba(100,181,255,.18);color:#7cc0ff}
.fmt.short{background:rgba(255,100,130,.18);color:#ff7d97}
:root[data-theme=light] .fmt{color:#1769c2}:root[data-theme=light] .fmt.short{color:#c8264a}
.vs{font-weight:700}.vs.up{color:var(--green)}.vs.down{color:#ff7d97}
.more-btn{display:block;margin:16px auto 0;padding:12px 22px;border-radius:99px;background:var(--pill);font-size:13px;font-weight:600;transition:background .3s,transform .5s var(--spring)}
.more-btn:hover{background:var(--card-hover);transform:scale(1.04)}
.cmp-empty{padding:50px 20px;text-align:center;color:var(--text2);font-size:14px;line-height:1.6}
.cmp-empty code{font-size:12px;padding:2px 7px;border-radius:6px;background:var(--pill)}
.seg button .s{display:none}

/* find a hit */
.vthumb{position:relative;overflow:hidden;background:var(--pill)}
.vthumb .bgb{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:blur(22px) saturate(1.4);transform:scale(1.3);opacity:.85}
.vthumb .frame{position:relative;height:100%;aspect-ratio:9/16;margin:0 auto;overflow:hidden;box-shadow:0 10px 30px rgba(0,0,0,.35)}
.vthumb .frame img{width:100%;height:100%;object-fit:cover;transition:transform 1.2s var(--ease)}
.hits3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:18px}
.hit-card{position:relative;display:block;border-radius:26px;overflow:hidden;background:var(--card);border:1px solid rgba(255,255,255,.06);transition:transform .7s var(--spring),box-shadow .6s var(--ease),background .4s}
.hit-card:hover{transform:translateY(-6px) scale(1.012);box-shadow:0 30px 60px -28px rgba(0,0,0,.6);background:var(--card-hover)}
.hit-card:hover .frame img{transform:scale(1.08)}
.hit-card .vthumb{aspect-ratio:5/4}
.hit-card .vthumb::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 45%,rgba(0,0,0,.65));pointer-events:none}
.hit-media{position:relative}
.ttl .hot{display:inline-block;margin-top:0;color:#fff}
.hit-rank{position:absolute;z-index:2;top:12px;left:12px;padding:5px 11px;border-radius:99px;font-size:12px;font-weight:700;color:#fff;background:rgba(0,0,0,.35);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}
.hit-x{position:absolute;z-index:2;left:16px;bottom:12px;color:#fff;line-height:1}
.hit-x b{display:block;font-size:clamp(36px,4vw,52px);font-weight:800;letter-spacing:-.05em;text-shadow:0 4px 20px rgba(0,0,0,.4)}
.hit-x span{font-size:11px;font-weight:600;opacity:.8}
.hit-body{padding:16px 18px 18px}
.hit-title{font-size:15px;font-weight:650;letter-spacing:-.02em;line-height:1.3;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:2.6em}
.hit-body .stats{margin-top:12px}
.hrow,.hhead{display:grid;grid-template-columns:44px minmax(0,1fr) 92px 80px 130px 70px 66px;gap:14px;align-items:center}
.hhead{padding:16px 0 10px;border-bottom:1px solid var(--line);font-size:11px;font-weight:700;color:var(--text3);text-transform:uppercase;letter-spacing:.06em}
.hhead span:nth-child(n+3){text-align:right}
.hrow{padding:10px 12px;margin:0 -12px;border-radius:18px;transition:background .35s var(--ease),transform .6s var(--spring)}
a.hrow:hover{background:var(--pill);transform:scale(1.006)}
.hrow .th{width:44px}
.hot{display:inline-block;vertical-align:2px;margin-left:6px;font-size:10px;font-weight:800;letter-spacing:.04em;padding:2px 7px;border-radius:99px;background:linear-gradient(90deg,#ff9f0a,#ff375f);color:#fff}
.vph{display:flex;flex-direction:column;align-items:flex-end;gap:7px;font-size:15px;font-weight:650}
.vph .bar1{width:100%;height:5px;margin:0}
.vph small{font-size:11px;font-weight:600;color:var(--text3);margin-top:-5px}
.vph .bar1 span{background:linear-gradient(90deg,#ff9f0a,#ff375f)}
.hit-tools{display:flex;gap:10px;flex-wrap:wrap}
.best-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:14px;margin-top:18px}
.best{display:block;border-radius:22px;overflow:hidden;background:var(--pill);transition:transform .7s var(--spring),background .4s}
.best:hover{transform:translateY(-4px);background:var(--card-hover)}
.best:hover .frame img{transform:scale(1.08)}
.best .vthumb{aspect-ratio:1/1}
.best-top{display:flex;align-items:center;gap:8px;padding:12px 12px 10px;font-size:12.5px;font-weight:650;min-width:0}
.best-top span:last-child{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.best p{padding:10px 12px 0;font-size:13px;font-weight:600;line-height:1.3;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:2.6em}
.best small{display:block;padding:6px 12px 12px;font-size:12px;color:var(--text3)}
.best small b{color:var(--text)}

/* dock (mobile only) */
.dock{display:none;position:fixed;left:50%;bottom:max(16px,env(safe-area-inset-bottom));z-index:8;align-items:center;gap:6px;padding:6px;border-radius:22px;transform:translateX(-50%);background:color-mix(in srgb,var(--surface) 86%,transparent);-webkit-backdrop-filter:blur(20px) saturate(160%);backdrop-filter:blur(20px) saturate(160%);border:1px solid var(--line);box-shadow:0 20px 50px -20px rgba(0,0,0,.6);animation:dockIn 1.1s var(--ease) .4s backwards}
.dock .seg{background:transparent;border:0;padding:0}
.dock .seg .ind{top:0;bottom:0;border-radius:16px;background:linear-gradient(180deg,#ff4258,#e3122d);box-shadow:0 8px 20px -8px var(--accent)}
.dock .seg button{padding:13px 18px;font-size:14px;border-radius:16px}
.dock .seg button.on{color:#fff}
.dock-plus{width:46px;height:46px;border-radius:16px;background:var(--pill);display:grid;place-items:center;transition:transform .5s var(--spring)}
.dock-plus:active{transform:scale(.92)}
.dock-plus svg{width:19px;height:19px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round}

.foot{font-size:12px;color:var(--text3);text-align:center;padding:10px 0 34px}
.foot b{color:var(--text2);font-weight:600}

.toast{position:fixed;left:50%;top:22px;z-index:20;transform:translate(-50%,-140%);padding:12px 18px;border-radius:999px;font-size:13px;font-weight:600;background:rgba(30,30,32,.82);color:#fff;-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px);transition:transform .7s var(--spring);max-width:calc(100% - 32px);text-align:center}
.toast.show{transform:translate(-50%,0)}
.tip{position:fixed;z-index:30;pointer-events:none;padding:10px 12px;border-radius:14px;font-size:12px;line-height:1.4;background:rgba(28,28,30,.86);color:#fff;-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px);opacity:0;transform:translate(-50%,calc(-100% - 6px)) scale(.94);transition:opacity .25s,transform .35s var(--spring);max-width:240px}
.tip.show{opacity:1;transform:translate(-50%,calc(-100% - 14px)) scale(1)}
.tip b{display:block;font-size:15px}

.skel{color:transparent!important;background:linear-gradient(90deg,var(--pill) 25%,var(--card-hover) 50%,var(--pill) 75%);background-size:200% 100%;animation:shimmer 1.4s infinite;border-radius:12px;display:inline-block;min-width:3ch}

@keyframes spin{to{transform:rotate(360deg)}}
@keyframes pulse{0%{box-shadow:0 0 0 0 rgba(255,45,70,.6)}70%{box-shadow:0 0 0 9px rgba(255,45,70,0)}100%{box-shadow:0 0 0 0 rgba(255,45,70,0)}}
@keyframes orb{50%{transform:scale(.92) rotate(8deg);box-shadow:0 0 26px 0 rgba(255,45,70,.75)}}
@keyframes orbDot{50%{transform:scale(.6);opacity:.6}}
@keyframes rise{from{opacity:0;transform:translateY(26px) scale(.975);filter:blur(8px)}}
@keyframes drop{from{opacity:0;transform:translateY(-30px) scale(.96)}}
@keyframes slideL{from{opacity:0;transform:translateX(-30px)}}
@keyframes dockIn{from{opacity:0;transform:translate(-50%,60px) scale(.9)}}
@keyframes shimmer{to{background-position:-200% 0}}

/* ---------- responsive ---------- */
@media (max-width:1280px){
  .gpill{display:none}
}
@media (max-width:1180px){
  .s3{grid-column:span 6}.s4,.s5{grid-column:span 6}.s7,.s8{grid-column:span 12}
  .standout-wrap,.ins-wrap{grid-column:span 6}
  #cTotal{grid-column:span 12}
  .grid{grid-auto-flow:row dense}
}
@media (max-width:1000px){
  .app{grid-template-columns:minmax(0,1fr)}
  .side{display:none}
  .dock{display:flex}
  .m-brand{display:flex;align-items:center}
  .m-brand .brand-mark{width:34px;height:34px;border-radius:11px}
  .crumb span{display:none}
  #themeBtn{display:grid}
  .topbar{padding:0 20px;height:66px}
  .window{padding:26px 20px 110px}
}
@media (max-width:600px){
  .dock .seg button{padding:12px 12px;font-size:13.5px}
  .seg button .l{display:none}.seg button .s{display:inline}
}
@media (max-width:820px){
  .hits3{grid-template-columns:none;grid-auto-flow:column;grid-auto-columns:80%;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;margin:18px -20px 0;padding:0 20px 6px}
  .hits3 > *{scroll-snap-align:center}
  .hhead{display:none}
  .hrow{grid-template-columns:38px minmax(0,1fr) 64px 50px;gap:10px}
  .hrow .th{width:38px}
  .hrow .c-posted,.hrow .c-views,.hrow .c-rate{display:none}
  .vph .bar1{display:none}
  .best-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
  .bhead{display:none}
  .brow{grid-template-columns:18px minmax(0,1fr) 70px 52px;gap:8px}
  .bname{gap:9px}.bname .av{width:30px;height:30px}.bname b{font-size:14px}.bname small{font-size:11px}
  .card .seg button{padding:8px 11px;font-size:12.5px}
  .card-head .seg{max-width:100%;overflow-x:auto;scrollbar-width:none}
  .brow .c-tv,.brow .c-posted{display:none}
  .bavg .bar1{display:none}
  .uhead{display:none}
  .urow{grid-template-columns:38px minmax(0,1fr) 62px 52px;gap:10px}
  .urow .th{width:38px}
  .urow .c-posted,.urow .c-fmt,.urow .c-rate{display:none}
  .lc{height:230px}
  .ask{display:none}
  .topbar{gap:10px;padding:0 14px}
  .crumb{flex:1}
  .window{padding:20px 14px 110px}
  .grid{gap:24px}
  .s4,.s5,.s6,.standout-wrap,.ins-wrap{grid-column:span 12}
  .card{padding:20px;border-radius:24px}
  .hero-body{flex-direction:column-reverse;align-items:stretch;padding:22px 20px 18px;gap:18px}
  .ring{width:140px;margin:0 auto}
  .silk svg{width:150%;right:-40%;top:-12%;height:135%;-webkit-mask-image:linear-gradient(180deg,#000 35%,transparent 92%);mask-image:linear-gradient(180deg,#000 35%,transparent 92%)}
  .hero{min-height:0;border-radius:26px}
  .act{height:82px;padding:12px 13px;font-size:13px;border-radius:18px}
  .summary{grid-template-columns:1fr 1fr}
  .thead{display:none}
  .row,.compact .row{grid-template-columns:24px 40px minmax(0,1fr) 70px 58px;gap:10px}
  .th{width:40px}
  .row .c-likes{display:none}
  .rate .bar1{display:none}
  .cell{font-size:14px}
  .ttl b{white-space:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;line-height:1.25;font-size:14px}
  .dock .seg button{padding:12px 16px;font-size:14px}
  .view-head{margin-bottom:18px}
}
@media (max-width:420px){
  .s3{grid-column:span 6}
  .card{padding:16px}
  .mid{font-size:28px;margin-top:16px}
  .label{font-size:12.5px}
  .tag{font-size:10px;padding:2px 7px}
  .row,.compact .row{grid-template-columns:20px 36px minmax(0,1fr) 62px 52px;gap:9px}
  .th{width:36px}
}
@media (prefers-reduced-motion:reduce){
  *,*::before,*::after{animation-duration:.01ms!important;animation-delay:0s!important;transition-duration:.01ms!important;transition-delay:0s!important}
}
</style>
</head>
<body>

<div class="app">
  <aside class="side" aria-label="Sections">
    <p class="side-sec" style="padding-top:6px">Dashboard</p>
    <nav class="nav" id="nav"><span class="nav-ind" id="navInd"></span>
      <button class="navbtn on" data-go="overview"><span class="ic"><svg viewBox="0 0 24 24"><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg></span>Overview<kbd>1</kbd></button>
      <button class="navbtn" data-go="shorts"><span class="ic"><svg viewBox="0 0 24 24"><path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/></svg></span>Top Shorts<kbd>2</kbd></button>
      <button class="navbtn" data-go="competitors"><span class="ic"><svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/></svg></span>Competitors<kbd>3</kbd></button>
      <button class="navbtn" data-go="hits"><span class="ic"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></svg></span>Find a Hit<kbd>4</kbd></button>
    </nav>
    <p class="side-sec">Links</p>
    <a class="navbtn" id="ytLink" href="https://www.youtube.com" target="_blank" rel="noopener noreferrer"><span class="ic"><svg viewBox="0 0 24 24"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg></span>Open on YouTube</a>
    <div class="side-foot">
      <div class="seg theme-seg" id="themeSeg"><span class="ind"></span>
        <button data-theme="dark" aria-label="Dark theme"><svg viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg><span>Dark</span></button>
        <button data-theme="light" aria-label="Light theme"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg><span>Light</span></button>
      </div>
      <div class="me-card"><div class="avatar" id="avatar">L</div><div><b id="chName">LOWDIEE</b><small><i class="live" id="liveDot2"></i>YouTube Shorts</small></div></div>
    </div>
  </aside>

  <div class="main">
    <header class="topbar" id="topbar">
      <div class="crumb"><span>lowdiee /</span><b id="crumb">Overview</b></div>
      <div class="ask" title="Channel insights"><span class="orb"></span><span class="ask-text" id="askText">Syncing your channel…</span></div>
      <div class="topright">
        <div class="gpill"><span class="gp-ic"><svg viewBox="0 0 24 24"><path d="M6 4l14 8-14 8z"/></svg></span><div><small>SUBSCRIBERS</small><b class="num" id="gpSubs">—</b></div></div>
        <button class="iconbtn" id="themeBtn" aria-label="Toggle theme"><svg viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg></button>
      </div>
    </header>

      <main class="window" id="window">


        <!-- ================= OVERVIEW ================= -->
        <section class="view active" data-view="overview">
          <div class="view-head rise" style="--i:0">
            <div><p class="eyebrow">Channel overview</p><h2>Your Shorts, <span class="dim">at a glance.</span></h2></div>
            <span class="chip"><i class="live" id="liveDot"></i><span id="updated">Syncing…</span></span>
          </div>

          <div class="grid" id="ovGrid">
          <svg class="links" id="links" aria-hidden="true"></svg>
            <article class="card hero s8 rise" id="goalCard" style="--i:1">
              <div class="silk" id="silk" aria-hidden="true"><img id="heroImg" alt="">
                <svg viewBox="0 0 600 500" preserveAspectRatio="xMidYMid slice">
                  <defs>
                    <linearGradient id="sk1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff6b79"/><stop offset=".42" stop-color="#ff1f3a"/><stop offset="1" stop-color="#4d000e"/></linearGradient>
                    <linearGradient id="sk2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffb0b8"/><stop offset=".5" stop-color="#ff2d46"/><stop offset="1" stop-color="#7a0015"/></linearGradient>
                    <linearGradient id="sk3" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c4001f"/><stop offset=".6" stop-color="#5c000f"/><stop offset="1" stop-color="#120003"/></linearGradient>
                    <radialGradient id="skGlow"><stop offset="0" stop-color="#ff2d46" stop-opacity=".5"/><stop offset="1" stop-color="#ff2d46" stop-opacity="0"/></radialGradient>
                    <filter id="skSoft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.5"/></filter>
                    <filter id="skBlur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="16"/></filter>
                    <filter id="skLine" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3"/></filter>
                  </defs>
                  <g>
                    <ellipse cx="440" cy="230" rx="280" ry="230" fill="url(#skGlow)"/>
                    <path fill="url(#sk3)" filter="url(#skBlur)" d="M200,140 C300,260 380,330 480,360 C560,384 600,350 640,380 L640,520 L260,520 C300,440 250,300 200,140 Z"><animate attributeName="d" dur="17s" repeatCount="indefinite" values="M200,140 C300,260 380,330 480,360 C560,384 600,350 640,380 L640,520 L260,520 C300,440 250,300 200,140 Z;M188,162 C310,252 402,342 492,372 C572,398 612,362 640,392 L640,520 L250,520 C290,430 240,312 188,162 Z;M200,140 C300,260 380,330 480,360 C560,384 600,350 640,380 L640,520 L260,520 C300,440 250,300 200,140 Z" keyTimes="0;.5;1" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1"/></path>
                    <path fill="url(#sk1)" filter="url(#skSoft)" d="M150,-20 C260,60 300,170 420,210 C500,236 560,200 640,240 L640,330 C560,300 500,330 420,300 C300,262 230,150 120,40 Z"><animate attributeName="d" dur="13s" repeatCount="indefinite" values="M150,-20 C260,60 300,170 420,210 C500,236 560,200 640,240 L640,330 C560,300 500,330 420,300 C300,262 230,150 120,40 Z;M175,-20 C285,85 315,150 432,232 C512,282 572,218 640,262 L640,352 C572,322 512,362 432,322 C318,250 252,172 140,42 Z;M150,-20 C260,60 300,170 420,210 C500,236 560,200 640,240 L640,330 C560,300 500,330 420,300 C300,262 230,150 120,40 Z" keyTimes="0;.5;1" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1"/></path>
                    <path fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="5" filter="url(#skLine)" d="M150,-20 C260,60 300,170 420,210 C500,236 560,200 640,240"><animate attributeName="d" dur="13s" repeatCount="indefinite" values="M150,-20 C260,60 300,170 420,210 C500,236 560,200 640,240;M175,-20 C285,85 315,150 432,232 C512,282 572,218 640,262;M150,-20 C260,60 300,170 420,210 C500,236 560,200 640,240" keyTimes="0;.5;1" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1"/></path>
                    <path fill="url(#sk2)" filter="url(#skSoft)" opacity=".92" d="M262,-20 C332,70 362,120 452,140 C542,160 582,100 640,120 L640,182 C582,172 542,222 452,207 C372,192 322,112 232,10 Z"><animate attributeName="d" dur="11s" repeatCount="indefinite" values="M262,-20 C332,70 362,120 452,140 C542,160 582,100 640,120 L640,182 C582,172 542,222 452,207 C372,192 322,112 232,10 Z;M282,-20 C342,60 384,142 462,157 C547,172 592,122 640,142 L640,197 C592,187 547,237 462,224 C382,212 332,132 252,12 Z;M262,-20 C332,70 362,120 452,140 C542,160 582,100 640,120 L640,182 C582,172 542,222 452,207 C372,192 322,112 232,10 Z" keyTimes="0;.5;1" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1"/></path>
                    <path fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="3" filter="url(#skLine)" d="M232,10 C322,112 372,192 452,207 C542,222 582,172 640,182"><animate attributeName="d" dur="11s" repeatCount="indefinite" values="M232,10 C322,112 372,192 452,207 C542,222 582,172 640,182;M252,12 C332,132 382,212 462,224 C547,237 592,187 640,197;M232,10 C322,112 372,192 452,207 C542,222 582,172 640,182" keyTimes="0;.5;1" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1"/></path>
                  </g>
                </svg>
              </div>
              <div class="hero-body">
                <div class="goal-left">
                  <p class="label">Subscribers <span class="tag">Goal · Silver 100K</span></p>
                  <div class="big num silver" id="subs"><span class="skel">000,000</span></div>
                  <p class="sub" id="toGo">&nbsp;</p>
                  <div class="goal-rail"><div class="goal-fill" id="goalFill"></div><i style="left:25%"></i><i style="left:50%"></i><i style="left:75%"></i></div>
                  <div class="ticks" id="ticks"><span style="left:0;transform:none">0</span><span style="left:25%" data-v="25000">25K</span><span style="left:50%" data-v="50000">50K</span><span style="left:75%" data-v="75000">75K</span><span style="left:100%" data-v="100000">100K</span></div>
                </div>
                <div class="ring">
                  <svg viewBox="0 0 120 120"><defs><linearGradient id="silverG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#ff7a85"/><stop offset="1" stop-color="#ff2d46"/></linearGradient></defs>
                    <circle class="trk" cx="60" cy="60" r="52" fill="none" stroke-width="8"/>
                    <circle class="val" id="ringVal" cx="60" cy="60" r="52" fill="none" stroke="url(#silverG)" stroke-width="8" stroke-linecap="round" stroke-dasharray="326.73" stroke-dashoffset="326.73"/>
                  </svg>
                  <div class="ring-c"><b class="num" id="goalPct">—</b><span>of 100K</span></div>
                </div>
              </div>
              <div class="hero-acts">
                <a class="act light" id="heroYt" href="https://www.youtube.com" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg><span>Open channel</span></a>
                <button class="act" data-go="shorts"><svg viewBox="0 0 24 24"><path d="M17 7 7 17M16 17H7V8"/></svg><span>Top Shorts</span></button>
                <button class="act" data-go="hits"><svg viewBox="0 0 24 24"><path d="M4 8h14l-4-4M20 16H6l4 4"/></svg><span>Find a Hit</span></button>
              </div>
            </article>

            <article class="card s4 rise" id="cTotal" style="--i:2">
              <p class="label">Total channel views</p>
              <div class="big num" id="totalViews"><span class="skel">000M</span></div>
              <p class="sub num" id="totalViewsFull">&nbsp;</p>
              <div class="pair"><div><span>Views per sub</span><b class="num" id="viewsPerSub">—</b></div><div><span>Uploads</span><b class="num" id="videoCount">—</b></div></div>
            </article>

            <article class="card s3 rise" id="cAvg" style="--i:3">
              <p class="label">Avg views / Short <span class="tag win" data-win>28D</span></p>
              <div class="mid num" id="avgViews">—</div>
              <p class="sub" id="avgNote">&nbsp;</p>
            </article>
            <article class="card s3 rise" id="cLike" style="--i:4">
              <p class="label">Like rate <span class="tag win" data-win>28D</span></p>
              <div class="mid num" id="likeRate">—</div>
              <div class="bar1"><span id="likeBar"></span></div>
              <p class="sub" style="margin-top:10px" id="likeNote">&nbsp;</p>
            </article>
            <article class="card s3 rise" id="cLikes" style="--i:5">
              <p class="label">Likes <span class="tag win" data-win>28D</span></p>
              <div class="mid num" id="likes28">—</div>
              <p class="sub" id="likesNote">&nbsp;</p>
            </article>
            <article class="card s3 rise" id="cPosted" style="--i:6">
              <p class="label">Shorts posted <span class="tag win" data-win>28D</span></p>
              <div class="mid num" id="posted">—</div>
              <p class="sub" id="postedNote">&nbsp;</p>
            </article>

            <article class="card s8 rise" id="cChart" style="--i:7">
              <div class="chart-top">
                <div><p class="label">Views per Short <span class="tag win" data-win>28D</span></p><p class="sub" style="margin-top:6px" id="chartNote">Oldest → newest. Hover a bar.</p></div>
                <span class="chip num" id="chartSum">—</span>
              </div>
              <div class="chart" id="chart"><div class="empty">Loading…</div></div>
              <div class="axis"><span id="axisL">&nbsp;</span><span id="axisR">&nbsp;</span></div>
            </article>

            <a class="card s4 standout standout-wrap rise" id="standout" style="--i:8" href="#" target="_blank" rel="noopener noreferrer">
              <p class="label">Standout Short <span class="tag win" data-win>28D</span></p>
              <div class="thumb"><img id="stImg" alt="" loading="lazy"><span class="play"><svg viewBox="0 0 24 24"><path d="M6 4l14 8-14 8z"/></svg></span></div>
              <p class="st-title" id="stTitle">—</p>
              <div class="stats" id="stStats"></div>
            </a>

            <article class="card s8 rise" id="cLatest" style="--i:9">
              <div class="list-top"><p class="label">Latest Shorts</p><button class="link" data-go="shorts">See top 10 / 25 <span>→</span></button></div>
              <div class="rows compact" id="latestRows"></div>
            </article>

            <article class="card s4 ins-wrap rise" id="cInsights" style="--i:10">
              <p class="label">Insights <span class="tag win" data-win>28D</span></p>
              <div class="ins" id="insights"></div>
            </article>
          </div>
        </section>

        <!-- ================= TOP SHORTS ================= -->
        <section class="view" data-view="shorts">
          <div class="view-head rise" style="--i:0">
            <div><p class="eyebrow">Top Shorts</p><h2 id="shortsTitle">Your latest <span class="dim">10 Shorts.</span></h2></div>
            <div class="controls">
              <div class="seg" id="countSeg"><span class="ind"></span><button data-n="10" class="on">Top 10</button><button data-n="25">Top 25</button></div>
              <div class="seg" id="sortSeg"><span class="ind"></span><button data-sort="date" class="on">Latest</button><button data-sort="views">Views</button><button data-sort="rate">Like %</button></div>
            </div>
          </div>
          <div class="summary">
            <div class="card rise" style="--i:1"><p class="label">Views</p><b class="num" id="sumViews">—</b></div>
            <div class="card rise" style="--i:2"><p class="label">Avg / Short</p><b class="num" id="sumAvg">—</b></div>
            <div class="card rise" style="--i:3"><p class="label">Likes</p><b class="num" id="sumLikes">—</b></div>
            <div class="card rise" style="--i:4"><p class="label">Like %</p><b class="num" id="sumRate">—</b></div>
          </div>
          <div class="rise" style="--i:5">
            <div class="thead"><span>#</span><span></span><span>Short</span><span>Views</span><span>Likes</span><span>Like %</span></div>
            <div class="rows" id="topRows"></div>
          </div>
          <p class="note" id="shortsNote"></p>
        </section>

        <!-- ================= COMPETITORS ================= -->
        <section class="view" data-view="competitors">
          <div class="view-head rise" style="--i:0">
            <div><p class="eyebrow">Competitors</p><h2>How you <span class="dim">stack up.</span></h2></div>
            <span class="chip"><i class="live off" id="compDot"></i><span id="compUpdated">Waiting…</span></span>
          </div>
          <div id="compBody">
            <div class="chans rise" id="chans" style="--i:1"></div>
            <div class="stack">
              <article class="card rise" style="--i:2">
                <div class="card-head">
                  <div><p class="label" id="lcLabel">Views from Shorts by upload day <span class="tag win">28D</span></p><p class="sub" style="margin-top:6px" id="lcNote">5-day average · hover the chart</p></div>
                  <div class="seg" id="cmpModeSeg"><span class="ind"></span><button data-m="views" class="on">Views</button><button data-m="posts">Shorts posted</button></div>
                </div>
                <div class="lc" id="lc"><svg id="lcSvg"></svg><div class="lc-tip" id="lcTip"></div></div>
                <div class="lc-axis" id="lcAxis"></div>
              </article>
              <article class="card rise" style="--i:3">
                <div class="card-head">
                  <p class="label">Leaderboard <span class="tag win">28D · Shorts</span></p>
                  <div class="seg" id="lbSeg"><span class="ind"></span><button data-s="avg" class="on">Avg views</button><button data-s="subs">Subs</button><button data-s="rate">Like %</button><button data-s="posted">Posted</button></div>
                </div>
                <div class="bhead"><span>#</span><span>Channel</span><span>Avg views / Short</span><span>Like %</span><span>Shorts</span><span>Total views</span></div>
                <div id="board"></div>
              </article>
              <article class="card rise" style="--i:4">
                <div class="card-head">
                  <div><p class="label">Competitors' latest uploads</p><p class="sub" style="margin-top:6px">“vs avg” = views compared to that channel's usual video of the same format.</p></div>
                  <div class="seg" id="fmtSeg"><span class="ind"></span><button data-f="all" class="on">All</button><button data-f="short">Shorts</button><button data-f="long">Long</button></div>
                </div>
                <div class="uhead"><span></span><span>Video</span><span>Posted</span><span>Format</span><span>Views</span><span>Like %</span><span>vs avg</span></div>
                <div id="uploads"></div>
                <button class="more-btn" id="upMore" hidden>Show more</button>
              </article>
            </div>
          </div>
        </section>

        <!-- ================= FIND A HIT ================= -->
        <section class="view" data-view="hits">
          <div class="view-head rise" style="--i:0">
            <div><p class="eyebrow">Find a Hit</p><h2>What's taking off <span class="dim">right now.</span></h2></div>
            <span class="chip"><i class="live off" id="hitsDot"></i><span id="hitsUpdated">Waiting…</span></span>
          </div>
          <div id="hitsBody">
            <div class="chans rise" id="hchans" style="--i:1"></div>
            <div class="stack">
              <article class="card rise" style="--i:2">
                <p class="label">Top outliers <span class="tag win">Last 3 days</span></p>
                <p class="sub" style="margin-top:6px">Shorts that beat their channel's usual views by the most.</p>
                <div class="hits3" id="hits3"></div>
              </article>
              <article class="card rise" style="--i:3">
                <div class="card-head">
                  <div><p class="label">Fresh Shorts</p><p class="sub" style="margin-top:6px">Views / hour = how fast a Short is gaining views since it went live.</p></div>
                  <div class="hit-tools">
                    <div class="seg" id="hWinSeg"><span class="ind"></span><button data-w="24">24h</button><button data-w="72" class="on">3 days</button><button data-w="168">7 days</button></div>
                    <div class="seg" id="hSortSeg"><span class="ind"></span><button data-s="vph" class="on">Fastest</button><button data-s="out">Outlier</button><button data-s="new">Newest</button><button data-s="rate">Like %</button></div>
                  </div>
                </div>
                <div class="hhead"><span></span><span>Short</span><span>Posted</span><span>Views</span><span>Views / hour</span><span>Like %</span><span>Outlier</span></div>
                <div id="hitRows"></div>
                <button class="more-btn" id="hitMore" hidden>Show more</button>
              </article>
              <article class="card rise" style="--i:4">
                <p class="label">Best of each channel <span class="tag win">28D</span></p>
                <p class="sub" style="margin-top:6px">The most viewed Short per channel in the last 28 days.</p>
                <div class="best-grid" id="bestGrid"></div>
              </article>
            </div>
          </div>
        </section>

      </main>

      <p class="foot"><b>LOWDIEE</b> Studio · <span id="footMode">Live data from YouTube</span> · <span id="year"></span></p>
  </div>
</div>

<nav class="dock" id="dock" aria-label="Views">
  <div class="seg" id="dockSeg"><span class="ind"></span><button data-go="overview" class="on"><span class="l">Overview</span><span class="s">Home</span></button><button data-go="shorts"><span class="l">Top Shorts</span><span class="s">Shorts</span></button><button data-go="competitors"><span class="l">Competitors</span><span class="s">Rivals</span></button><button data-go="hits"><span class="l">Find a Hit</span><span class="s">Hits</span></button></div>
  <button class="dock-plus" id="refreshDock" aria-label="Refresh data"><svg viewBox="0 0 24 24"><path d="M21 12a9 9 0 1 1-2.6-6.4M21 4v5h-5"/></svg></button>
</nav>

<div class="toast" id="toast" role="status"></div>
<div class="tip" id="tip"></div>

<script>
'use strict';
/* ================== CONFIG — edit freely ================== */
const CONFIG = {
  api: '/api/youtube',                 // your existing Vercel endpoint
  competitorsApi: '/api/competitors',  // api/competitors.js in your repo
  hitsApi: '/api/inspiration',         // api/inspiration.js in your repo (Find a Hit)
  heroImage: 'hero.png',               // optional: put hero.png next to this file to replace the red silk art
  goal: 100000,                        // Silver button
  windowDays: 28,
  autoRefreshMinutes: 10
};
/* ========================================================== */

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(pointer:fine)').matches;
const params = new URLSearchParams(location.search);
const DEMO = params.has('demo') || location.protocol === 'file:';
const store = { get(k){try{return localStorage.getItem(k)}catch{return null}}, set(k,v){try{localStorage.setItem(k,v)}catch{}} };

/* ---------- formatting ---------- */
const N = x => { const n = Number(x); return isFinite(n) ? n : 0 };
const full = n => Math.round(N(n)).toLocaleString('en-US');
const compact = n => { n = N(n); const a = Math.abs(n);
  if (a >= 1e9) return (n/1e9).toFixed(2).replace(/\.?0+$/,'') + 'B';
  if (a >= 1e6) return (n/1e6).toFixed(a >= 1e7 ? 1 : 2).replace(/\.?0+$/,'') + 'M';
  if (a >= 1e4) return (n/1e3).toFixed(1).replace(/\.0$/,'') + 'K';
  if (a >= 1e3) return (n/1e3).toFixed(2).replace(/\.?0+$/,'') + 'K';
  return Math.round(n).toString(); };
const pct = (x, d=2) => (N(x)*100).toFixed(d) + '%';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
const ago = d => { if (!d) return ''; const s = (d - Date.now())/1000, a = Math.abs(s);
  if (a < 3600) return rtf.format(Math.round(s/60), 'minute');
  if (a < 86400) return rtf.format(Math.round(s/3600), 'hour');
  if (a < 86400*30) return rtf.format(Math.round(s/86400), 'day');
  return d.toLocaleDateString('en-US', { month:'short', day:'numeric', year: a > 86400*300 ? 'numeric' : undefined }); };
const shortDate = d => d ? d.toLocaleDateString('en-US', { month:'short', day:'numeric' }) : '';

/* ---------- count-up ---------- */
function count(el, to, fmt = compact, dur = 1500) {
  if (!el) return; to = N(to);
  const from = N(el.dataset.v); el.dataset.v = to;
  if (reduce || from === to) { el.textContent = fmt(to); return; }
  const t0 = performance.now();
  const step = t => { const p = Math.min(1, (t - t0)/dur), e = 1 - Math.pow(1 - p, 4);
    el.textContent = fmt(from + (to - from)*e); if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}

/* ---------- theme ---------- */
function setTheme(t, animate = true) {
  document.documentElement.dataset.theme = t; store.set('lowdiee-v2-theme', t);
  $$('#themeSeg button').forEach(b => b.classList.toggle('on', b.dataset.theme === t));
  placeInd($('#themeSeg'), animate);
  document.querySelector('meta[name=theme-color]').content = t === 'light' ? '#eceef1' : '#09090a';
  const tb = $('#themeBtn'); if (tb) tb.innerHTML = t === 'dark' ? '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>' : '<svg viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
}
$$('#themeSeg button').forEach(b => b.addEventListener('click', () => setTheme(b.dataset.theme)));
$('#themeBtn').addEventListener('click', () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));

/* ---------- segmented sliding pill ---------- */
function placeInd(seg, animate = true) {
  if (!seg) return; const on = seg.querySelector('button.on'), ind = seg.querySelector('.ind'); if (!on || !ind) return;
  if (!animate) ind.style.transition = 'none';
  ind.style.width = on.offsetWidth + 'px'; ind.style.transform = `translateX(${on.offsetLeft}px)`;
  if (!animate) { ind.offsetWidth; ind.style.transition = ''; }
}
const allSegs = () => $$('.seg');
addEventListener('resize', () => allSegs().forEach(s => placeInd(s, false)));

/* ---------- hero art (optional image instead of the red silk) ---------- */
(function heroArt(){
  const img = $('#heroImg'); if (!img || !CONFIG.heroImage) { img && img.remove(); return; }
  img.onload = () => $('#silk').classList.add('has-img'); img.onerror = () => img.remove(); img.src = CONFIG.heroImage;
})();

/* ---------- subtle motion (mouse) ---------- */
const P = { tx:0, ty:0, x:0, y:0, run:false };
const layers = { win: $('#window'), silk: $('#silk') };
function tick() {
  P.x += (P.tx - P.x) * .06; P.y += (P.ty - P.y) * .06;
  if (layers.silk) layers.silk.style.transform = `translate3d(${(P.x*22).toFixed(2)}px,${(P.y*14).toFixed(2)}px,0) rotate(${(P.x*1.4).toFixed(3)}deg) scale(1.03)`;
  if (Math.abs(P.tx - P.x) > .0008 || Math.abs(P.ty - P.y) > .0008) requestAnimationFrame(tick); else P.run = false;
}
const kick = () => { if (!P.run && !reduce) { P.run = true; requestAnimationFrame(tick); } };
if (finePointer && !reduce) {
  addEventListener('pointermove', e => { P.tx = e.clientX/innerWidth*2 - 1; P.ty = e.clientY/innerHeight*2 - 1; kick(); }, { passive:true });
  document.addEventListener('pointerleave', () => { P.tx = 0; P.ty = 0; kick(); });
  // per-card glare
  document.addEventListener('pointermove', e => { const c = e.target.closest && e.target.closest('.card'); if (!c) return;
    const r = c.getBoundingClientRect(); c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px'); }, { passive:true });
}

/* ---------- side nav indicator + breadcrumb ---------- */
const VIEW_NAMES = { overview:'Overview', shorts:'Top Shorts', competitors:'Competitors', hits:'Find a Hit' };
function placeNav(animate = true) {
  const on = $('#nav .navbtn.on'), ind = $('#navInd'); if (!on || !ind) return;
  if (!animate) ind.style.transition = 'none';
  ind.style.transform = `translateY(${on.offsetTop}px)`; ind.style.height = on.offsetHeight + 'px';
  if (!animate) { ind.offsetWidth; ind.style.transition = ''; }
}
function setCrumb(name) { const c = $('#crumb'); if (!c) return; c.classList.add('out'); setTimeout(() => { c.textContent = VIEW_NAMES[name] || name; c.classList.remove('out'); }, 180); }
addEventListener('resize', () => placeNav(false));

/* ---------- views / tabs ---------- */
let view = 'overview';
function go(name) {
  if (name === 'goal') { if (view !== 'overview') go('overview'); setTimeout(() => $('#goalCard').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block:'center' }), view === 'overview' ? 0 : 350); return; }
  if (name === view) return;
  const win = layers.win, from = win.offsetHeight;
  $(`.view[data-view="${view}"]`).classList.remove('active');
  $(`.view[data-view="${name}"]`).classList.add('active');
  view = name;
  if (!reduce) { win.style.height = 'auto'; const to = win.offsetHeight; win.style.height = from + 'px'; win.offsetHeight; win.style.height = to + 'px';
    const done = e => { if (e.propertyName === 'height') { win.style.height = ''; win.removeEventListener('transitionend', done); } }; win.addEventListener('transitionend', done); }
  $$('[data-go]').forEach(b => b.classList.toggle('on', b.dataset.go === name && !b.classList.contains('link') && !b.classList.contains('act')));
  placeInd($('#dockSeg')); placeNav(); setCrumb(name);
  if (name === 'shorts') renderTop();
  if (name === 'competitors') { lcAnimate = true; renderComp(true); }
  if (name === 'hits') renderHits();
  if (name === 'overview' && data) { animateChart(); $('#links').classList.remove('on'); queueLinks(); }
  const top = win.getBoundingClientRect().top + scrollY - 20;
  if (scrollY > top) scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
}
document.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) { e.preventDefault(); go(b.dataset.go); } });
addEventListener('keydown', e => { if (e.target.matches('input,textarea') || e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.key === '1') go('overview'); if (e.key === '2') go('shorts'); if (e.key === '3') go('competitors'); if (e.key === '4') go('hits');
  if (e.key.toLowerCase() === 'r') load(true); if (e.key.toLowerCase() === 't') setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'); });

/* ---------- data normalisation (works with many API shapes) ---------- */
const pick = (...a) => a.find(x => x !== undefined && x !== null && x !== '');
function normVideo(v) {
  const s = v.snippet || {}, st = v.statistics || {}, cd = v.contentDetails || {};
  const id = String(pick(typeof v.id === 'object' ? v.id?.videoId : v.id, v.videoId, s.resourceId?.videoId, cd.videoId, '') || '');
  const raw = pick(v.publishedAt, v.published_at, v.published, v.publishDate, v.date, v.uploadDate, v.uploadedAt, v.createdAt, s.publishedAt, cd.videoPublishedAt);
  let date = raw ? new Date(raw) : null; if (date && isNaN(date)) date = null;
  const th = v.thumbnails || s.thumbnails || {};
  const thumb = pick(typeof v.thumbnail === 'string' ? v.thumbnail : v.thumbnail?.url, th.maxres?.url, th.high?.url, th.medium?.url, th.default?.url, id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : '');
  const views = N(pick(v.views, v.viewCount, st.viewCount)), likes = N(pick(v.likes, v.likeCount, st.likeCount)), comments = N(pick(v.comments, v.commentCount, st.commentCount));
  return { id, title: String(pick(v.title, s.title, 'Untitled Short')), views, likes, comments, date, thumb, rate: views ? likes/views : 0 };
}
function build(raw, demo) {
  const ch = raw?.channel?.items?.[0] || raw?.channel || raw?.items?.[0] || {};
  const st = ch.statistics || raw?.statistics || {}, sn = ch.snippet || {};
  const tn = sn.thumbnails || {};
  const list = (Array.isArray(raw?.videos) ? raw.videos : Array.isArray(raw?.shorts) ? raw.shorts : []).map(normVideo).filter(v => v.id || v.title);
  const hasDates = list.some(v => v.date);
  const latest = hasDates ? [...list].sort((a, b) => (b.date || 0) - (a.date || 0)) : [...list];
  const cutoff = Date.now() - CONFIG.windowDays*864e5;
  const recent = hasDates ? latest.filter(v => v.date && v.date >= cutoff) : latest.slice(0, 10);
  const sum = (arr, k) => arr.reduce((s, v) => s + v[k], 0);
  const r = { views: sum(recent,'views'), likes: sum(recent,'likes'), comments: sum(recent,'comments'), n: recent.length };
  const allAvg = list.length ? sum(list,'views')/list.length : 0;
  const chId = pick(typeof ch.id === 'string' ? ch.id : '', raw?.channelId, '');
  return {
    demo, hasDates, latest, recent, r, allAvg, all: list,
    name: String(pick(sn.title, raw?.name, 'LOWDIEE')),
    avatar: pick(tn.high?.url, tn.medium?.url, tn.default?.url, raw?.avatar, ''),
    url: sn.customUrl ? `https://www.youtube.com/${sn.customUrl.startsWith('@') ? sn.customUrl : '@' + sn.customUrl}/shorts` : chId ? `https://www.youtube.com/channel/${chId}/shorts` : 'https://www.youtube.com/@lowdiee/shorts',
    subs: N(st.subscriberCount), totalViews: N(st.viewCount), videoCount: N(st.videoCount) || list.length,
    winLabel: hasDates ? CONFIG.windowDays + 'D' : 'Last 10'
  };
}

/* ---------- demo data (?demo or when opened as a local file) ---------- */
function demoRaw() {
  const titles = ['This tiny dog found his forever home','He opened the door and saw THIS','A moment nobody expected','The smallest surprise of the year','Why everyone stopped walking','The secret behind the strange sound','A rescue that changed everything','Nobody believed this was real','She had no idea what would happen','This place has a crazy long name','The smartest little puppy','One very unexpected visitor','The dog who refused to leave','You have to see the ending','Wait for the last second','Grandma reacts to the new puppy','The loudest tiny cat ever','When the mailman comes back','He waited 3 years for this','Best friends reunite','The calmest dog on earth','It learned to open the fridge','Rain day at the shelter','Tiny paws, big jump','Small town, big heart','The quiet hero','First snow ever','Look who is back','A very good boy','Do not blink'];
  let seed = 7; const rnd = () => (seed = (seed*16807) % 2147483647) / 2147483647;
  const videos = titles.map((t, i) => { const views = Math.round((i < 3 ? 900000 : 60000) + rnd()*(i % 4 === 0 ? 1400000 : 380000)); const likes = Math.round(views*(.035 + rnd()*.035));
    return { id:'', title:t, views, likes, comments:Math.round(likes*(.004 + rnd()*.01)), publishedAt:new Date(Date.now() - (i*1.45 + rnd()*.8 + .2)*864e5).toISOString(), thumbnail:'' }; });
  return { channel:{ snippet:{ title:'LOWDIEE' }, statistics:{ subscriberCount:'82710', viewCount:'161204331', videoCount:'384' } }, videos };
}

/* ---------- render ---------- */
let data = null, topN = 10, topSort = 'date';
function render() {
  const d = data; if (!d) return;
  $('#chName').textContent = d.name;
  const av = $('#avatar');
  if (d.avatar) av.innerHTML = `<img src="${esc(d.avatar)}" alt="" referrerpolicy="no-referrer">`; else av.textContent = d.name.charAt(0).toUpperCase();
  $('#ytLink').href = d.url; $('#heroYt').href = d.url;
  $('#gpSubs').innerHTML = full(d.subs) + ` <span>· ${(d.subs/CONFIG.goal*100).toFixed(1)}%</span>`;
  $$('[data-win]').forEach(t => t.textContent = d.winLabel);

  // goal
  const goal = CONFIG.goal, p = Math.max(0, Math.min(1, d.subs/goal));
  count($('#subs'), d.subs, full, 1800);
  $('#toGo').innerHTML = d.subs >= goal ? '<b>Silver unlocked.</b> 100K reached — congratulations!' : `<b class="num">${full(goal - d.subs)}</b> subscribers to go until the Silver button.`;
  $('#goalPct').textContent = (d.subs/goal*100).toFixed(1) + '%';
  requestAnimationFrame(() => { $('#goalFill').style.width = (p*100) + '%'; $('#ringVal').style.strokeDashoffset = (326.73*(1 - p)).toFixed(2); });
  $$('#ticks span[data-v]').forEach(s => s.classList.toggle('hit', d.subs >= N(s.dataset.v)));

  // totals
  count($('#totalViews'), d.totalViews);
  $('#totalViewsFull').textContent = full(d.totalViews) + ' views, all time';
  $('#viewsPerSub').textContent = d.subs ? Math.round(d.totalViews/d.subs).toLocaleString('en-US') : '—';
  count($('#videoCount'), d.videoCount, full);

  // 28d KPIs
  const r = d.r, avg = r.n ? r.views/r.n : 0, rate = r.views ? r.likes/r.views : 0;
  count($('#avgViews'), avg);
  $('#avgNote').innerHTML = r.n ? `vs <b>${compact(d.allAvg)}</b> across all tracked Shorts` : 'No Shorts in this window';
  $('#likeRate').textContent = r.n ? pct(rate) : '—';
  $('#likeBar').style.width = Math.min(100, rate/0.1*100) + '%';
  $('#likeNote').textContent = r.n ? `${(rate*1000).toFixed(0)} likes per 1,000 views` : ' ';
  count($('#likes28'), r.likes);
  $('#likesNote').innerHTML = r.n ? `<b>${compact(r.comments)}</b> comments in the same window` : ' ';
  if (d.hasDates) { count($('#posted'), r.n, full); const days = cadence(d.recent); $('#postedNote').innerHTML = days ? `About <b>one every ${days}</b>` : (r.n ? 'Keep the streak going' : 'Time for a new one?'); }
  else { $('#posted').textContent = d.all.length; $('#postedNote').textContent = 'Tracked Shorts (no dates in API)'; }

  buildChart(); renderStandout(); renderLatest(); renderInsights(); renderTop(); startAsk();
  queueLinks();
  $('#footMode').textContent = d.demo ? 'Sample data (demo mode)' : 'Live data from YouTube';
}
function cadence(list) {
  const ds = list.filter(v => v.date).map(v => +v.date).sort((a, b) => a - b); if (ds.length < 2) return '';
  const days = (ds[ds.length-1] - ds[0])/864e5/(ds.length - 1);
  return days < 1 ? (days*24).toFixed(0) + ' hours' : days.toFixed(1).replace(/\.0$/,'') + (days >= 1.95 || days < 1 ? ' days' : ' day');
}

function buildChart() {
  const d = data, el = $('#chart');
  let set = d.recent.slice(0, 28).reverse();
  if (!set.length) { el.innerHTML = '<div class="empty">No Shorts in the last ' + CONFIG.windowDays + ' days.</div>'; $('#chartSum').textContent = '—'; $('#axisL').innerHTML = $('#axisR').innerHTML = '&nbsp;'; return; }
  const max = Math.max(1, ...set.map(v => v.views)), avg = set.reduce((s, v) => s + v.views, 0)/set.length;
  el.classList.remove('on');
  el.innerHTML = set.map((v, i) => `<div class="col" data-i="${i}"><div class="bar ${v.views === max ? 'top' : ''}" style="height:${Math.max(1.5, v.views/max*100)}%;transition-delay:${reduce ? 0 : i*28}ms"></div></div>`).join('')
    + `<div class="avgline" style="bottom:${avg/max*100}%"><span>avg ${compact(avg)}</span></div>`;
  el._set = set;
  $('#chartSum').textContent = compact(set.reduce((s, v) => s + v.views, 0)) + ' views';
  $('#axisL').textContent = d.hasDates ? shortDate(set[0].date) : 'Older';
  $('#axisR').textContent = d.hasDates ? shortDate(set[set.length-1].date) : 'Newest';
  animateChart();
}
function animateChart() { const el = $('#chart'); el.classList.remove('on'); requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('on'))); }
(function chartTips(){
  const el = $('#chart'), tip = $('#tip');
  el.addEventListener('pointermove', e => { const c = e.target.closest('.col'); if (!c || !el._set) return; const v = el._set[+c.dataset.i]; const r = c.getBoundingClientRect();
    tip.innerHTML = `<b>${compact(v.views)} views</b>${esc(v.title.slice(0, 48))}${v.title.length > 48 ? '…' : ''}<br><span style="opacity:.65">${pct(v.rate)} likes${v.date ? ' · ' + shortDate(v.date) : ''}</span>`;
    tip.style.left = Math.max(130, Math.min(innerWidth - 130, r.left + r.width/2)) + 'px';
    tip.style.top = (r.bottom - r.height*(parseFloat(c.firstChild.style.height)/100)) + 'px'; tip.classList.add('show'); });
  el.addEventListener('pointerleave', () => tip.classList.remove('show'));
  el.addEventListener('click', e => { const c = e.target.closest('.col'); if (!c || !el._set) return; const v = el._set[+c.dataset.i]; if (v.id) open('https://www.youtube.com/shorts/' + encodeURIComponent(v.id), '_blank', 'noopener'); });
})();

function renderStandout() {
  const d = data, pool = d.recent.length ? d.recent : d.latest, best = [...pool].sort((a, b) => b.views - a.views)[0], a = $('#standout');
  if (!best) { $('#stTitle').textContent = 'No Shorts yet'; return; }
  a.href = best.id ? 'https://www.youtube.com/shorts/' + encodeURIComponent(best.id) : '#';
  const img = $('#stImg'); if (best.thumb) { img.src = best.thumb; img.style.display = ''; } else img.style.display = 'none';
  $('#stTitle').textContent = best.title;
  $('#stStats').innerHTML = `<span><b>${compact(best.views)}</b> views</span><span><b>${compact(best.likes)}</b> likes</span><span><b>${pct(best.rate)}</b></span>` + (best.date ? `<span>${ago(best.date)}</span>` : '');
}

function rowHTML(v, i, compactMode) {
  const href = v.id ? 'https://www.youtube.com/shorts/' + encodeURIComponent(v.id) : null;
  const tag = href ? `a href="${href}" target="_blank" rel="noopener noreferrer"` : 'div';
  const maxR = rowHTML.maxRate || .1;
  return `<${tag} class="row rise" style="--i:${Math.min(i, 14) + (compactMode ? 0 : 6)}">
    <span class="rk">${i + 1}</span>
    <div class="th">${v.thumb ? `<img src="${esc(v.thumb)}" alt="" loading="lazy">` : ''}</div>
    <div class="ttl"><b>${esc(v.title)}</b><span>${v.date ? ago(v.date) : 'YouTube Shorts'}${compactMode ? '' : ` · ${full(v.comments)} comments`}</span></div>
    <div class="cell num">${compact(v.views)}<small>views</small></div>
    ${compactMode ? '' : `<div class="cell num c-likes">${compact(v.likes)}<small>likes</small></div>`}
    <div class="cell num rate">${pct(v.rate)}${compactMode ? '<small>likes</small>' : `<div class="bar1"><span style="width:${Math.min(100, v.rate/maxR*100)}%"></span></div>`}</div>
  </${href ? 'a' : 'div'}>`;
}
function renderLatest() {
  const set = data.latest.slice(0, 5);
  $('#latestRows').innerHTML = set.length ? set.map((v, i) => rowHTML(v, i, true)).join('') : '<p class="sub" style="padding:20px 0">No Shorts returned by the API.</p>';
}
function renderInsights() {
  const d = data, rec = d.recent, items = [];
  const above = rec.filter(v => v.views > d.allAvg).length;
  items.push(['Hit rate', rec.length ? Math.round(above/rec.length*100) + '%' : '—', 'Shorts above your average']);
  const loved = [...rec].filter(v => v.views >= 1000).sort((a, b) => b.rate - a.rate)[0];
  items.push(['Most loved', loved ? pct(loved.rate) : '—', loved ? loved.title : '']);
  items.push(['Comments / 1K views', d.r.views ? (d.r.comments/d.r.views*1000).toFixed(2) : '—', '']);
  const next = Math.min(CONFIG.goal, Math.ceil((d.subs + 1)/5000)*5000);
  items.push(['Next milestone', d.subs >= CONFIG.goal ? '100K ✓' : compact(next), d.subs >= CONFIG.goal ? 'Silver reached' : full(next - d.subs) + ' to go']);
  items.splice(2, 0, ['Avg likes / Short', d.r.n ? compact(d.r.likes/d.r.n) : '—', '']);
  if (d.latest[0]?.date) items.push(['Last upload', ago(d.latest[0].date), d.latest[0].title]);
  $('#insights').innerHTML = items.map(([k, v, s]) => `<div><span>${k}</span><b class="num">${esc(v)}${s ? `<small>${esc(s)}</small>` : ''}</b></div>`).join('');
}

function renderTop() {
  if (!data) return;
  const base = data.latest.slice(0, topN);
  const sorters = { date: (a, b) => 0, views: (a, b) => b.views - a.views, rate: (a, b) => b.rate - a.rate };
  const set = topSort === 'date' ? base : [...base].sort(sorters[topSort]);
  rowHTML.maxRate = Math.max(.0001, ...set.map(v => v.rate));
  $('#topRows').innerHTML = set.length ? set.map((v, i) => rowHTML(v, i, false)).join('') : '<p class="sub" style="padding:30px 0;text-align:center">No Shorts returned by the API.</p>';
  const views = base.reduce((s, v) => s + v.views, 0), likes = base.reduce((s, v) => s + v.likes, 0);
  count($('#sumViews'), views); count($('#sumAvg'), base.length ? views/base.length : 0); count($('#sumLikes'), likes);
  $('#sumRate').textContent = views ? pct(likes/views) : '—';
  const word = { date:'newest first', views:'sorted by views', rate:'sorted by like %' }[topSort];
  $('#shortsTitle').innerHTML = `Your latest <span class="dim">${topN} Shorts.</span>`;
  $('#shortsNote').textContent = (base.length < topN ? `The API returned ${base.length} Shorts. ` : '') + `Showing your ${base.length} most recent uploads, ${word}.` + (data.hasDates ? '' : ' (API order — no publish dates found.)');
}
function segHandler(id, fn) { const seg = $(id); seg.addEventListener('click', e => { const b = e.target.closest('button'); if (!b || b.classList.contains('on')) return;
  seg.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); placeInd(seg); fn(b); }); }
segHandler('#countSeg', b => { topN = +b.dataset.n; renderTop(); });
segHandler('#sortSeg', b => { topSort = b.dataset.sort; renderTop(); });

/* ---------- Siri-style rotating insight ---------- */
let askTimer = null, askI = 0;
function startAsk() {
  const d = data; if (!d) return;
  const best = [...(d.recent.length ? d.recent : d.latest)].sort((a, b) => b.views - a.views)[0];
  const msgs = [
    d.subs < CONFIG.goal ? `<b>${full(CONFIG.goal - d.subs)}</b> subscribers until Silver.` : `<b>Silver unlocked.</b> What's next — Gold?`,
    `You're <b>${(d.subs/CONFIG.goal*100).toFixed(1)}%</b> of the way to 100K.`,
    best ? `Top Short lately: <b>${esc(best.title.slice(0, 40))}</b> — ${compact(best.views)} views.` : null,
    d.r.n ? `Shorts average <b>${compact(d.r.views/d.r.n)}</b> views (${d.winLabel}).` : null,
    `Channel total: <b>${compact(d.totalViews)}</b> views.`,
    d.r.views ? `Like rate is <b>${pct(d.r.likes/d.r.views)}</b> (${d.winLabel}).` : null
  ].filter(Boolean);
  const el = $('#askText'); clearInterval(askTimer);
  const show = () => { el.classList.add('out'); setTimeout(() => { el.innerHTML = msgs[askI++ % msgs.length]; el.classList.remove('out'); }, 450); };
  show(); askTimer = setInterval(show, 5200);
}

/* ---------- competitors ---------- */
const PALETTE = ['#64b5ff','#ff9f0a','#bf5af2','#5ee7df','#ffd60a','#30d1a0','#f5a3ff','#ac8e68','#7dd3fc','#ff8a65','#9ba7ff','#e5e5ea'];
let comp = null, compState = 'idle', hiddenCh = new Set(), cmpMode = 'views', lbSort = 'avg', upFmt = 'all', upLimit = 10, lcAnimate = true;
const DAY = 864e5, sod = t => { const d = new Date(t); d.setHours(0,0,0,0); return +d; };
function normComp(raw, demo) {
  const chs = (raw?.channels || []).map((c, i) => {
    const videos = (c.videos || []).map(v => { const n = normVideo(v); n.duration = N(v.duration); n.format = v.format || (n.duration ? (n.duration <= 180 ? 'short' : 'long') : 'short'); return n; });
    return { key:'c' + i, id:c.id || '', title:c.title || c.handle || 'Channel', handle:c.handle || '', avatar:c.avatar || '', subs:N(c.subs), hiddenSubs:!!c.hiddenSubs, views:N(c.views), videoCount:N(c.videoCount), videos, error:c.error || '', color:PALETTE[i % PALETTE.length],
      url: c.handle && String(c.handle).startsWith('@') ? 'https://www.youtube.com/' + c.handle : c.id ? 'https://www.youtube.com/channel/' + c.id : '' };
  });
  return { demo, updatedAt: raw?.updatedAt ? new Date(raw.updatedAt) : new Date(), channels: chs };
}
function meEntry() {
  if (!data) return null;
  return { key:'me', me:true, title:data.name, handle:'You', avatar:data.avatar, subs:data.subs, views:data.totalViews, videoCount:data.videoCount,
    videos:data.all.map(v => ({ ...v, format:'short' })), color:'#ff2d46', url:data.url };
}
const chList = () => { const me = meEntry(); return [...(me ? [me] : []), ...(comp?.channels || []).filter(c => !c.error)]; };
function stats(ch) {
  if (ch._st) return ch._st;
  const cut = Date.now() - CONFIG.windowDays*DAY;
  const sh = ch.videos.filter(v => v.format === 'short'), rec = sh.filter(v => v.date && v.date >= cut);
  const views = rec.reduce((s, v) => s + v.views, 0), likes = rec.reduce((s, v) => s + v.likes, 0);
  const avgOf = f => { const a = ch.videos.filter(v => v.format === f); return a.length ? a.reduce((s, v) => s + v.views, 0)/a.length : 0; };
  return ch._st = { n:rec.length, views, likes, avg:rec.length ? views/rec.length : 0, rate:views ? likes/views : 0, fmtAvg:{ short:avgOf('short'), long:avgOf('long') } };
}
const avHTML = (ch, extra = '') => `<span class="av" style="--c:${ch.color}"${extra}>${ch.avatar ? `<img src="${esc(ch.avatar)}" alt="" loading="lazy" referrerpolicy="no-referrer">` : esc((ch.title || '?').charAt(0).toUpperCase())}</span>`;

function renderComp(animate = false) {
  const body = $('#compBody');
  if (compState === 'missing') { body.innerHTML = `<div class="card cmp-empty">This tab needs <code>api/competitors.js</code> in your repo.<br>Upload it next to <code>api/youtube.js</code> and refresh.</div>`; return; }
  if (!comp) return;
  if (!$('#chans')) return;
  const list = chList();
  const failed = comp.channels.filter(c => c.error);
  // chips
  $('#chans').innerHTML = list.map(ch => `<button class="cchip ${hiddenCh.has(ch.key) ? 'off' : ''}" data-k="${ch.key}" style="--c:${ch.color}" title="Show / hide">${avHTML(ch)}${esc(ch.title)}${ch.me ? ' <span class="you">You</span>' : ''}</button>`).join('')
    + failed.map(c => `<span class="cchip off" title="${esc(c.error)}">⚠ ${esc(c.handle)} — not found</span>`).join('');
  lcAnimate = animate || lcAnimate;
  drawLC(); renderBoard(); renderUploads();
  $('#compUpdated').textContent = (comp.demo ? 'Demo data · ' : '') + 'updated ' + comp.updatedAt.toLocaleTimeString('en-GB', { hour:'2-digit', minute:'2-digit' });
  $('#compDot').classList.toggle('off', comp.demo);
}
document.addEventListener('click', e => { const c = e.target.closest('.cchip[data-k]'); if (!c) return;
  const k = c.dataset.k; hiddenCh.has(k) ? hiddenCh.delete(k) : hiddenCh.add(k); c.classList.toggle('off'); lcAnimate = false; drawLC(); upLimit = 10; renderUploads(); });

function seriesFor(ch) {
  const days = CONFIG.windowDays, start = sod(Date.now()) - (days - 1)*DAY, arr = new Array(days).fill(0);
  ch.videos.forEach(v => { if (v.format !== 'short' || !v.date) return; const i = Math.round((sod(+v.date) - start)/DAY); if (i >= 0 && i < days) arr[i] += cmpMode === 'views' ? v.views : 1; });
  if (cmpMode === 'posts') { let s = 0; return arr.map(x => s += x); }
  return arr.map((_, i) => { let s = 0, c = 0; for (let k = i - 2; k <= i + 2; k++) if (k >= 0 && k < days) { s += arr[k]; c++; } return s/c; });
}
function monotone(p) {
  const n = p.length; if (n < 2) return ''; const dx = [], m = [], t = [];
  for (let i = 0; i < n - 1; i++) { dx[i] = p[i+1][0] - p[i][0]; m[i] = (p[i+1][1] - p[i][1])/dx[i]; }
  t[0] = m[0]; t[n-1] = m[n-2];
  for (let i = 1; i < n - 1; i++) t[i] = m[i-1]*m[i] <= 0 ? 0 : (m[i-1] + m[i])/2;
  for (let i = 0; i < n - 1; i++) { if (m[i] === 0) { t[i] = t[i+1] = 0; continue; } const a = t[i]/m[i], b = t[i+1]/m[i], h = a*a + b*b; if (h > 9) { const s = 3/Math.sqrt(h); t[i] = s*a*m[i]; t[i+1] = s*b*m[i]; } }
  const f = x => x.toFixed(1); let d = `M${f(p[0][0])},${f(p[0][1])}`;
  for (let i = 0; i < n - 1; i++) { const h = dx[i]/3; d += ` C${f(p[i][0] + h)},${f(p[i][1] + t[i]*h)} ${f(p[i+1][0] - h)},${f(p[i+1][1] - t[i+1]*h)} ${f(p[i+1][0])},${f(p[i+1][1])}`; }
  return d;
}
const niceMax = v => { if (v <= 0) return 4; const e = Math.pow(10, Math.floor(Math.log10(v))), f = v/e; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10)*e; };
function drawLC() {
  const box = $('#lc'), svg = $('#lcSvg'); if (!box || !comp) return;
  const W = box.clientWidth, H = box.clientHeight; if (!W) return;
  const days = CONFIG.windowDays, L = 48, R = 10, T = 10, B = 6;
  const vis = chList().filter(c => !hiddenCh.has(c.key)).map(c => ({ c, s: seriesFor(c) }));
  const max = niceMax(Math.max(1, ...vis.flatMap(x => x.s)));
  const X = i => L + i*(W - L - R)/(days - 1), Y = v => T + (1 - v/max)*(H - T - B);
  const fmtY = v => cmpMode === 'posts' ? Math.round(v) : compact(v);
  let h = '';
  for (let k = 0; k <= 4; k++) { const v = max*k/4, y = Y(v).toFixed(1); h += `<line class="gl" x1="${L}" x2="${W - R}" y1="${y}" y2="${y}"/><text class="yl" x="${L - 10}" y="${+y + 4}" text-anchor="end">${fmtY(v)}</text>`; }
  // draw "You" last so it sits on top
  vis.sort((a, b) => (a.c.me ? 1 : 0) - (b.c.me ? 1 : 0));
  vis.forEach(({ c, s }, idx) => {
    const pts = s.map((v, i) => [X(i), Y(v)]), d = monotone(pts);
    if (c.me) h += `<path class="ar" fill="${c.color}" d="${d} L${X(days - 1)},${Y(0)} L${X(0)},${Y(0)} Z"/>`;
    h += `<path class="ln" stroke="${c.color}" d="${d}" style="${c.me ? 'stroke-width:3' : ''}"/>`;
    for (let i = 2; i < days; i += 6) h += `<circle class="mk" cx="${pts[i][0].toFixed(1)}" cy="${pts[i][1].toFixed(1)}" r="4" fill="${c.color}"/>`;
  });
  h += `<line class="guide" id="lcGuide" x1="0" x2="0" y1="${T}" y2="${H - B}"/>` + vis.map(({ c }, i) => `<circle class="hd" data-i="${i}" r="5" fill="${c.color}"/>`).join('');
  svg.innerHTML = h; box.classList.remove('hover');
  svg._vis = vis; svg._geo = { X, Y, L, R, W, days };
  if (lcAnimate && !reduce) {
    svg.querySelectorAll('.ln').forEach((p, i) => { const len = p.getTotalLength(); p.style.strokeDasharray = len; p.style.strokeDashoffset = len; p.getBoundingClientRect();
      p.style.transition = `stroke-dashoffset 1.6s var(--ease) ${i*90}ms`; p.style.strokeDashoffset = 0; });
    svg.querySelectorAll('.ar,.mk').forEach(el => { el.style.opacity = 0; el.style.transition = 'opacity .8s ease .9s'; requestAnimationFrame(() => el.style.opacity = ''); });
  }
  lcAnimate = false;
  const start = sod(Date.now()) - (days - 1)*DAY;
  $('#lcAxis').innerHTML = [0, 7, 14, 21, days - 1].map(i => `<span>${shortDate(new Date(start + i*DAY))}</span>`).join('');
  $('#lcLabel').firstChild.textContent = cmpMode === 'views' ? 'Views from Shorts by upload day ' : 'Shorts posted (cumulative) ';
  $('#lcNote').textContent = cmpMode === 'views' ? 'Views earned by Shorts posted each day · 5-day average' : 'Running total of Shorts posted in the last ' + CONFIG.windowDays + ' days';
}
(function lcHover(){
  const box = $('#lc'), tip = $('#lcTip');
  const move = e => { const svg = $('#lcSvg'), g = svg._geo, vis = svg._vis; if (!g || !vis?.length) return;
    const r = box.getBoundingClientRect(), x = e.clientX - r.left;
    const i = Math.max(0, Math.min(g.days - 1, Math.round((x - g.L)/((g.W - g.L - g.R)/(g.days - 1)))));
    const gx = g.X(i); const gl = $('#lcGuide'); gl.setAttribute('x1', gx); gl.setAttribute('x2', gx);
    svg.querySelectorAll('.hd').forEach(c => { const v = vis[+c.dataset.i].s[i]; c.setAttribute('cx', gx); c.setAttribute('cy', g.Y(v)); });
    const day = new Date(sod(Date.now()) - (g.days - 1 - i)*DAY);
    const rows = vis.map(x => ({ c:x.c, v:x.s[i] })).sort((a, b) => b.v - a.v);
    tip.innerHTML = `<h5>${shortDate(day)}</h5><small>${cmpMode === 'views' ? 'Views / day (5-day avg)' : 'Shorts posted (total)'}</small>` + rows.map(o => `<div><i style="background:${o.c.color}"></i><span>${esc(o.c.title)}</span><b>${cmpMode === 'views' ? compact(o.v) : Math.round(o.v)}</b></div>`).join('');
    const tw = tip.offsetWidth; tip.style.left = Math.max(0, Math.min(r.width - tw, gx + 16 + tw > r.width ? gx - tw - 16 : gx + 16)) + 'px';
    box.classList.add('hover'); };
  box.addEventListener('pointermove', move); box.addEventListener('pointerdown', move);
  box.addEventListener('pointerleave', () => box.classList.remove('hover'));
})();

function renderBoard() {
  const list = chList(); if (!list.length) { $('#board').innerHTML = ''; return; }
  const key = { avg: c => stats(c).avg, subs: c => c.subs, rate: c => stats(c).rate, posted: c => stats(c).n }[lbSort];
  const sorted = [...list].sort((a, b) => key(b) - key(a));
  const maxAvg = Math.max(1, ...list.map(c => stats(c).avg));
  $('#board').innerHTML = sorted.map((c, i) => { const st = stats(c);
    return `<${c.url ? `a href="${esc(c.url)}" target="_blank" rel="noopener noreferrer"` : 'div'} class="brow rise ${c.me ? 'me' : ''}" style="--i:${i}">
      <span class="rk">${i + 1}</span>
      <div class="bname">${avHTML(c)}<div><b>${esc(c.title)}${c.me ? '<span class="you">You</span>' : ''}</b><small>${c.hiddenSubs ? 'Subs hidden' : compact(c.subs) + ' subs'}${c.handle && !c.me ? ' · ' + esc(c.handle) : ''}</small></div></div>
      <div class="bavg num" style="--c:${c.color}">${st.n ? compact(st.avg) : '—'}<div class="bar1"><span style="width:${st.avg/maxAvg*100}%"></span></div></div>
      <div class="cell num">${st.n ? pct(st.rate) : '—'}<small>likes</small></div>
      <div class="cell num c-posted">${st.n}<small>Shorts</small></div>
      <div class="cell num c-tv">${compact(c.views)}<small>views</small></div>
    </${c.url ? 'a' : 'div'}>`; }).join('');
}

function renderUploads() {
  if (!comp) return;
  const all = comp.channels.filter(c => !c.error && !hiddenCh.has(c.key))
    .flatMap(c => c.videos.filter(v => upFmt === 'all' || v.format === upFmt).map(v => ({ v, c })))
    .sort((a, b) => (b.v.date || 0) - (a.v.date || 0));
  const show = all.slice(0, upLimit);
  $('#uploads').innerHTML = show.length ? show.map(({ v, c }, i) => {
    const avg = stats(c).fmtAvg[v.format] || 0, ratio = avg ? v.views/avg : 0;
    const href = v.id ? (v.format === 'short' ? 'https://www.youtube.com/shorts/' : 'https://www.youtube.com/watch?v=') + encodeURIComponent(v.id) : null;
    return `<${href ? `a href="${href}" target="_blank" rel="noopener noreferrer"` : 'div'} class="urow rise" style="--i:${Math.min(i % 10, 9)}">
      <div class="th">${v.thumb ? `<img src="${esc(v.thumb)}" alt="" loading="lazy">` : ''}</div>
      <div class="ttl"><b>${esc(v.title)}</b><div class="uch">${avHTML(c)}<span>${esc(c.title)} · ${ago(v.date)}</span></div></div>
      <div class="cell c-posted" style="font-size:13px">${ago(v.date)}</div>
      <span class="fmt c-fmt ${v.format}">${v.format === 'short' ? 'Short' : 'Long'}</span>
      <div class="cell num">${compact(v.views)}<small>views</small></div>
      <div class="cell num c-rate">${pct(v.rate)}<small>likes</small></div>
      <div class="cell num vs ${ratio >= 1.25 ? 'up' : ratio && ratio < .75 ? 'down' : ''}">${ratio ? ratio.toFixed(1) + '×' : '—'}<small>vs avg</small></div>
    </${href ? 'a' : 'div'}>`; }).join('') : '<p class="sub" style="padding:30px 0;text-align:center">No uploads to show.</p>';
  const more = $('#upMore'); more.hidden = all.length <= upLimit; more.textContent = `Show more (${all.length - upLimit})`;
}
$('#upMore').addEventListener('click', () => { upLimit += 10; renderUploads(); });
segHandler('#cmpModeSeg', b => { cmpMode = b.dataset.m; lcAnimate = true; drawLC(); });
segHandler('#lbSeg', b => { lbSort = b.dataset.s; renderBoard(); });
segHandler('#fmtSeg', b => { upFmt = b.dataset.f; upLimit = 10; renderUploads(); });
let lcResize = 0; addEventListener('resize', () => { cancelAnimationFrame(lcResize); lcResize = requestAnimationFrame(() => view === 'competitors' && drawLC()); });

function demoComp() {
  let seed = 11; const rnd = () => (seed = (seed*16807) % 2147483647)/2147483647;
  const names = ['Rival One','Rival Two','Rival Three','Rival Four','Rival Five'];
  return { updatedAt:new Date().toISOString(), channels: names.map((n, ci) => {
    const base = [380000, 150000, 900000, 60000, 240000][ci];
    const videos = Array.from({ length: 30 }, (_, i) => { const long = rnd() < .12; const views = Math.round(base*(.25 + rnd()*1.8)*(long ? .4 : 1));
      return { id:'', title:`${n} — upload #${30 - i}`, thumbnail:'', publishedAt:new Date(Date.now() - (i*(1 + ci*.35) + rnd())*DAY).toISOString(), views, likes:Math.round(views*(.03 + rnd()*.04)), comments:Math.round(views*.001), duration: long ? 620 : 35, format: long ? 'long' : 'short' }; });
    return { id:'', handle:'@rival' + (ci + 1), title:n, avatar:'', subs:[210000, 64000, 480000, 21000, 133000][ci], views:[90e6, 21e6, 260e6, 6e6, 55e6][ci], videoCount:300 + ci*40, videos }; }) };
}
async function loadComp() {
  try {
    let raw;
    if (DEMO) raw = demoComp();
    else { const r = await fetch(CONFIG.competitorsApi, { cache:'no-store' });
      if (r.status === 404) { compState = 'missing'; renderComp(); return; }
      if (!r.ok) throw new Error('API returned ' + r.status); raw = await r.json(); if (raw.error) throw new Error(raw.error); }
    comp = normComp(raw, DEMO); compState = 'ok'; renderComp(view === 'competitors');
  } catch (e) { console.error(e); $('#compUpdated').textContent = 'Offline'; if (view === 'competitors') toast('Could not load competitors — ' + e.message);
    if (/500/.test(e.message) && !comp) $('#compBody').innerHTML = `<div class="card cmp-empty"><b>api/competitors.js</b> crashed on the server.<br>Usually it's a typo in the channel list — open the file on GitHub and check the list at the top.</div>`; }
}

/* ---------- find a hit ---------- */
let hits = null, hitsState = 'idle', hitsHidden = new Set(), hitWin = 72, hitSort = 'vph', hitLimit = 12;
const median = a => { if (!a.length) return 0; const s = [...a].sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m-1] + s[m])/2; };
const shortUrl = v => v.id ? 'https://www.youtube.com/shorts/' + encodeURIComponent(v.id) : null;
const vthumb = (src, ratio) => `<div class="vthumb"${ratio ? ` style="aspect-ratio:${ratio}"` : ''}>${src ? `<img class="bgb" src="${esc(src)}" alt="" loading="lazy"><div class="frame"><img src="${esc(src)}" alt="" loading="lazy"></div>` : ''}</div>`;
function prepHits(raw, demo) {
  const now = Date.now();
  const channels = (raw?.channels || []).map((c, i) => {
    const ch = { key:'h' + i, id:c.id || '', title:c.title || c.handle || 'Channel', handle:c.handle || '', avatar:c.avatar || '', subs:N(c.subs), color:PALETTE[i % PALETTE.length], error:c.error || '' };
    const vids = (c.videos || []).map(v => { const n = normVideo(v); n.duration = N(v.duration); n.format = v.format || (n.duration ? (n.duration <= 180 ? 'short' : 'long') : 'short'); return n; })
      .filter(v => v.format === 'short' && v.date);
    const settled = vids.filter(v => now - v.date >= 3*DAY).map(v => v.views);
    ch.base = median(settled.length >= 5 ? settled : vids.map(v => v.views)) || 1;     // channel's "usual" Short
    ch.videos = vids.map(v => { const hrs = Math.max(1, (now - v.date)/3.6e6); return { ...v, ch, hrs, vph:v.views/hrs, out:v.views/ch.base }; });
    return ch;
  });
  return { demo, updatedAt: raw?.updatedAt ? new Date(raw.updatedAt) : new Date(), channels };
}
const hitPool = () => hits ? hits.channels.filter(c => !c.error && !hitsHidden.has(c.key)).flatMap(c => c.videos) : [];
function renderHits() {
  const body = $('#hitsBody');
  if (hitsState === 'missing') { body.innerHTML = `<div class="card cmp-empty">This tab needs <code>api/inspiration.js</code> in your repo.<br>Upload it next to <code>api/youtube.js</code> and refresh.</div>`; return; }
  if (!hits || !$('#hchans')) return;
  $('#hchans').innerHTML = hits.channels.filter(c => !c.error).map(c => `<button class="cchip ${hitsHidden.has(c.key) ? 'off' : ''}" data-hk="${c.key}" style="--c:${c.color}" title="Show / hide">${avHTML(c)}${esc(c.title)}</button>`).join('')
    + hits.channels.filter(c => c.error).map(c => `<span class="cchip off" title="${esc(c.error)}">⚠ ${esc(c.handle)} — not found</span>`).join('');
  renderOutliers(); renderHitRows(); renderBest();
  $('#hitsUpdated').textContent = (hits.demo ? 'Demo data · ' : '') + 'updated ' + hits.updatedAt.toLocaleTimeString('en-GB', { hour:'2-digit', minute:'2-digit' });
  $('#hitsDot').classList.toggle('off', hits.demo);
}
document.addEventListener('click', e => { const c = e.target.closest('.cchip[data-hk]'); if (!c) return;
  const k = c.dataset.hk; hitsHidden.has(k) ? hitsHidden.delete(k) : hitsHidden.add(k); c.classList.toggle('off'); hitLimit = 12; renderOutliers(); renderHitRows(); renderBest(); });
function renderOutliers() {
  const top = hitPool().filter(v => Date.now() - v.date <= 72*3.6e6).sort((a, b) => b.out - a.out || b.views - a.views).slice(0, 3);
  $('#hits3').innerHTML = top.length ? top.map((v, i) => { const u = shortUrl(v);
    return `<${u ? `a href="${u}" target="_blank" rel="noopener noreferrer"` : 'div'} class="hit-card rise" style="--i:${i}">
      <div class="hit-media">${vthumb(v.thumb)}<span class="hit-rank">#${i + 1}</span>
      <div class="hit-x"><b class="num">${v.out.toFixed(1)}×</b><span>vs channel's usual Short</span></div></div>
      <div class="hit-body"><p class="hit-title">${esc(v.title)}</p>
        <div class="uch">${avHTML(v.ch)}<span>${esc(v.ch.title)} · ${ago(v.date)}</span></div>
        <div class="stats"><span><b>${compact(v.views)}</b> views</span><span><b>${compact(v.vph)}</b> / hour</span><span><b>${pct(v.rate, 1)}</b> likes</span></div></div>
    </${u ? 'a' : 'div'}>`; }).join('') : '<p class="sub" style="padding:24px 0">No Shorts from the last 3 days yet.</p>';
}
function renderHitRows() {
  const pool = hitPool(), list = pool.filter(v => Date.now() - v.date <= hitWin*3.6e6);
  const sorters = { vph:(a, b) => b.vph - a.vph, out:(a, b) => b.out - a.out, new:(a, b) => b.date - a.date, rate:(a, b) => b.rate - a.rate };
  list.sort(sorters[hitSort]);
  const maxV = Math.max(1, ...list.map(v => v.vph));
  const p90 = [...list].map(v => v.vph).sort((a, b) => b - a)[Math.floor(list.length*.1)] || Infinity;
  $('#hitRows').innerHTML = list.length ? list.slice(0, hitLimit).map((v, i) => { const u = shortUrl(v), hot = v.out >= 3 || (list.length >= 10 && v.vph >= p90);
    return `<${u ? `a href="${u}" target="_blank" rel="noopener noreferrer"` : 'div'} class="hrow rise" style="--i:${i % 12}">
      <div class="th">${v.thumb ? `<img src="${esc(v.thumb)}" alt="" loading="lazy">` : ''}</div>
      <div class="ttl"><b>${esc(v.title)}${hot ? '<span class="hot">HOT</span>' : ''}</b><div class="uch">${avHTML(v.ch)}<span>${esc(v.ch.title)} · ${ago(v.date)}</span></div></div>
      <div class="cell c-posted" style="font-size:13px">${ago(v.date)}</div>
      <div class="cell num c-views">${compact(v.views)}<small>views</small></div>
      <div class="vph num">${compact(v.vph)}<small>per hour</small><div class="bar1"><span style="width:${v.vph/maxV*100}%"></span></div></div>
      <div class="cell num c-rate">${pct(v.rate, 1)}<small>likes</small></div>
      <div class="cell num vs ${v.out >= 1.5 ? 'up' : ''}">${v.out.toFixed(1)}×<small>outlier</small></div>
    </${u ? 'a' : 'div'}>`; }).join('') : `<p class="sub" style="padding:30px 0;text-align:center">No Shorts in this time window.</p>`;
  const more = $('#hitMore'); more.hidden = list.length <= hitLimit; more.textContent = `Show more (${list.length - hitLimit})`;
}
function renderBest() {
  const cut = Date.now() - CONFIG.windowDays*DAY;
  const items = hits.channels.filter(c => !c.error && !hitsHidden.has(c.key)).map(c => [c, c.videos.filter(v => v.date >= cut).sort((a, b) => b.views - a.views)[0]]).filter(x => x[1]).sort((a, b) => b[1].views - a[1].views);
  $('#bestGrid').innerHTML = items.length ? items.map(([c, v], i) => { const u = shortUrl(v);
    return `<${u ? `a href="${u}" target="_blank" rel="noopener noreferrer"` : 'div'} class="best rise" style="--i:${i}">
      <div class="best-top">${avHTML(c)}<span>${esc(c.title)}</span></div>${vthumb(v.thumb)}
      <p>${esc(v.title)}</p><small><b>${compact(v.views)}</b> views · ${pct(v.rate, 1)} · ${ago(v.date)}</small>
    </${u ? 'a' : 'div'}>`; }).join('') : '<p class="sub">No Shorts in the last 28 days.</p>';
}
$('#hitMore').addEventListener('click', () => { hitLimit += 12; renderHitRows(); });
segHandler('#hWinSeg', b => { hitWin = +b.dataset.w; hitLimit = 12; renderHitRows(); });
segHandler('#hSortSeg', b => { hitSort = b.dataset.s; hitLimit = 12; renderHitRows(); });
function demoHits() {
  let seed = 23; const rnd = () => (seed = (seed*16807) % 2147483647)/2147483647;
  return { updatedAt:new Date().toISOString(), channels: Array.from({ length:8 }, (_, ci) => {
    const base = [900000, 300000, 60000, 1500000, 400000, 80000, 2000000, 700000][ci];
    const videos = Array.from({ length:40 }, (_, i) => { const age = (i*(.5 + ci*.15) + rnd()*.4)*DAY + 2*3.6e6; const grow = Math.min(1, age/(3*DAY)); const lucky = rnd() < .08 ? 4 + rnd()*6 : .4 + rnd()*1.3;
      const views = Math.round(base*lucky*grow); return { id:'', title:`Inspiration clip ${ci + 1}.${40 - i}`, thumbnail:'', publishedAt:new Date(Date.now() - age).toISOString(), views, likes:Math.round(views*(.02 + rnd()*.05)), comments:0, duration:30, format:'short' }; });
    return { id:'', handle:'@inspo' + (ci + 1), title:'Inspo Channel ' + (ci + 1), avatar:'', subs:base*3, videos }; }) };
}
async function loadHits() {
  try {
    let raw;
    if (DEMO) raw = demoHits();
    else { const r = await fetch(CONFIG.hitsApi, { cache:'no-store' });
      if (r.status === 404) { hitsState = 'missing'; renderHits(); return; }
      if (!r.ok) throw new Error('API returned ' + r.status); raw = await r.json(); if (raw.error) throw new Error(raw.error); }
    hits = prepHits(raw, DEMO); hitsState = 'ok'; renderHits();
  } catch (e) { console.error(e); $('#hitsUpdated').textContent = 'Offline'; if (view === 'hits') toast('Could not load Find a Hit — ' + e.message);
    if (/500/.test(e.message) && !hits) $('#hitsBody').innerHTML = `<div class="card cmp-empty"><b>api/inspiration.js</b> crashed on the server.<br>Usually it's a typo in the channel list — open the file on GitHub and check the list at the top.</div>`; }
}

/* ---------- organic connections ---------- */
const LINKS = [
  ['#goalCard','r',.30,'#cTotal','l',.72,true],
  ['#goalCard','b',.10,'#cAvg','t',.55],
  ['#cTotal','b',.55,'#cPosted','t',.35,false,true],
  ['#cAvg','r',.30,'#cLike','l',.72],
  ['#cLikes','r',.70,'#cPosted','l',.28],
  ['#cLike','b',.50,'#cChart','t',.62,true,true],
  ['#cPosted','b',.35,'#standout','t',.65],
  ['#cChart','r',.22,'#standout','l',.78],
  ['#cChart','b',.14,'#cLatest','t',.32,false,true],
  ['#standout','b',.50,'#cInsights','t',.35,true],
  ['#goalCard','b',.40,'#cAvg','t',.15],
  ['#cTotal','b',.5,'#cAvg','t',.5],
  ['#cAvg','b',.5,'#cLikes','t',.5],
  ['#cLike','b',.5,'#cPosted','t',.5]
];
function anchor(el, side, t) {
  const x = el.offsetLeft, y = el.offsetTop, w = el.offsetWidth, h = el.offsetHeight;
  return side === 'r' ? [x + w, y + h*t] : side === 'l' ? [x, y + h*t] : side === 'b' ? [x + w*t, y + h] : [x + w*t, y];
}
function drawLinks() {
  const grid = $('#ovGrid'), svg = $('#links'); if (!grid || !grid.offsetWidth) return;
  grid.querySelectorAll('.node').forEach(n => n.remove());
  const NS = 'http://www.w3.org/2000/svg'; let html = '', nodes = [], used = new Set();
  LINKS.forEach(([fa, fs, ft, ta, ts, tt, avatar, packet], i) => {
    const A = $(fa), B = $(ta); if (!A || !B) return;
    const key = fa + '>' + ta; if (used.has(key)) return;
    const [x0, y0] = anchor(A, fs, ft), [x1, y1] = anchor(B, ts, tt);
    const vertical = fs === 'b';
    const gap = vertical ? y1 - y0 : x1 - x0;
    if (gap < 4 || gap > 90) return;                       // only connect neighbours
    if (vertical && (x1 < A.offsetLeft - 1 || x0 > B.offsetLeft + B.offsetWidth + 1) && Math.abs(x1 - x0) > 420) return;
    if (!vertical && Math.abs(y1 - y0) > 260) return;
    used.add(key);
    const k = gap*.55;
    const d = vertical ? `M${x0},${y0} C${x0},${y0 + k} ${x1},${y1 - k} ${x1},${y1}` : `M${x0},${y0} C${x0 + k},${y0} ${x1 - k},${y1} ${x1},${y1}`;
    const id = 'w' + i, dur = (2.6 + (i % 3)*.7).toFixed(1);
    html += `<g data-a="${fa}" data-b="${ta}"><path class="wire" id="${id}" d="${d}" style="animation-duration:${(1.4 + (i % 4)*.25).toFixed(2)}s"/>`
      + `<circle class="ring2" cx="${x0}" cy="${y0}" r="6"/><circle class="port" cx="${x0}" cy="${y0}" r="3"/>`
      + `<circle class="ring2" cx="${x1}" cy="${y1}" r="6"/><circle class="port" cx="${x1}" cy="${y1}" r="3"/>`
      + (packet && !reduce ? `<circle class="packet" r="2.6"><animateMotion dur="${dur}s" repeatCount="indefinite" keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines=".45 0 .55 1"><mpath href="#${id}"/></animateMotion></circle>` : '')
      + `</g>`;
    if (avatar) nodes.push([(x0 + x1)/2, (y0 + y1)/2]);
  });
  svg.innerHTML = html;
  nodes.forEach(([x, y]) => { const n = document.createElement('div'); n.className = 'node'; n.style.left = x + 'px'; n.style.top = y + 'px';
    n.innerHTML = data?.avatar ? `<img src="${esc(data.avatar)}" alt="" referrerpolicy="no-referrer">` : esc((data?.name || 'L').charAt(0)); grid.appendChild(n); });
  requestAnimationFrame(() => svg.classList.add('on'));
}
let linkRaf = 0; const queueLinks = () => { cancelAnimationFrame(linkRaf); linkRaf = requestAnimationFrame(drawLinks); };
if ('ResizeObserver' in window) { const ro = new ResizeObserver(queueLinks); $$('#ovGrid > .card').forEach(c => ro.observe(c)); ro.observe($('#ovGrid')); }
addEventListener('resize', queueLinks);
// highlight a card's wires on hover
$('#ovGrid').addEventListener('pointerover', e => { const c = e.target.closest('.card'); $$('#links g').forEach(g => { const on = c && (c.matches(g.dataset.a) || c.matches(g.dataset.b)); g.classList.toggle('hot', !!on); g.querySelector('.wire').classList.toggle('hot', !!on); }); });
$('#ovGrid').addEventListener('pointerleave', () => $$('#links g').forEach(g => { g.classList.remove('hot'); g.querySelector('.wire').classList.remove('hot'); }));

/* ---------- load ---------- */
let loading = false;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 4200); }
async function load(manual = false) {
  if (loading) return; loading = true;
  $$('#refreshDock').forEach(b => { b.classList.remove('spinning'); b.offsetWidth; b.classList.add('spinning'); });
  $('#updated').textContent = 'Syncing…';
  try {
    let raw;
    if (DEMO) raw = demoRaw();
    else { const r = await fetch(CONFIG.api, { cache:'no-store' }); if (!r.ok) throw new Error('API returned ' + r.status); raw = await r.json(); }
    data = build(raw, DEMO);
    render();
    const t = new Date().toLocaleTimeString('en-GB', { hour:'2-digit', minute:'2-digit' });
    $('#updated').textContent = (DEMO ? 'Demo data · ' : 'Live · ') + 'updated ' + t;
    $$('#liveDot,#liveDot2').forEach(x => x.classList.toggle('off', DEMO));
    if (manual) toast('Channel data refreshed');
    loadComp(); loadHits();
  } catch (e) {
    console.error(e);
    $('#updated').textContent = 'Offline';
    $$('#liveDot,#liveDot2').forEach(x => x.classList.add('off'));
    $('#askText').textContent = 'Could not reach your API. Tap refresh to try again.';
    toast('Could not load channel data — ' + e.message);
  } finally { loading = false; }
}

$('#refreshDock').addEventListener('click', () => load(true));
setInterval(() => { if (!document.hidden) load(); }, CONFIG.autoRefreshMinutes*60000);

/* ---------- boot ---------- */
$('#year').textContent = new Date().getFullYear();
setTheme(store.get('lowdiee-v2-theme') || 'dark', false);
const settle = () => { allSegs().forEach(s => placeInd(s, false)); placeNav(false); };
settle(); (document.fonts?.ready || Promise.resolve()).then(settle);
load();
</script>
</body>
</html>
