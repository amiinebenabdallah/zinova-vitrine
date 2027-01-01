(function(){
'use strict';
var T=window.ZT||{},R=document.documentElement,anim=R.classList.contains('anim');
function id(x){return document.getElementById(x);}function qq(s,r){return [].slice.call((r||document).querySelectorAll(s));}
function b01(v){return v<0?0:v>1?1:v;}function doux(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;}
/* Héros : la position suit le défilement avec un léger retard, pour rester souple */
var H=document.querySelector('.heros'),puces=qq('.puce'),p=0,vise=0,enVue=true;
function vis(){var r=H.getBoundingClientRect();vise=b01(-r.top/Math.max(1,r.height-innerHeight));enVue=r.bottom>0;}
function pose(){H.style.setProperty('--a',doux(b01(p/.42)).toFixed(4));H.style.setProperty('--b',doux(b01((p-.34)/.34)).toFixed(4));puces.forEach(function(e,i){e.classList.toggle('la',p>.68+i*.07);});}
/* Routes : des points voyagent sur des lignes en Z, comme une tournée ; la souris éclaire celles qui passent près d'elle */
var C=id('routes'),x=C.getContext('2d'),W,Ht,dpr,Z=[],sx=-999,sy=-999;
function taille(){dpr=Math.min(2,devicePixelRatio||1);W=C.clientWidth;Ht=C.clientHeight;C.width=W*dpr;C.height=Ht*dpr;Z=[];var pas=W<700?210:270,l=pas*1.25,h=pas*.62;
  for(var j=-1;j*h*1.35<Ht+h;j++)for(var i=-1;i*l*1.25<W+l;i++){var X=i*l*1.25+(j%2?l*.6:0),Y=j*h*1.35;Z.push({p:[[X,Y],[X+l,Y],[X+l*.16,Y+h],[X+l*1.16,Y+h]],t:Math.random(),v:.035+Math.random()*.05});}}
function point(z,t){var P=z.p,L=[0,1,2].map(function(i){return Math.hypot(P[i+1][0]-P[i][0],P[i+1][1]-P[i][1]);}),d=t*(L[0]+L[1]+L[2]),i=0;while(i<2&&d>L[i]){d-=L[i];i++;}var k=Math.min(1,d/L[i]);return [P[i][0]+(P[i+1][0]-P[i][0])*k,P[i][1]+(P[i+1][1]-P[i][1])*k];}
function dessine(dt){x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,W,Ht);x.lineCap=x.lineJoin='round';
  Z.forEach(function(z){z.t=(z.t+z.v*dt)%1;var q=point(z,z.t),m=Math.max(0,1-Math.hypot(q[0]-sx,q[1]-sy)/260);
    x.strokeStyle='rgba(43,179,191,'+(.1+m*.35)+')';x.lineWidth=2;x.beginPath();z.p.forEach(function(a,i){i?x.lineTo(a[0],a[1]):x.moveTo(a[0],a[1]);});x.stroke();
    z.p.forEach(function(a){x.beginPath();x.arc(a[0],a[1],4,0,7);x.fillStyle='#0f1f33';x.fill();x.stroke();});
    for(var k=10;k>=0;k--){var t=z.t-k*.011;if(t<0)continue;var a=point(z,t);x.beginPath();x.arc(a[0],a[1],3.4-k*.25,0,7);x.fillStyle='rgba(43,179,191,'+(.75-k*.07)+')';x.fill();}});}
taille();var av=0;
if(anim){H.addEventListener('pointermove',function(e){var r=C.getBoundingClientRect();sx=e.clientX-r.left;sy=e.clientY-r.top;});
  addEventListener('scroll',vis,{passive:true});vis();p=vise;
  (function tic(t){var dt=Math.min(.05,(t-av)/1000||0);av=t;if(enVue){p+=(vise-p)*(1-Math.exp(-dt*9));if(Math.abs(vise-p)<.0004)p=vise;pose();dessine(dt);}requestAnimationFrame(tic);})(0);
}else dessine(0);
addEventListener('resize',function(){taille();if(!anim)dessine(0);else vis();pil();});
/* Modules : chaque scène ne joue que lorsqu'elle est visible */
var mods=qq('.mod');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)e.target.classList.add('vu');e.target.classList.toggle('joue',e.isIntersecting);});},{threshold:.15});mods.forEach(function(m){io.observe(m);});}else mods.forEach(function(m){m.classList.add('vu','joue');});
if(anim&&matchMedia('(hover:hover)').matches)mods.forEach(function(m){m.addEventListener('pointermove',function(e){var r=m.getBoundingClientRect();m.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*7+'deg');m.style.setProperty('--rx',(.5-(e.clientY-r.top)/r.height)*7+'deg');});m.addEventListener('pointerleave',function(){m.style.setProperty('--rx','0deg');m.style.setProperty('--ry','0deg');});});
/* Fenêtre d'un module : la carte devient la fenêtre ; adresse #module-…, retour du navigateur, flèches */
var fens=qq('.fen'),ouverte=null;
/* Les cinq fonctions d'un module passent seules, toutes les 6,5 secondes, jusqu'au premier choix du visiteur */
var minut=null;
function choisit(d,i){qq('.fct',d).forEach(function(f,j){f.classList.toggle('la',j===i);f.querySelector('button').setAttribute('aria-expanded',j===i);});qq('.vue2',d).forEach(function(v,j){v.classList.toggle('la',j===i);v.classList.toggle('av2',j<i);});}
function suite(d){clearTimeout(minut);if(!d.classList.contains('auto'))return;minut=setTimeout(function(){if(ouverte!==d)return;var F=qq('.fct',d),i=F.findIndex(function(f){return f.classList.contains('la');});choisit(d,(i+1)%F.length);suite(d);},6500);}
function arrete(d){clearTimeout(minut);d.classList.remove('auto');}
fens.forEach(function(d){qq('.fct button',d).forEach(function(b,i){b.addEventListener('click',function(){arrete(d);choisit(d,i);});});});
function cle(d){return d.id.slice(7);}function carte(k){return q1('.m-'+k);}function q1(s){return document.querySelector(s);}
function passe(de,vers,fait){if(!anim||!document.startViewTransition){if(vers)vers.classList.add('seul');fait();return;}
  if(de)de.style.viewTransitionName='carte';var t=document.startViewTransition(function(){if(de)de.style.viewTransitionName='';fait();vers.style.viewTransitionName='carte';});
  t.ready.catch(function(){});
  t.finished.then(function(){vers.style.viewTransitionName='';},function(){vers.style.viewTransitionName='';});}
