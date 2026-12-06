/* Screen: tripdet (trip details) */
V.tripdet=()=>`<div class="pg">${bkt('rhist','Trip details','Yesterday · EV Prime')}${MAP(170,false)}
<div class="card" style="margin-top:12px"><div class="tlw">${[['6:42 PM','Office, Koramangala'],['7:04 PM','Indiranagar, 12th Main']].map(s=>`<div class="st on"><b>${s[0]}</b><span style="font-size:12.5px;color:var(--mute)">${s[1]}</span></div>`).join('')}</div></div>
<div class="card" style="margin-top:12px">${KV([['Distance','6.4 km'],['Duration','22 min'],['Vehicle','EV Prime'],['Paid with','Yellu Wallet'],['Total','₹184']])}</div>
<div class="card row" style="margin-top:12px" onclick="go('driverp')"><div class="av">RK</div><div class="g"><b>Ravi Kumar</b><span>★ 5.0 · You rated</span></div>${CH}</div>
<div class="row" style="gap:10px;margin-top:14px"><button class="btn g" onclick="go('taxi')">Rebook</button><button class="btn k g" onclick="go('rrec')">Receipt</button></div>
<div class="row" style="gap:10px;margin-top:10px"><button class="btn k g" onclick="go('lost')">Lost item</button><button class="btn k g" onclick="go('help')">Get help</button></div></div>`;
A.tripdet=()=>{const p=$('#rt');p&&p.style.setProperty('--L',p.getTotalLength())};
