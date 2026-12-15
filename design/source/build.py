
import os, asyncio, math
OUT=".."; SRC=OUT+"/src"; A=OUT+"/assets3d/clean"
os.makedirs(SRC,exist_ok=True)
CSS=open(SRC+"/base.css").read()

P={
"mic":'<rect x="9" y="2.5" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3.5"/>',
"lock":'<rect x="4.5" y="10.5" width="15" height="10.5" rx="3"/><path d="M8 10.5V7.5a4 4 0 018 0v3"/>',
"check":'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
"shield":'<path d="M12 2.8l7.5 2.8v5.9c0 4.6-3.1 8.2-7.5 9.7-4.4-1.5-7.5-5.1-7.5-9.7V5.6z"/>',
"phoneoff":'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/><path d="M3 3l18 18"/>',
"user":'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0116 0"/>',
"home":'<path d="M4 10.5l8-7 8 7V20a1 1 0 01-1 1h-4.5v-6h-5v6H5a1 1 0 01-1-1z"/>',
"doc":'<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>',
"bell":'<path d="M6 17V11a6 6 0 0112 0v6l2 2H4zM10 21h4"/>',
"chat":'<path d="M4 5h16v11H9l-5 4z"/>',
"back":'<path d="M15 5l-7 7 7 7"/>',
"pause":'<path d="M8.5 5v14M15.5 5v14"/>',
"x":'<path d="M6 6l12 12M18 6L6 18"/>',
"store":'<path d="M3 9l2-5h14l2 5M4 9v11h16V9M3 9a3 3 0 006 0 3 3 0 006 0 3 3 0 006 0M10 20v-6h4v6"/>',
"box":'<path d="M3 8l9-5 9 5v9l-9 5-9-5zM3 8l9 5 9-5M12 13v9"/>',
"qr":'<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 14h2v6h-4M14 18h2"/>',
"users":'<circle cx="9" cy="8" r="3.5"/><path d="M2 20a7 7 0 0114 0M16 4.5a3.5 3.5 0 010 7M18 14a6 6 0 013 6"/>',
"plane":'<path d="M3 13l18-8-6 15-3-6z"/>',
"heart":'<path d="M12 20S4 14.5 4 9a4.5 4.5 0 018-2.5A4.5 4.5 0 0120 9c0 5.5-8 11-8 11z"/>',
"bike":'<circle cx="6" cy="16" r="3.5"/><circle cx="18" cy="16" r="3.5"/><path d="M6 16l4-8h4l4 8M10 8H8"/>',
"repeat":'<path d="M17 2l4 4-4 4"/><path d="M3 11V9a4 4 0 014-4h14"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v2a4 4 0 01-4 4H3"/>',
"upload":'<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>',
"clock":'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
"book":'<path d="M5 4h10a3 3 0 013 3v13H8a3 3 0 01-3-3zM8 8h7"/>',
"spark":'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>',
"kb":'<rect x="3" y="6" width="18" height="12" rx="3"/><path d="M7 10h.01M11 10h.01M15 10h.01M8 14h8"/>',
"arrow":'<path d="M5 12h14M13 6l6 6-6 6"/>',
"chev":'<path d="M9 6l6 6-6 6"/>',
"plus":'<path d="M12 5v14M5 12h14"/>',
"camera":'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
"cal":'<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
"wallet":'<rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18M16 14.5h2"/>',
"eye":'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
"key":'<circle cx="8" cy="14" r="4"/><path d="M11 11l9-9M17 5l2 2M14.5 7.5l2 2"/>',
}
def ic(n,c="currentColor",s=20,fill="none",sw=2):
    return f'<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="{fill}" stroke="{c}" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round">{P[n]}</svg>'
def img3d(n,style): return f'<img src="file://{A}/{n}.png" style="{style}">'
def mark(size=32):
    return f'<div class="mark" style="width:{size}px;height:{size}px;border-radius:{size*0.31}px"><svg width="{size*0.62}" height="{size*0.62}" viewBox="0 0 24 24"><path d="M12 2.6l7.6 2.9v5.8c0 4.7-3.1 8.4-7.6 10.1-4.5-1.7-7.6-5.4-7.6-10.1V5.5z" fill="none" stroke="#fff" stroke-width="1.7" stroke-linejoin="round" opacity=".95"/><path d="M8.4 12.2l2.6 2.6 4.8-5.2" fill="none" stroke="#7DF0E1" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg></div>'
