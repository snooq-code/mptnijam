/* Screen: taxi (choose your ride) */
V.taxi=()=>{const c=CARS[S.cv];return `<div class="pg">${bkt('taxihub','Choose your ride','Office to Indiranagar · 6.4 km · 22 min')}${MAP(190)}
<div style="margin-top:14px">${CARS.map((v,i)=>VR(i,`S.cv=${i};go('taxi',1)`,v[2],v[1]+' · '+v[3]+' away')).join('')}</div>
<div class="card row" style="margin-top:12px" onclick="go('pay')"><div class="chip">${ic('wallet')}</div><div class="g"><b>Yellu Wallet</b><span>₹860 available</span></div>${CH}</div>
<div class="card row" style="margin-top:10px" onclick="go('ridepref')"><div class="chip">${ic('user')}</div><div class="g"><b>Ride preferences</b><span>Quiet ride · AC on</span></div>${CH}</div>
<button class="btn" style="margin-top:14px;justify-content:space-between" onclick="go('fare')"><span>Continue with ${c[0]}</span><span>₹${c[2]}</span></button></div>`};
A.taxi=()=>{const p=$('#rt');p&&p.style.setProperty('--L',p.getTotalLength());$('#cr')&&ride(p,$('#cr'),70);let s=177;S.tm.push(setInterval(()=>{s=s>0?s-1:177;const e=$('#eta');e&&(e.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0'))},1000))};
