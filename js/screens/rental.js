/* Screen: rental (hourly packages) */
const RP=[['2 hr','20 km',620],['4 hr','40 km',1150],['8 hr','80 km',2100],['12 hr','120 km',2900]],RF=[.85,1,1.1,1.45,2.6];
V.rental=()=>{const pk=RP[S.rpk],pr=i=>Math.round(pk[2]*RF[i]/10)*10;return `<div class="pg">${bkt('taxihub','Rentals','Hourly cars with a driver')}<div class="chips">${RP.map((r,i)=>`<button class="cp ${S.rpk==i?'on':''}" onclick="S.rpk=${i};go('rental',1)">${r[0]} · ${r[1]}</button>`).join('')}</div>
<div class="card row" style="margin-top:12px"><div class="chip">${ic('pin')}</div><div class="g"><b>Pickup</b><span>Koramangala, 5th Block</span></div><button class="pill" onclick="go('pick')">Change</button></div>
<h2>Pick a car</h2>${CARS.map((v,i)=>VR(i,`S.cv=${i};go('rental',1)`,pr(i),v[1])).join('')}
<div class="card" style="margin-top:6px">${KV([['Included',pk[0]+' and '+pk[1]],['Extra km','₹14 / km'],['Extra hour','₹140 / hr'],['Waiting','Free up to 10 min']])}</div>
<button class="btn" style="margin-top:14px;justify-content:space-between" onclick="done('Rental booked','Your driver arrives at pickup time','rhist')"><span>Book rental</span><span>₹${pr(S.cv)}</span></button>${TB('rental')}</div>`};
