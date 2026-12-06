/* Screen: van (van rental with driver for families, farm goods and group trips) */
const VP=[['Half day','6 hr · 60 km',1],['Full day','12 hr · 120 km',1.8],['2 days','2 days · 300 km',3.4],['3 days','3 days · 450 km',4.9]],
VANS=[['Eeco / Omni','7 seats · family trips and errands',1100],['Maxx / Bolero','9 seats · rough village roads',1500],['Pickup van','1 tonne goods · crops, cattle feed, furniture',1700],['Tempo Traveller','12 seats · pilgrimage and weddings',2600]];
const VT=[['Market',8],['Hospital',12],['Town',15],['District city',40]],VK=[16,18,20,24];
V.van=()=>{if(S.vm==null)S.vm=0;const p=VP[S.vd],rent=S.vm==1,pr=i=>rent?Math.round(VANS[i][2]*p[2]/10)*10:80+VT[S.vt||0][1]*VK[i];return `<div class="pg">${bkt('taxihub',rent?'Van rental':'Van ride','With driver · for family and farm')}
<div class="seg" style="margin-top:0">${['Van ride','Van rental'].map((x,i)=>`<button class="${S.vm==i?'on':''}" onclick="S.vm=${i};go('van',1)">${x}</button>`).join('')}</div>
<div class="chips" style="margin-top:12px">${rent?VP.map((x,i)=>`<button class="cp ${S.vd==i?'on':''}" onclick="S.vd=${i};go('van',1)">${x[0]}</button>`).join(''):VT.map((x,i)=>`<button class="cp ${(S.vt||0)==i?'on':''}" onclick="S.vt=${i};go('van',1)">${x[0]} · ${x[1]} km</button>`).join('')}</div>
${PU()}
<h2>Pick a van</h2>${VANS.map((v,i)=>RV(vanSvg(80),v[0],v[1],pr(i),`S.vn=${i};go('van',1)`,S.vn==i)).join('')}
<div class="card" style="margin-top:6px">${KV(rent?[['Included',p[1]],['Extra km','₹13 / km'],['Driver food and stay','Included on multi-day trips'],['Toll and parking','As per actual'],['Advance','₹500, rest on trip']]:[['Trip','One way, '+VT[S.vt||0][1]+' km'],['Per km','₹'+VK[S.vn]],['Waiting','Free up to 15 min'],['Luggage and goods','Allowed'],['Payment','Cash, UPI or wallet']])}</div>
${RN}
<button class="btn" style="margin-top:14px;justify-content:space-between" onclick="done('${rent?'Van rental booked':'Van booked'}','Driver will call you before pickup','rhist')"><span>${rent?'Book':'Ride in'} ${VANS[S.vn][0]}</span><span>₹${pr(S.vn).toLocaleString('en-IN')}</span></button>${TB('van')}</div>`};