function montre(d){choisit(d,0);d.classList.toggle('auto',anim);d.showModal();d.scrollTop=0;document.documentElement.style.overflow='hidden';ouverte=d;d.querySelector('h2').focus({preventScroll:true});suite(d);}
function ouvre(k,sansHist){var d=id('module-'+k);if(!d||d===ouverte)return;var av=ouverte;passe(av||carte(k),d,function(){if(av)av.close();montre(d);});
  if(!sansHist)try{history[av?'replaceState':'pushState']({m:k},'','#module-'+k);}catch(e){}}
function ferme(sansHist,apres){var d=ouverte;if(!d)return;var c=carte(cle(d)),r=c.getBoundingClientRect();ouverte=null;clearTimeout(minut);if(!apres&&(r.bottom<80||r.top>innerHeight-80))c.scrollIntoView({block:'center',behavior:'instant'});
  passe(d,c,function(){d.close();document.documentElement.style.overflow='';});
  if(apres)apres();else c.querySelector('button').focus({preventScroll:true});
  if(!sansHist)try{if(!apres&&history.state&&history.state.m)history.back();else history.replaceState(null,'',apres?'#contact':location.pathname);}catch(e){}}
qq('[data-m]').forEach(function(b){b.addEventListener('click',function(){ouvre(b.dataset.m);});});
fens.forEach(function(d,i){d.addEventListener('cancel',function(e){e.preventDefault();ferme();});
  d.addEventListener('click',function(e){var b=e.target.closest('button');if(e.target===d){var r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)ferme();}else if(b&&b.classList.contains('fermer'))ferme();else if(b&&b.dataset.v)ouvre(cle(fens[(i+ +b.dataset.v+fens.length)%fens.length]));else if(e.target.closest('[data-demo]')){e.preventDefault();ferme(false,function(){id('contact').scrollIntoView({behavior:'instant'});});}});
  d.addEventListener('keydown',function(e){if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();ouvre(cle(fens[(i+(e.key==='ArrowRight'?1:-1)+fens.length)%fens.length]));}});});
function adresse(){var m=/^#module-([a-z]+)$/.exec(location.hash);if(m)ouvre(m[1],true);else if(ouverte)ferme(true);}
addEventListener('popstate',adresse);addEventListener('hashchange',adresse);adresse();
var seg=id('seg'),bs=qq('button',seg),pi=seg.querySelector('i');
function pil(){var b=seg.querySelector('[aria-pressed=true]');pi.style.width=b.offsetWidth+'px';pi.style.transform='translateX('+b.offsetLeft+'px)';}
bs.forEach(function(b){b.addEventListener('click',function(){bs.forEach(function(y){y.setAttribute('aria-pressed',y===b);});pil();seg.scrollTo({left:b.offsetLeft-50,behavior:anim?'smooth':'auto'});mods.forEach(function(m){var h=!!b.dataset.c&&m.dataset.c.split(' ').indexOf(b.dataset.c)<0;m.classList.toggle('hors',h);m.inert=h;});});});
pil();if(document.fonts)document.fonts.ready.then(pil);
/* Se connecter : ouvre l'espace de la société ; rien n'est vérifié ni enregistré ici */
var ce=id('f-espace'),ee=id('e-espace');ce.addEventListener('input',function(){ee.textContent='';});
id('form-connexion').addEventListener('submit',function(ev){ev.preventDefault();var v=ce.value.trim().toLowerCase().replace(/^https?:\/\//,'').replace(/\/.*$/,'').replace(/\.zinova\.tn$/,'');if(!/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(v)){ee.textContent=T.espace;ce.focus();return;}location.href='https://'+v+'.zinova.tn/';});
/* Contact : prépare un message que le visiteur envoie lui-même */
var ch=['nom','societe','besoin'];ch.forEach(function(k){id('f-'+k).addEventListener('input',function(){id('e-'+k).textContent='';this.removeAttribute('aria-invalid');});});
id('formulaire').addEventListener('submit',function(ev){ev.preventDefault();var faux=ch.filter(function(k){var v=!id('f-'+k).value.trim();id('e-'+k).textContent=v?T[k]:'';if(v)id('f-'+k).setAttribute('aria-invalid','true');return v;});if(faux.length){id('f-'+faux[0]).focus();return;}
  var t=ch.map(function(k,i){return T.l[i]+' : '+id('f-'+k).value.trim();}).join('\n'),a=document.createElement('a');
  if(ev.submitter&&ev.submitter.value==='mail')a.href='mailto:contact@zinova.tn?subject='+encodeURIComponent(T.sujet)+'&body='+encodeURIComponent(t);else{a.href='https://wa.me/21695340711?text='+encodeURIComponent(T.sujet+'\n'+t);a.target='_blank';a.rel='noopener';}
  document.body.appendChild(a);a.click();a.remove();id('etat').textContent=T.ouvert;});
})();
