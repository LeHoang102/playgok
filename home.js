// Shows the level reached in each game on this device. The games save it themselves.
for(const el of document.querySelectorAll('[data-key]')){try{const S=JSON.parse(localStorage.getItem(el.dataset.key));if(!S||!S.n||!S.lv)continue;
 let p=Math.max(0,...Object.values(S.lv)),l=1;while(p>=l+4)p-=l+++4;el.textContent='Level '+l;el.hidden=false}catch{}}
