(function(){
  'use strict';
  var T=window.ZT||{};
  var racine=document.documentElement;
  var anim=racine.classList.contains('anim');
  function borne(v,a,b){return v<a?a:v>b?b:v;}
  function hhmm(m){m=Math.round(m);var h=Math.floor(m/60),n=m%60;return (h<10?'0':'')+h+':'+(n<10?'0':'')+n;}
  function interpole(x,pts){for(var i=1;i<pts.length;i++){if(x<=pts[i][0]){var a=pts[i-1],b=pts[i];return a[1]+(b[1]-a[1])*((x-a[0])/((b[0]-a[0])||1));}}return pts[pts.length-1][1];}

  /* En-tête : avancée de la page et section courante */
  var entete=document.getElementById('entete');
  var liens=[].slice.call(document.querySelectorAll('.nav a'));
  var cibles=liens.map(function(a){return document.querySelector(a.getAttribute('href'));});
  function majEntete(){
    var h=document.documentElement.scrollHeight-innerHeight;
    entete.style.setProperty('--avance',h>0?(scrollY/h).toFixed(4):0);
    var courant=-1;
    cibles.forEach(function(s,i){if(s&&s.getBoundingClientRect().top<innerHeight*.4)courant=i;});
    liens.forEach(function(a,i){if(i===courant)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');});
  }
  var attente=false;
  function auDefilement(){if(attente)return;attente=true;requestAnimationFrame(function(){attente=false;majEntete();});}
  addEventListener('scroll',auDefilement,{passive:true});
  addEventListener('resize',auDefilement);
  majEntete();

  /* Menu des petits écrans */
  var bouton=document.getElementById('menu-bouton'), nav=document.getElementById('nav');
  function fermer(){nav.classList.remove('ouvert');bouton.setAttribute('aria-expanded','false');}
  bouton.addEventListener('click',function(){var o=!nav.classList.contains('ouvert');nav.classList.toggle('ouvert',o);bouton.setAttribute('aria-expanded',o?'true':'false');});
  nav.addEventListener('click',function(e){if(e.target.tagName==='A')fermer();});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('ouvert')){fermer();bouton.focus();}});

  /* Apparition au défilement */
  var revele=[].slice.call(document.querySelectorAll('.rv,#scene'));
  function vu(el){el.classList.add('vu');}
  var scene=document.getElementById('scene');
  var horloge=document.getElementById('horloge-heros');
  /* La frise : l'horloge suit la ligne de tournée */
  function lanceHorloge(){
    if(!anim||!horloge)return;
    var t0=performance.now(), etapes=[[0,525],[.4,532],[1.38,630],[2.21,760],[3.13,910],[4.4,1080]];
    (function tic(t){var s=(t-t0)/1000;horloge.textContent=hhmm(interpole(s,etapes));if(s<4.5)requestAnimationFrame(tic);else heureReelle();})(t0);
  }
  /* Après la frise : l'heure et la date réelles de Tunis */
  var dateHeros=document.getElementById('date-heros'),minuteur=null;
  function heureReelle(){
    if(!horloge)return;
    var en=document.documentElement.lang==='en',now=new Date();
    try{
      horloge.textContent=new Intl.DateTimeFormat('fr-FR',{timeZone:'Africa/Tunis',hour:'2-digit',minute:'2-digit',hour12:false}).format(now);
      if(dateHeros){
        var p={};new Intl.DateTimeFormat(en?'en-GB':'fr-FR',{timeZone:'Africa/Tunis',weekday:'long',day:'2-digit',month:'2-digit'}).formatToParts(now).forEach(function(x){p[x.type]=x.value;});
        var j=p.weekday.charAt(0).toUpperCase()+p.weekday.slice(1);
        dateHeros.textContent=j+' '+p.day+'/'+p.month+(en?', Greater Tunis':', Grand Tunis');
      }
    }catch(e){return;}
    if(!minuteur)minuteur=setInterval(heureReelle,20000);
  }
  if(anim&&'IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){vu(e.target);if(e.target===scene)lanceHorloge();io.unobserve(e.target);}});},{threshold:.18,rootMargin:'0px 0px -6% 0px'});
    revele.forEach(function(el){io.observe(el);});
  } else {revele.forEach(vu);heureReelle();}

  /* Aujourd'hui / Avec Zinova */
  var bascule=document.getElementById('bascule'), registre=document.getElementById('registre');
  registre.setAttribute('data-vue','avant');
  bascule.hidden=false;
  bascule.addEventListener('change',function(e){var v=e.target.value;bascule.setAttribute('data-vue',v);registre.setAttribute('data-vue',v);});

  /* Par métier : onglets */
  var liste=document.querySelector('.onglets'), onglets=[].slice.call(liste.querySelectorAll('[role="tab"]'));
  liste.hidden=false;
  function choisir(o,focus,anime){
    onglets.forEach(function(x){var oui=x===o,p=document.getElementById(x.getAttribute('aria-controls'));x.setAttribute('aria-selected',oui?'true':'false');x.tabIndex=oui?0:-1;p.hidden=!oui;if(oui&&anime&&anim){p.classList.remove('entre');void p.offsetWidth;p.classList.add('entre');}});
    if(focus)o.focus();
  }
  onglets.forEach(function(o,i){
    var p=document.getElementById(o.getAttribute('aria-controls'));p.setAttribute('role','tabpanel');p.setAttribute('aria-labelledby',o.id);p.tabIndex=0;
    o.addEventListener('click',function(){choisir(o,false,true);});
    o.addEventListener('keydown',function(e){var n=null;if(e.key==='ArrowRight')n=onglets[(i+1)%onglets.length];else if(e.key==='ArrowLeft')n=onglets[(i-1+onglets.length)%onglets.length];else if(e.key==='Home')n=onglets[0];else if(e.key==='End')n=onglets[onglets.length-1];if(n){e.preventDefault();choisir(n,true,true);}});
  });
  choisir(onglets[0],false,false);

  /* Contact */
  var copier=document.getElementById('copier'), etat=document.getElementById('copie-etat');
  copier.addEventListener('click',function(){
    var texte=document.getElementById('adresse').textContent;
    function selectionner(){var s=window.getSelection(),r=document.createRange();r.selectNodeContents(document.getElementById('adresse'));s.removeAllRanges();s.addRange(r);etat.textContent=T.selectionnee;}
    try{navigator.clipboard.writeText(texte).then(function(){etat.textContent=T.copiee;},selectionner);}catch(e){selectionner();}
  });
  var f=document.getElementById('formulaire');
  var msg=document.getElementById('f-message'), cpt=document.getElementById('c-message');
  msg.addEventListener('input',function(){cpt.textContent=msg.value.length+' / 1500';});
  function erreur(id,texte){var c=document.getElementById('f-'+id),e=document.getElementById('e-'+id);e.textContent=texte||'';if(c)c.setAttribute('aria-invalid',texte?'true':'false');return !texte;}
  function telephone(v){var d=v.replace(/[\s.\-]/g,'').replace(/^(\+216|00216)/,'');return d===''||/^[234579]\d{7}$/.test(d);}
  ['nom','societe','fonction','effectif','email','tel','accord'].forEach(function(id){var c=document.getElementById('f-'+id);c.addEventListener(c.type==='checkbox'||c.tagName==='SELECT'?'change':'input',function(){erreur(id,'');});});
  f.addEventListener('submit',function(ev){
    ev.preventDefault();
    var v=function(id){return document.getElementById('f-'+id).value.trim();};
    var ok=true;
    ok=erreur('nom',v('nom')?'':T.e.nom)&&ok;
    ok=erreur('societe',v('societe')?'':T.e.societe)&&ok;
    ok=erreur('fonction',v('fonction')?'':T.e.fonction)&&ok;
    ok=erreur('effectif',v('effectif')?'':T.e.effectif)&&ok;
    ok=erreur('email',/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v('email'))?'':T.e.email)&&ok;
    ok=erreur('tel',telephone(v('tel'))?'':T.e.tel)&&ok;
    ok=erreur('accord',document.getElementById('f-accord').checked?'':T.e.accord)&&ok;
    var res=document.getElementById('resultat');
    if(!ok){res.hidden=true;var premier=f.querySelector('[aria-invalid="true"]');if(premier)premier.focus();return;}
    var prenom=v('nom').split(/\s+/)[0];
    res.textContent=T.merci(prenom);
    res.hidden=false;
  });
})();
