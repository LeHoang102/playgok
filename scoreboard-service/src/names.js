// Nicknames on the scoreboard: one word of 3 to 14 letters and digits, so that full names, phone numbers, email and web
// addresses do not fit. The word lists catch common rude words in English, Vietnamese, Malay, Hokkien and Mandarin pinyin.
// No list catches everything. The admin page removes the rest.
const ANY=['fuck','fvck','phuck','shit','bitch','cunt','nigg','fagg','whore','slut','penis','vagina','pussy','porn','dildo','blowjob','handjob','masturb','orgasm','bollock','asshole','arsehole','bastard','dickhead','retard','hitler','nazi','rapist','paedo','molest','suicid','killyou','killme','killyour','jihad','cocaine','onlyfans','boob','titties','cumshot','jizz','motherf',
 'ditme','ditmẹ','dumemay','dcmm','vailon','vlon','concac','concak','cailon','lonme','bucu','deoma','thangcho','cutme',
 'cheebye','chibai','cibai','jibai','kanina','kannina','knnccb','lanjiao','lancheow','lanpa','pukimak','pukima','kimak','sundal','pantat','kontol','memek','ngentot','bodoh',
 'caonima','shabi','wocao','tamade','nimabi','hundan'];
// Short ones only count when they are the whole word, apart from digits. "Grass", "Torpedo" and "Fukuoka" are fine.
const WHOLE=['fuk','wank','wanker','twat','twats','pedo','heroin','duma','dume','occho','babi','jiba','ass','arse','cock','dick','cum','tit','tits','sex','sexy','fag','lesbo','homo','rape','raper','kkk','die','dead','kill','killer','anal','anus','nude','naked','hell','damn','crap','piss','poop','stupid','idiot','loser','fat','ugly','drug','drugs','weed','meth','lon','cac','buoi','dit','deo','dcm','vcl','vkl','dkm','clgt','ngu','cave','knn','ccb','cb','nmsl','sb','kns','tmd','cao',
 'admin','administrator','moderator','mod','owner','system','official','gok','playgok','claude','anthropic','teacher','staff','support','null','undefined','you','anonymous'];
const LEET={0:'o',1:'i',3:'e',4:'a',5:'s',7:'t',8:'b',9:'g'};
const plain=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/đ/g,'d');
const once=s=>s.replace(/(.)\1+/g,'$1');
const LISTS=[ANY.map(plain),ANY.map(w=>once(plain(w))).filter(w=>w.length>3)],SET=new Set(WHOLE);
// Two nicknames that look alike count as the same one.
export const keyOf=s=>plain(s);
export function check(raw){
 const nick=String(raw??'').normalize('NFC').trim();
 if(/\s/.test(nick))return{why:'space'};
 const n=[...nick].length;if(n<3||n>14)return{why:'length'};
 if(!/^[\p{Script=Latin}0-9]+$/u.test(nick)||!/\p{L}/u.test(nick))return{why:'letters'};
 if((nick.match(/\d/g)||[]).length>3)return{why:'digits'};
 const p=plain(nick),l=p.replace(/\d/g,d=>LEET[d]||d),bare=p.replace(/\d/g,'');
 if([p,l,bare].some(x=>LISTS[0].some(w=>x.includes(w))||LISTS[1].some(w=>once(x).includes(w))||SET.has(x)))return{why:'word'};
 return{nick}}
