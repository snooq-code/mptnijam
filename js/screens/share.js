/* Screen: share (Yellu Share carpool) */
V.share=()=>{const pr=110*S.sit;return `<div class="pg">${bkt('taxihub','Yellu Share','Split the ride, save up to 40%')}<div class="lcard" style="cursor:default"><small>You save</small><div class="d gold" style="font-size:48px">₹${184*S.sit-pr+(S.sit==1?0:0)||74}</div><span class="sub">compared with a solo EV Prime</span></div>
<h2>Seats</h2><div class="seg" style="margin:0">${[1,2].map(n=>`<button class="${S.sit==n?'on':''}" onclick="S.sit=${n};go('share',1)">${n} seat${n>1?'s':''}</button>`).join('')}</div>
<h2>Matched riders</h2><div class="card row"><div class="av">PR</div><div class="av" style="margin-left:-20px">SK</div><div class="g"><b>2 riders going your way</b><span>Adds about 6 min to your trip</span></div></div>
<div class="card" style="margin-top:12px">${KV([['Your share fare','₹'+pr],['Solo fare','₹'+184*S.sit],['Pickup window','2 min']])}</div>
<button class="btn" style="margin-top:14px;justify-content:space-between" onclick="go('finding')"><span>Book Share</span><span>₹${pr}</span></button></div>`};
