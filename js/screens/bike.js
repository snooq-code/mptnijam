/* Screen: bike (self-ride bike and scooter rental) */
const BIKES=[['Scooter','Activa or Jupiter · easy for everyone',349],['Motorcycle','Splendor or Shine 100 to 125 cc · village roads',399],['Royal Enfield','Bullet 350 · long rides and hills',899],['E-bike','Electric scooter · 80 km range',299]],
BKD=[['4 hours',.55],['1 day',1],['3 days',2.7],['1 week',6]];
V.bike=()=>{const d=BKD[S.bkd],pr=i=>Math.round(BIKES[i][2]*d[1]/10)*10;return `<div class="pg">${bkt('taxihub','Bike rental','Ride on your own, helmet included')}
<div class="chips">${BKD.map((x,i)=>`<button class="cp ${S.bkd==i?'on':''}" onclick="S.bkd=${i};go('bike',1)">${x[0]}</button>`).join('')}</div>
${PU('Pick up bike from','Rampur Yellu point, near bus stand')}
<h2>Pick a bike</h2>${BIKES.map((v,i)=>RV(bikeSvg(80),v[0],v[1],pr(i),`S.bk=${i};go('bike',1)`,S.bk==i)).join('')}
<div class="card" style="margin-top:6px">${KV([['Helmet','Free, 2 included'],['Fuel','Not included, return as received'],['Kilometres','100 km a day free, then ₹4 / km'],['Deposit','₹1,000 refundable'],['Needed','Driving licence and Aadhaar']])}</div>
<div class="card row" style="margin-top:12px" onclick="go('kyc')"><div class="chip">${ic('shield')}</div><div class="g"><b>Verify your licence</b><span>One time check, takes 2 minutes</span></div>${ic('right',18)}</div>
${RN}
<button class="btn" style="margin-top:14px;justify-content:space-between" onclick="done('Bike booked','Show your licence at the pickup point','rhist')"><span>Book ${BIKES[S.bk][0]}</span><span>₹${pr(S.bk).toLocaleString('en-IN')}</span></button>${TB('bike')}</div>`};
