/* Screen: auto (auto-rickshaw rides for villages and small towns) */
const AUTOS=[['Auto','3 seats · local auto rickshaw',30,14],['E-Auto','3 seats · electric, quiet and cheap',30,12],['Cargo auto','Goods up to 500 kg · crops, sacks, parcels',50,18]],
TRIPS=[['Bus stand',3],['Village market',8],['Hospital',12],['Town',15],['Railway station',22]];
V.auto=()=>{const a=AUTOS[S.au],t=TRIPS[S.ad],f=i=>AUTOS[i][2]+TRIPS[S.ad][1]*AUTOS[i][3],shared=S.am==1;return `<div class="pg">${bkt('taxihub','Auto ride','Village to town, quick and cheap')}
<div class="seg" style="margin-top:0">${['Private auto','Shared auto'].map((x,i)=>`<button class="${S.am==i?'on':''}" onclick="S.am=${i};go('auto',1)">${x}</button>`).join('')}</div>
${PU()}
<h2>Where to?</h2><div class="chips">${TRIPS.map((x,i)=>`<button class="cp ${S.ad==i?'on':''}" onclick="S.ad=${i};go('auto',1)">${x[0]} · ${x[1]} km</button>`).join('')}</div>
<h2>Pick an auto</h2>${AUTOS.map((v,i)=>(shared&&i==2)?'':RV(autoSvg(80),v[0],v[1],shared?Math.round(f(i)/3*1.15):f(i),`S.au=${i};go('auto',1)`,S.au==i||(shared&&S.au==2&&i==0),shared?'per seat':'')).join('')}
<div class="card" style="margin-top:6px">${KV([['Distance',t[1]+' km'],['Base fare','₹'+a[2]],['Per km','₹'+a[3]],['Waiting','Free up to 10 min'],['Payment','Cash, UPI or wallet']])}</div>
${RN}
<button class="btn" style="margin-top:14px;justify-content:space-between" onclick="done('Auto booked','Your driver is on the way to your village','rhist')"><span>Book ${shared?'a seat':a[0]}</span><span>₹${shared?Math.round(f(S.au==2?0:S.au)/3*1.15):f(S.au)}</span></button>${TB('auto')}</div>`};
