
import asyncio, os
OUT=".."; SRC=OUT+"/src"; PH=OUT+"/phones"; A=OUT+"/assets3d/clean"
CSS=open(SRC+"/base.css").read()
g={}
exec(open(OUT+"/build.py").read().split("SCREENS={}")[0], g)
mark=g["mark"]; ic=g["ic"]
GRAIN = """body:after{content:'';position:absolute;inset:0;pointer-events:none;opacity:.09;mix-blend-mode:overlay;z-index:90;
 background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")}"""
GRID = """<div style="position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.035) 1px,transparent 1px);background-size:64px 64px;mask-image:radial-gradient(ellipse at 50% 50%,#000 30%,transparent 80%);-webkit-mask-image:radial-gradient(ellipse at 50% 50%,#000 30%,transparent 80%)"></div>"""

def phone(k, style):
    return f'<img src="file://{PH}/{k}.png" style="position:absolute;{style}">'

# ---------------- HERO ----------------
hero = f"""
<div style="position:absolute;inset:0;background:
 radial-gradient(45% 55% at 78% 45%, rgba(91,104,255,.55) 0%, rgba(91,104,255,0) 70%),
 radial-gradient(35% 45% at 95% 95%, rgba(67,227,208,.30) 0%, rgba(67,227,208,0) 70%),
 radial-gradient(40% 50% at 0% 100%, rgba(60,40,190,.35) 0%, rgba(60,40,190,0) 70%),
 linear-gradient(150deg,#0B1133 0%,#070A1F 55%,#040612 100%)"></div>
{GRID}
<div style="position:absolute;left:1600px;top:1180px;width:1400px;height:300px;border-radius:50%;background:radial-gradient(ellipse,rgba(0,0,0,.65),transparent 70%);filter:blur(30px);transform:translate(-50%,0)"></div>

<div style="position:absolute;left:120px;top:110px;z-index:20">
 <div style="display:flex;align-items:center;gap:16px">{mark(64)}<span style="font-size:44px;font-weight:800;letter-spacing:-.04em;color:#fff">insuro<span style="color:#43E3D0">.</span></span></div>
 <div style="margin-top:92px;display:inline-flex;align-items:center;gap:10px;padding:10px 18px;border-radius:99px;border:1px solid rgba(125,240,225,.35);background:rgba(67,227,208,.10);color:#7DF0E1;font-size:17px;font-weight:800;letter-spacing:.14em;text-transform:uppercase">Paytm Build for India AI Hackathon · Insurance</div>
 <div style="margin-top:30px;font-size:104px;line-height:1.0;font-weight:800;letter-spacing:-.05em;color:#fff">Insurance,<br><span style="background:linear-gradient(90deg,#7DF0E1,#7C88FF);-webkit-background-clip:text;background-clip:text;color:transparent">by default.</span></div>
 <div style="margin-top:30px;font-size:27px;line-height:1.45;color:rgba(255,255,255,.68);font-weight:500;max-width:720px">An AI insurance expert that reads the fine print of Indian policies, shows the green benefits and hidden red flags, works out what your cover really pays, and argues your claim alongside you.</div>
 <div style="margin-top:54px;display:flex;gap:14px;flex-wrap:wrap;max-width:760px">
  {"".join(f'<span style="display:inline-flex;align-items:center;gap:10px;padding:13px 20px;border-radius:18px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.13);color:#fff;font-size:19px;font-weight:700;box-shadow:inset 0 1px 0 rgba(255,255,255,.12)">{ic(i,"#7DF0E1",22)}{t}</span>' for i,t in [("book","Policy Library"),("eye","Policy X-ray: red flags"),("shield","Real Cover Value"),("chat","Claim Helper"),("doc","Claim Advocate"),("mic","Voice in 3 languages")])}
 </div>
 <div style="margin-top:70px;font-size:17px;color:rgba(255,255,255,.42);font-weight:600">Sample UI/UX prototype · all names, policies and amounts are fictional</div>
</div>

<div style="position:absolute;left:860px;top:0;width:1540px;height:1350px;perspective:2600px;z-index:10">
 {phone("04_xray_summary","left:30px;top:190px;width:500px;transform:rotateY(24deg) rotateZ(-5deg);transform-origin:center;filter:drop-shadow(-30px 60px 60px rgba(0,0,0,.6)) brightness(.92)")}
 {phone("10_claim_helper","left:960px;top:190px;width:500px;transform:rotateY(-24deg) rotateZ(5deg);transform-origin:center;filter:drop-shadow(30px 60px 60px rgba(0,0,0,.6)) brightness(.92)")}
 {phone("06_real_cover_value","left:455px;top:70px;width:580px;filter:drop-shadow(0 70px 70px rgba(0,0,0,.7))")}
</div>
"""

