(function(){
'use strict';
var T=window.ZT||{},R=document.documentElement,anim=R.classList.contains('anim');
function q(s,r){return (r||document).querySelector(s);}function qq(s,r){return [].slice.call((r||document).querySelectorAll(s));}function id(x){return document.getElementById(x);}
/* Pastille qui glisse derrière l'élément choisi */
function pastille(boite,el){var p=q('.pastille',boite);if(!p)return;if(!el){p.style.opacity=0;return;}p.style.opacity=1;p.style.width=el.offsetWidth+'px';p.style.height=el.offsetHeight+'px';p.style.transform='translate('+el.offsetLeft+'px,'+el.offsetTop+'px)';}
/* Menu et section courante */
var nav=id('nav'),bm=id('menu-bouton'),liens=qq('a[href^="#"]',nav),sections=liens.map(function(a){return q(a.getAttribute('href'));});
function fermer(){nav.classList.remove('ouvert');bm.setAttribute('aria-expanded','false');}
bm.addEventListener('click',function(){var o=nav.classList.toggle('ouvert');bm.setAttribute('aria-expanded',o);});
nav.addEventListener('click',function(e){if(e.target.closest('a'))fermer();});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('ouvert')){fermer();bm.focus();}});
/* Le trajet : la scène reste, les écrans passent */
var etapes=qq('.etape'),scene=id('scene'),vues=etapes.map(function(e){return q('.vue',e);}),large=matchMedia('(min-width:960px)'),ici=-1;
function place(){vues.forEach(function(v,i){(large.matches?scene:etapes[i]).appendChild(v);});ici=-1;defile();}
function montre(n){if(n===ici)return;ici=n;etapes.forEach(function(e,i){e.classList.toggle('ici',i===n);e.classList.toggle('fait',i<n);});vues.forEach(function(v,i){v.classList.toggle('la',i===n);v.classList.toggle('av',i<n);});}
var courant=-2;
function defile(){
  var h=innerHeight,c=-1,n=0;
  sections.forEach(function(s,i){if(s&&s.getBoundingClientRect().top<h*.45)c=i;});
  if(c!==courant){courant=c;liens.forEach(function(a,i){if(i===c)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');});pastille(nav,liens[c]);}
  etapes.forEach(function(e,i){if(e.getBoundingClientRect().top<h*.5)n=i;});montre(n);
}
var att=false;addEventListener('scroll',function(){if(!att){att=true;requestAnimationFrame(function(){att=false;defile();});}},{passive:true});
large.addEventListener('change',place);
/* Familles de fonctions et recherche */
var fam=id('familles'),bt=qq('button',fam),pans=qq('.famille'),champ=id('q'),ex=id('explorateur'),choisie=0;
function ouvre(i,anime){choisie=i;bt.forEach(function(b,j){b.setAttribute('aria-pressed',i===j);});pans.forEach(function(p,j){p.classList.toggle('la',i===j);p.classList.toggle('entre',!!anime&&i===j);});pastille(fam,bt[i]);
  if(anime&&fam.scrollWidth>fam.clientWidth)fam.scrollTo({left:bt[i].offsetLeft-60,behavior:anim?'smooth':'auto'});}
bt.forEach(function(b,i){b.addEventListener('click',function(){if(champ.value){champ.value='';cherche();}ouvre(i,true);var t=ex.getBoundingClientRect().top;if(t<0)scrollTo({top:scrollY+t-100,behavior:anim?'smooth':'auto'});});});
function nu(s){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’]/g,"'").toLowerCase();}
var lignes=qq('.fonctions li').map(function(l){return {l:l,f:l.closest('.famille'),t:nu(l.textContent+' '+q('h3',l.closest('.famille')).textContent),b:q('b',l),s:q('span',l)};});
lignes.forEach(function(x){x.bt=x.b.textContent;x.st=x.s.textContent;});
function marque(el,txt,m){el.textContent='';var i=m?nu(txt).indexOf(m):-1;if(i<0){el.textContent=txt;return;}var k=document.createElement('mark');k.textContent=txt.substr(i,m.length);el.append(txt.slice(0,i),k,txt.slice(i+m.length));}
function cherche(){var m=nu(champ.value.trim()),n=0;ex.classList.toggle('recherche',!!m);lignes.forEach(function(x){var ok=!m||x.t.indexOf(m)>=0;x.l.hidden=!ok;if(ok)n++;marque(x.b,x.bt,m);marque(x.s,x.st,m);});
  pans.forEach(function(p){p.classList.toggle('vide',!!m&&!q('li:not([hidden])',p));});id('rien').hidden=!m||n>0;id('q-etat').textContent=m?T.trouve(n):'';
  if(m){bt.forEach(function(b){b.setAttribute('aria-pressed','false');});pastille(fam,null);}else ouvre(choisie);}
champ.addEventListener('input',cherche);
/* Conseil peau : essai avec des produits inventés */
var K={lag:'#0e7490',fra:'#b0245c',vio:'#6d28d9',azu:'#1d4ed8',sol:'#8a5a00',cor:'#9a3b1e',men:'#11743f'},PD=T.produits||[];
function flacon(f,c){var b=K[c],N='#0f1f33';return '<svg viewBox="0 0 60 90" aria-hidden="true">'+({tube:'<path d="M13 8H47L43 70H17z" fill="'+b+'"/><path d="M34 8H47L43 70H34z" fill="'+N+'" opacity=".16"/><rect x="18" y="71" width="24" height="14" rx="3" fill="'+N+'"/><rect x="20" y="26" width="20" height="16" rx="2" fill="#fff"/>',flac:'<rect x="25" y="4" width="10" height="16" rx="5" fill="'+N+'"/><rect x="20" y="17" width="20" height="13" rx="3" fill="#24364d"/><rect x="11" y="30" width="38" height="55" rx="9" fill="'+b+'"/><rect x="17" y="46" width="22" height="22" rx="2" fill="#fff"/>',pot:'<rect x="6" y="34" width="48" height="17" rx="5" fill="'+N+'"/><rect x="8" y="51" width="44" height="32" rx="10" fill="'+b+'"/><rect x="16" y="58" width="20" height="14" rx="2" fill="#fff"/>'})[f]+'</svg>';}
var peau='m',besoin='t',zp={s:['joues'],n:['joues','front'],m:['front','nez'],g:['front','nez','joues','menton']},zb={h:'joues',i:'menton',e:'front',t:'joues',r:'joues'};
function groupe(b,o,v,f){Object.keys(o).forEach(function(k){var x=document.createElement('button');x.type='button';x.textContent=o[k];x.setAttribute('aria-pressed',k===v);x.addEventListener('click',function(){qq('button',b).forEach(function(y){y.setAttribute('aria-pressed',y===x);});f(k);});b.appendChild(x);});}
function routine(zones){qq('#fa .zo').forEach(function(z){z.classList.toggle('o',zones.indexOf(z.dataset.z)>=0);z.setAttribute('fill',besoin==='r'?'#e0457f':'#2bb3bf');});
  id('routine').innerHTML=['net','tra','hyd','pro'].map(function(e){var p=PD.filter(function(p){return p[3]===e&&p[4].indexOf(peau)>=0;}).sort(function(a,b){return (b[5].indexOf(besoin)>=0)-(a[5].indexOf(besoin)>=0);})[0];return '<div class="pdt '+p[2]+'">'+flacon(p[1],p[2])+'<small>'+T.gestes[e]+'</small><b>'+p[0]+'</b></div>';}).join('');}
if(PD.length){groupe(id('ch-peau'),T.peaux,peau,function(k){peau=k;routine(zp[k]);});groupe(id('ch-besoin'),T.besoins,besoin,function(k){besoin=k;routine([zb[k]].concat(k==='t'?['front']:[]));});routine(zp[peau]);}
/* Apparition */
var rv=qq('.intro,.client,.demarche li,.securite li,.peau-carte,.formulaire');
if(anim&&'IntersectionObserver' in window){rv.forEach(function(e){if(e.getBoundingClientRect().top>innerHeight)e.classList.add('rv');});var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('vu');io.unobserve(e.target);}});},{threshold:.08});rv.forEach(function(e){io.observe(e);});}
/* Se connecter : ouvre l'espace de la société ; rien n'est vérifié ni enregistré ici */
var fc=id('form-connexion'),ce=id('f-espace'),ca=id('cadre-espace'),ee=id('e-espace');
ce.addEventListener('input',function(){ee.textContent='';ce.removeAttribute('aria-invalid');});
fc.addEventListener('submit',function(ev){ev.preventDefault();var v=ce.value.trim().toLowerCase().replace(/^https?:\/\//,'').replace(/\/.*$/,'').replace(/\.zinova\.tn$/,'');if(!/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(v)){ee.textContent=T.espace;ce.setAttribute('aria-invalid','true');ce.focus();return;}location.href='https://'+v+'.zinova.tn/';});
id('connexion').addEventListener('toggle',function(e){if(e.newState==='open'){fermer();setTimeout(function(){ce.focus();},0);}});
/* Contact : la page n'envoie rien ; elle prépare un e-mail ou un message que le visiteur envoie lui-même */
var et=id('copie-etat');
id('copier').addEventListener('click',function(){var a=id('adresse');function sel(){var s=getSelection(),r=document.createRange();r.selectNodeContents(a);s.removeAllRanges();s.addRange(r);et.textContent=T.selectionnee;}try{navigator.clipboard.writeText(a.textContent).then(function(){et.textContent=T.copiee;},sel);}catch(e){sel();}});
var f=id('formulaire'),msg=id('f-message');
msg.addEventListener('input',function(){id('c-message').textContent=msg.value.length+' / 1500';});
function err(k,t){var c=id('f-'+k);id('e-'+k).textContent=t||'';c.setAttribute('aria-invalid',t?'true':'false');return !t;}
function tel(v){var d=v.replace(/[\s.\-]/g,'').replace(/^(\+216|00216)/,'');return d===''||/^[234579]\d{7}$/.test(d);}
['nom','societe','fonction','effectif','email','tel','accord'].forEach(function(k){id('f-'+k).addEventListener('input',function(){err(k,'');id('resultat').hidden=true;});});
msg.addEventListener('input',function(){id('resultat').hidden=true;});
f.addEventListener('submit',function(ev){ev.preventDefault();function v(k){return id('f-'+k).value.trim();}
  var ok=[['nom',v('nom')],['societe',v('societe')],['fonction',v('fonction')],['effectif',v('effectif')],['email',/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v('email'))],['tel',tel(v('tel'))],['accord',id('f-accord').checked]].map(function(x){return err(x[0],x[1]?'':T.e[x[0]]);}).every(Boolean),res=id('resultat');
  if(!ok){res.hidden=true;q('[aria-invalid="true"]',f).focus();return;}
  var texte=qq('.champ',f).map(function(c){var i=q('input,select,textarea',c);return i.value.trim()?q('label',c).textContent.replace(/ \(.*\)/,'')+' : '+i.value.trim():'';}).filter(Boolean).join('\n');
  q('p',res).textContent=T.pret(v('nom').split(/\s+/)[0]);
  id('env-mail').href='mailto:contact@zinova.tn?subject='+encodeURIComponent(T.sujet+' : '+v('societe'))+'&body='+encodeURIComponent(texte);
  id('env-wa').href='https://wa.me/21695340711?text='+encodeURIComponent(T.sujet+'\n'+texte);
  res.hidden=false;res.focus();});
ouvre(0);place();
addEventListener('resize',function(){pastille(nav,liens[courant]);if(!champ.value)pastille(fam,bt[choisie]);});
if(document.fonts)document.fonts.ready.then(function(){pastille(nav,liens[courant]);pastille(fam,bt[choisie]);});
})();
