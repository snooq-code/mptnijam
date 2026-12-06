/* Screen: ridepref (ride preferences) */
V.ridepref=()=>`<div class="pg">${bkt('taxi','Ride preferences','Applied to every ride')}<div class="card">${TG('Quiet ride','Minimal conversation')}${TG('AC on','Cool cabin on arrival')}${TG('Pet friendly','Travelling with a pet',0)}${TG('Extra luggage','Larger boot space',0)}${TG('Wheelchair access','Assistance on request',0)}</div>
<h2>Music</h2><div class="chips">${['Off','Soft','Bollywood','Kannada hits'].map((m,i)=>`<button class="cp ${i==1?'on':''}" onclick="this.parentNode.querySelectorAll('.cp').forEach(x=>x.classList.remove('on'));this.classList.add('on')">${m}</button>`).join('')}</div>
<button class="btn" style="margin-top:18px" onclick="toast('Preferences saved');go('taxi')">Save preferences</button></div>`;
