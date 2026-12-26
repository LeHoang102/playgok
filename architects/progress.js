// Saved progress, the same in every Games of Knowledge game.
// It is kept in this browser, and in the player's private space in their account when the page can reach one.
// To move a game to a website with its own sign-in, rewrite connect() so that it finds the player and sets doc to
// something with get() and set(). Nothing in game.js has to change.
globalThis.GokProgress=(key,name)=>{
 let doc=null,timer=0,where='',tell=()=>{};
 const at=w=>{if(w!==where){where=w;tell()}};
 const pack=({cur,end,...rest})=>JSON.parse(JSON.stringify(rest));
 const send=S=>doc.set(pack(S)).then(()=>at('account'),()=>at('browser'));
 return{
  read(){try{return JSON.parse(localStorage.getItem(key))}catch{return null}},
  write(S){try{localStorage.setItem(key,JSON.stringify(S))}catch{}if(doc){clearTimeout(timer);timer=setTimeout(()=>send(S),1200)}},
  // take(saved) gives the game the copy from the account; it returns the state that is now current.
  async connect(take){if(!window.claude?.use)return at('browser');
   try{const[db,user]=await Promise.all([claude.use('db'),claude.use('user')]),id=await user?.id();if(!db||!id)return at('browser');
    const ref=db.doc(`data/users/${id}/${name}`),s=await ref.get();if(s.metadata?.fromCache)return at('browser');
    const S=take(s.exists?JSON.parse(JSON.stringify(s.data())):null);doc=ref;if(S.n)send(S);else at('account')}catch{at('browser')}},
  onchange(f){tell=f},
  note:()=>({account:'Your progress is saved to your Claude account.',browser:'Your progress is saved in this browser only.'})[where]||''};
};