# ---------------- OVERVIEW ----------------
screens=[("01_superapp_home","01","Super-app home (concept)"),("02_home_dashboard","02","Insuro home dashboard"),("03_policy_library","03","Policy Library"),("04_xray_summary","04","Policy X-ray"),
         ("05_xray_clause_detail","05","X-ray clause detail"),("06_real_cover_value","06","Real Cover Value"),("07_compare","07","Compare 3 policies"),("08_voice_quote_hindi","08","Voice quote in Hindi"),
         ("09_upi_success_trip_cover","09","UPI success · ₹19 trip cover"),("10_claim_helper","10","Claim Helper"),("11_document_checker_tracker","11","Document checker & tracker"),("12_claim_advocate","12","Claim Advocate"),
         ("13_advocate_letter_draft","13","Advocate letter draft"),("14_autopay_renewal_recheck","14","UPI AutoPay renewal"),("15_shop_shield","15","Shop Shield"),("16_family_health_tier2","16","Family health · Tier 2")]
cells=""
for i,(k,n,t) in enumerate(screens):
    col=i%4; row=i//4
    x=110+col*580; y=400+row*1180
    rot = [-2.0,1.2,-1.2,2.0][col] * (1 if row%2==0 else -1)
    cells+=f'''<div style="position:absolute;left:{x}px;top:{y}px;width:520px;text-align:center">
      <img src="file://{PH}/{k}.png" style="width:520px;transform:rotate({rot}deg);filter:drop-shadow(0 50px 50px rgba(0,0,0,.6))">
      <div style="margin-top:34px;display:inline-flex;align-items:center;gap:12px;padding:10px 20px;border-radius:99px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.13);color:#fff;font-size:22px;font-weight:800;letter-spacing:-.01em"><span style="color:#7DF0E1">{n}</span>{t}</div>
    </div>'''
swatches="".join(f'<div style="display:flex;flex-direction:column;align-items:center;gap:8px"><div style="width:64px;height:64px;border-radius:20px;background:{c};border:1px solid rgba(255,255,255,.18);box-shadow:0 12px 24px -10px rgba(0,0,0,.6)"></div><span style="font-size:14px;font-weight:700;color:rgba(255,255,255,.6)">{n}</span></div>' for c,n in [("#070A1F","Midnight"),("#1B2368","Indigo"),("#4B5BFF","Electric"),("#43E3D0","Aqua"),("#3ED6A8","Benefits"),("#FF7A7E","Red flags"),("#FFCB73","Fine print")])
overview=f"""
<div style="position:absolute;inset:0;background:
 radial-gradient(40% 30% at 10% 0%, rgba(91,104,255,.5) 0%, rgba(91,104,255,0) 70%),
 radial-gradient(35% 25% at 95% 100%, rgba(67,227,208,.25) 0%, rgba(67,227,208,0) 70%),
 linear-gradient(160deg,#0B1133 0%,#070A1F 55%,#040612 100%)"></div>
{GRID}
<div style="position:absolute;left:110px;right:110px;top:80px;display:flex;justify-content:space-between;align-items:flex-end">
 <div><div style="display:flex;align-items:center;gap:16px">{mark(60)}<span style="font-size:40px;font-weight:800;letter-spacing:-.04em;color:#fff">insuro<span style="color:#43E3D0">.</span></span></div>
  <div style="margin-top:26px;font-size:76px;font-weight:800;letter-spacing:-.045em;color:#fff;line-height:1">Insurance, <span style="background:linear-gradient(90deg,#7DF0E1,#7C88FF);-webkit-background-clip:text;background-clip:text;color:transparent">by default.</span></div>
  <div style="margin-top:16px;font-size:24px;color:rgba(255,255,255,.62);font-weight:500">Final UI/UX prototype · 16 screens across all modules · Paytm Build for India AI Hackathon · all names, policies and amounts are fictional</div></div>
 <div style="display:flex;gap:22px;align-items:flex-end">
  <div style="text-align:center;padding-right:26px;border-right:1px solid rgba(255,255,255,.12)"><div style="font-size:64px;font-weight:800;letter-spacing:-.05em;color:#fff;line-height:1">Aa</div><div style="font-size:14px;font-weight:700;color:rgba(255,255,255,.6);margin-top:8px">Manrope</div><div style="font-size:13px;font-weight:600;color:rgba(255,255,255,.45);margin-top:2px"><span class="hi">हिन्दी</span> · <span class="te">తెలుగు</span></div></div>
  {swatches}</div>
</div>
{cells}
"""
def doc(body,w,h):
    return f'<!doctype html><html><head><meta charset="utf-8"><style>{CSS}\nhtml,body{{margin:0;width:{w}px;height:{h}px;position:relative;overflow:hidden;background:#040612}}\n{GRAIN}</style></head><body>{body}</body></html>'
open(SRC+"/hero.html","w").write(doc(hero,2400,1350))
open(SRC+"/overview.html","w").write(doc(overview,2520,5180))

async def main():
    from playwright.async_api import async_playwright
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome")
        for name,out,w,h in [("hero","hero_3phones",2400,1350),("overview","overview_board",2520,5180)]:
            pg=await b.new_page(viewport={"width":w,"height":h},device_scale_factor=1.5 if name=="overview" else 1.5)
            await pg.goto(f"file://{SRC}/{name}.html"); await pg.wait_for_timeout(900)
            await pg.screenshot(path=f"{OUT}/{out}.png"); await pg.close()
        await b.close()
asyncio.run(main())
