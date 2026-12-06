/* Screen: search */
V.search=()=>`<div class="pg"><div class="bh"><button class="ibtn" onclick="go('home')">${ic('back')}</button><input id="q" class="inp" style="padding:13px 16px" placeholder="Search rides, biryani, stays" oninput="srch(this.value)" aria-label="Search"></div><div id="sr"></div></div>`;
A.search=()=>{srch('');$('#q').focus()};
