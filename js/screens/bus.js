/* Screen: bus (bus rental for weddings, pilgrimages, school trips and festivals) */
const BUSES=[['Mini bus','18 seats · narrow village roads',6500],['Bus','32 seats · most popular for weddings',9500],['Coach','50 seats · long pilgrimage trips',14500]],
BT=['Wedding','Pilgrimage','School trip','Village fair'],BD=[1,2,3,5];
V.bus=()=>{const d=BD[S.bd],pr=i=>BUSES[i][2]*d,seats=[18,32,50][S.bs];return `<div class="pg">${bkt('taxihub','Bus rental','Group travel with driver')}
<h2 style="margin-top:0">What is the trip for?</h2><div class="chips">${BT.map((x,i)=>`<button class="cp ${S.bt==i?'on':''}" onclick="S.bt=${i};go('bus',1)">${x}</button>`).join('')}</div>
<h2>How many days?</h2><div class="chips">${BD.map((x,i)=>`<button class="cp ${S.bd==i?'on':''}" onclick="S.bd=${i};go('bus',1)">${x} ${x>1?'days':'day'}</button>`).join('')}</div>
${PU('Pickup','Rampur village, near the temple')}
<h2>Pick a bus</h2>${BUSES.map((v,i)=>RV(busSvg(80),v[0],v[1],pr(i),`S.bs=${i};go('bus',1)`,S.bs==i,'₹'+Math.round(pr(i)/[18,32,50][i])+' / person')).join('')}
<div class="card" style="margin-top:6px">${KV([['Included',d*250+' km, driver and fuel'],['Extra km','₹32 / km'],['Driver stay and food','Included'],['Toll and parking','As per actual'],['Advance','20% to confirm']])}</div>
${RN}
<button class="btn" style="margin-top:14px;justify-content:space-between" onclick="done('Bus booked','Our team will call to confirm your route','rhist')"><span>Book ${BUSES[S.bs][0]} for ${seats}</span><span>₹${pr(S.bs).toLocaleString('en-IN')}</span></button>${TB('bus')}</div>`};
