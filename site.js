// The Share button on playgok.com, in the games and on the home page.
document.addEventListener('click',async e=>{const b=e.target.closest('[data-share]');if(!b)return;
 const url=new URL('.',location.href).href,label=b.querySelector('.lbl'),say=t=>{if(label)label.textContent=t;b.setAttribute('aria-label',t);const l=document.querySelector('#live');if(l)l.textContent=t};
 if(navigator.share){try{await navigator.share({title:document.title,url})}catch{}return}
 try{await navigator.clipboard.writeText(url);say('Link copied')}catch{say('Copy did not work')}});