def logo(dark=False,size=32): return f'<div class="logo" style="color:{"#fff" if dark else "#0B1130"}">{mark(size)}<span>insuro<span style="color:#43E3D0">.</span></span></div>'

def sb(dark=False, android=False):
    c="#fff" if dark else "#0B1130"
    right = f'<svg width="18" height="12" viewBox="0 0 18 12" fill="{c}"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1" opacity=".35"/></svg>'
    if android:
        right += f'<svg width="15" height="13" viewBox="0 0 16 13" fill="{c}"><path d="M8 12.5L.6 4.6a10.6 10.6 0 0114.8 0z"/></svg>'
    right += f'<svg width="27" height="13" viewBox="0 0 27 13"><rect x=".6" y=".6" width="22" height="11.8" rx="3.6" fill="none" stroke="{c}" opacity=".4"/><rect x="2.2" y="2.2" width="16" height="8.6" rx="2.2" fill="{c}"/><path d="M24.4 4.4v4.2c1-.4 1.6-1.1 1.6-2.1s-.6-1.7-1.6-2.1z" fill="{c}" opacity=".45"/></svg>'
    t = "9:41" if not android else "9:41"
    return f'<div class="sb" style="color:{c};{"padding-left:26px" if android else ""}"><span style="{"margin-left:6px" if not android else "margin-left:0"}">{t}</span><span class="r">{right}</span></div>'

def frame(inner, kind="ip", dark=False):
    if kind=="ip":
        return f'<div class="shadow"><div class="ip"><div class="sidekey" style="left:-3px;top:170px;width:4px;height:32px"></div><div class="sidekey" style="left:-3px;top:222px;width:4px;height:58px"></div><div class="sidekey" style="left:-3px;top:292px;width:4px;height:58px"></div><div class="sidekey" style="right:-3px;top:250px;width:4px;height:92px"></div><div class="bz"><div class="scr">{inner}<div class="island"></div><div class="home-ind" style="background:{"rgba(255,255,255,.75)" if dark else "rgba(11,17,48,.8)"}"></div></div></div></div></div>'
    return f'<div class="shadow"><div class="px"><div class="sidekey" style="right:-3px;top:190px;width:4px;height:80px;position:absolute"></div><div class="bz"><div class="scr">{inner}<div class="hole"></div><div class="home-ind" style="background:{"rgba(255,255,255,.75)" if dark else "rgba(11,17,48,.8)"}"></div></div></div></div></div>'

def page(body, w, h, cls=""):
    return f'<!doctype html><html><head><meta charset="utf-8"><style>{CSS}\n:root{{--W:{w}px;--H:{h}px}}</style></head><body class="{cls}">{body}</body></html>'

def ring(pct, size=120, sw=10, track="rgba(255,255,255,.12)", c1="#7DF0E1", c2="#4B5BFF", gid="g"):
    r=(size-sw)/2; C=2*math.pi*r
    return f'<svg width="{size}" height="{size}" viewBox="0 0 {size} {size}" style="transform:rotate(-90deg)"><defs><linearGradient id="{gid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{c1}"/><stop offset="1" stop-color="{c2}"/></linearGradient></defs><circle cx="{size/2}" cy="{size/2}" r="{r}" stroke="{track}" stroke-width="{sw}" fill="none"/><circle cx="{size/2}" cy="{size/2}" r="{r}" stroke="url(#{gid})" stroke-width="{sw}" fill="none" stroke-linecap="round" stroke-dasharray="{C*pct:.1f} {C:.1f}"/></svg>'

SCREENS={}
exec(open(SRC+"/screens.py").read())

async def main():
    from playwright.async_api import async_playwright
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome")
        for k,v in SCREENS.items():
            W,H = v["size"]
            body=f'<div class="stagewrap">{frame(v["html"], v.get("frame","ip"), v["dark"])}<div class="cap"><div class="k">{v["kicker"]}</div><b>{v["title"]}</b><span>{v["gap"]}</span></div></div>'
            cls="stage"+("" if v.get("stage_dark",True) else " light")
            h=page(body,W,H,cls); open(f"{SRC}/{k}.html","w").write(h)
            ctx=await b.new_context(viewport={"width":W,"height":H},device_scale_factor=2)
            pg=await ctx.new_page(); await pg.goto("file://"+SRC+"/"+k+".html"); await pg.wait_for_timeout(700)
            await pg.screenshot(path=f"{OUT}/{k}.png"); await ctx.close()
        await b.close()
asyncio.run(main())
