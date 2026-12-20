// Configuration MathJax, posée avant le chargement du script externe.
window.MathJax={tex:{inlineMath:[['$','$']]},svg:{fontCache:'global'},startup:{pageReady:()=>MathJax.startup.defaultPageReady()}};

const r=String.raw;
// type : c = cours, e = exercice. Ajouter une question = ajouter une ligne.
const Q=[
{t:'c',n:1,titre:'Degré d’une somme et d’un produit',q:r`Donner le degré de $\alpha P+\beta Q$ et de $P\times Q$. Justifier pour le produit.`,i:r`Regarde les coefficients dominants.`,s:r`<p>$\deg(\alpha P+\beta Q)\le\max(\deg P,\deg Q)$.</p><p>$\deg(PQ)=\deg P+\deg Q$.</p><p><b>Preuve.</b> Si $P,Q$ sont non nuls, de coefficients dominants $a$ et $b$, le terme de plus haut degré de $PQ$ est $ab\,X^{\deg P+\deg Q}$, avec $ab\neq0$.</p><p>Si l’un est nul, on utilise la convention $\deg 0=-\infty$.</p>`},
{t:'c',n:2,titre:'Division euclidienne : unicité',q:r`Énoncer le théorème de division euclidienne et démontrer l’unicité.`,i:r`Soustrais deux écritures.`,s:r`<p>Si $B\neq0$, il existe un unique $(Q,R)$ avec $A=BQ+R$ et $\deg R\lt\deg B$.</p><p><b>Unicité.</b> Avec deux couples :</p>$$B(Q-Q_1)=R_1-R.$$<p>Si $Q\neq Q_1$, le degré à gauche est au moins $\deg B$, alors qu’à droite il est strictement plus petit : absurde.</p><p>Donc $Q=Q_1$ puis $R=R_1$.</p>`},
{t:'c',n:3,titre:'Division euclidienne : existence',q:r`Démontrer l’existence dans la division euclidienne de $A$ par $B\neq0$.`,i:r`Récurrence sur $\deg A$ : élimine le terme dominant.`,s:r`<p><b>Cas simple.</b> Si $\deg A\lt\deg B$, on prend $Q=0$ et $R=A$.</p><p><b>Hérédité</b> (récurrence forte). Soit $\deg A=n\ge m=\deg B$, de dominants $a$ et $b$. On pose</p>$$\Omega=A-\frac ab X^{n-m}B.$$<p>Alors $\deg\Omega\lt n$, donc $\Omega=BQ_1+R$. Ainsi</p>$$A=B\left(\frac ab X^{n-m}+Q_1\right)+R.$$`},
{t:'c',n:1,titre:'Racine et évaluation',q:r`Montrer que $(X-a)\mid P$ si et seulement si $\tilde P(a)=0$.`,i:r`Divise $P$ par $X-a$.`,s:r`<p><b>Sens direct.</b> Si $P=(X-a)Q$, alors $\tilde P(a)=0$.</p><p><b>Réciproque.</b> $P=(X-a)Q+R$ avec $R$ constant. En évaluant en $a$ : $R=\tilde P(a)=0$.</p>`},
{t:'c',n:2,titre:'Nombre de racines',q:r`Montrer que $P\neq0$ a au plus $\deg P$ racines distinctes. En déduire que $P\mapsto\tilde P$ est injective sur $\mathbb R$ ou $\mathbb C$.`,i:r`Récurrence sur le degré.`,s:r`<p><b>Degré 0.</b> Une constante non nulle n’a pas de racine.</p><p><b>Hérédité.</b> Si $\deg P=n+1$ a une racine $a$, alors $P=(X-a)Q$ avec $\deg Q=n$. Toute autre racine de $P$ est racine de $Q$, qui en a au plus $n$.</p><p><b>Injectivité.</b> Par linéarité, si $\tilde P=0$, alors $P$ a une infinité de racines, donc $P=0$.</p>`},
{t:'c',n:2,titre:'Formule de Taylor',q:r`Énoncer la formule de Taylor en $a$ pour $P\in\mathbb K_n[X]$ et donner le principe de la preuve.`,i:r`Par linéarité, il suffit de tester une base.`,s:r`$$P=\sum_{k=0}^n\frac{P^{(k)}(a)}{k!}(X-a)^k$$<p><b>Preuve.</b> Les deux membres sont linéaires en $P$. On vérifie sur la base $(X-a)^j$, $0\le j\le n$.</p><p>La dérivée $k$-ième de $(X-a)^j$ vaut $0$ en $a$ si $k\neq j$, et $j!$ si $k=j$.</p>`},
{t:'c',n:3,titre:'Multiplicité et dérivées',q:r`Montrer que $a$ est de multiplicité $n$ si et seulement si $P^{(k)}(a)=0$ pour $k\lt n$ et $P^{(n)}(a)\neq0$.`,i:r`Coupe la formule de Taylor à l’ordre $n$.`,s:r`<p>Par Taylor, $P=R+(X-a)^nQ$ avec</p>$$R=\sum_{k\lt n}\frac{P^{(k)}(a)}{k!}(X-a)^k.$$<p>Comme $\deg R\lt n$, $R$ est le reste de la division par $(X-a)^n$.</p><p>Donc $(X-a)^n\mid P$ si et seulement si $P^{(k)}(a)=0$ pour tout $k\lt n$.</p><p>La multiplicité vaut exactement $n$ quand, de plus, $(X-a)^{n+1}$ ne divise pas $P$, c’est-à-dire $P^{(n)}(a)\neq0$.</p>`},
{t:'c',n:2,titre:'Factorisation dans ℝ[X]',q:r`Soit $P\in\mathbb R[X]$. Que dire d’une racine complexe $\alpha$ ? En déduire les irréductibles de $\mathbb R[X]$.`,i:r`Conjugue $P(\alpha)=0$.`,s:r`<p>Les coefficients sont réels, donc $P(\bar\alpha)=\overline{P(\alpha)}=0$, avec la même multiplicité.</p><p>Si $\alpha\notin\mathbb R$, on regroupe :</p>$$(X-\alpha)(X-\bar\alpha)=X^2-2\,\mathrm{Re}(\alpha)X+|\alpha|^2.$$<p>Les irréductibles sont les polynômes de degré 1 et ceux de degré 2 avec $\Delta\lt0$.</p>`},
{t:'c',n:1,titre:'Somme et produit des racines',q:r`Pour $P=\sum_{k=0}^n p_kX^k$ de degré $n\ge1$, donner la somme et le produit des racines dans $\mathbb C$.`,i:r`Développe la forme factorisée.`,s:r`<p>On écrit $P=p_n\prod_{k=1}^n(X-r_k)$ et on identifie :</p>$$\sum r_k=-\frac{p_{n-1}}{p_n}$$$$\prod r_k=(-1)^n\frac{p_0}{p_n}$$`},
{t:'e',n:2,titre:'Deux restes',q:r`Pour $n\ge2$, soit $P=(X-3)^{2n}+(X-2)^n-2$. Trouver son reste par $X^2-5X+6$, puis par $(X-2)^2$.`,i:r`Évalue aux racines. Pour la racine double, dérive.`,s:r`<p><b>Premier reste</b> $aX+b$. $P(2)=P(3)=-1$, donc $R=-1$.</p><p><b>Second reste</b> $aX+b$. On a $P(2)=-1$ et $P’(2)=-2n$.</p><p>Donc $a=-2n$ et $2a+b=-1$ :</p>$$R=-2nX+4n-1.$$<p>Attention : pour $n=1$, le reste vaut $-X+1$.</p>`},
{t:'e',n:1,titre:'Restes en cascade',q:r`Le reste de $P$ par $X^2-1$ est $X+1$. Quels sont ses restes par $X-1$ et par $X+1$ ?`,i:r`Le reste par $X-a$ vaut $P(a)$.`,s:r`<p>$P=(X^2-1)Q+X+1$.</p><p>Reste par $X-1$ : $P(1)=2$.</p><p>Reste par $X+1$ : $P(-1)=0$.</p>`},
{t:'e',n:1,titre:'Trouver a et b',q:r`Trouver $a,b$ réels tels que $(X-1)^2$ divise $aX^{n+1}+bX^n+1$.`,i:r`$1$ doit annuler $P$ et $P’$.`,s:r`<p>$P(1)=0$ donne $a+b+1=0$.</p><p>$P’(1)=0$ donne $(n+1)a+nb=0$.</p><p>D’où $a=n$ et $b=-n-1$.</p>`},
{t:'e',n:2,titre:'Divisibilité avec j',q:r`Montrer que $X^2+X+1$ divise $X^{2005}+1-(X+1)^{2005}$.`,i:r`Évalue en $j$, avec $j+1=-j^2$.`,s:r`<p>$j^{2005}=j$ car $2005\equiv1\ [3]$.</p><p>$(j+1)^{2005}=(-j^2)^{2005}=-j^2$.</p><p>La valeur en $j$ est donc $j+1+j^2=0$.</p><p>Le polynôme est réel, donc $\bar j$ est aussi racine : $(X-j)(X-\bar j)=X^2+X+1$ le divise.</p>`},
{t:'e',n:2,titre:'Racines doubles',q:r`$P_n=\sum_{k=0}^n\frac{X^k}{k!}$ a-t-il des racines doubles dans $\mathbb C$ ?`,i:r`Compare $P_n$ et $P_n’$.`,s:r`<p>Pour $n\ge1$, $P_n’=P_{n-1}$.</p><p>Si $\alpha$ est racine double, $P_n(\alpha)=P_{n-1}(\alpha)=0$. Par différence, $\alpha^n/n!=0$, donc $\alpha=0$.</p><p>Or $P_n(0)=1$. Il n’y a donc aucune racine double ($n=0$ est évident).</p>`},
{t:'e',n:2,titre:'Factoriser X⁸+X⁴+1',q:r`Factoriser $X^8+X^4+1$ en irréductibles de $\mathbb R[X]$.`,i:r`$X^8+X^4+1=(X^4+1)^2-X^4$.`,s:r`$$(X^4+X^2+1)(X^4-X^2+1)$$<p>Puis, avec la même astuce :</p>$$X^4+X^2+1=(X^2+X+1)(X^2-X+1)$$$$X^4-X^2+1=(X^2+\sqrt3X+1)(X^2-\sqrt3X+1)$$<p>Les quatre facteurs ont $\Delta\lt0$.</p>`},
{t:'e',n:3,titre:'Un produit de sinus',q:r`Calculer $\prod_{k=1}^{n-1}\sin\frac{k\pi}{n}$ pour $n\ge2$.`,i:r`Factorise $1+X+\dots+X^{n-1}$ et évalue en 1.`,s:r`<p>Avec $\omega=e^{2i\pi/n}$ :</p>$$\prod_{k=1}^{n-1}(X-\omega^k)=\sum_{j=0}^{n-1}X^j.$$<p>En $X=1$, on obtient $\prod(1-\omega^k)=n$.</p><p>Or $|1-\omega^k|=2\sin\frac{k\pi}{n}$, donc</p>$$\prod_{k=1}^{n-1}\sin\frac{k\pi}{n}=\frac{n}{2^{n-1}}.$$`},
{t:'e',n:2,titre:'Système symétrique',q:r`Résoudre dans $\mathbb C^3$ : $$\begin{cases}xy+yz+zx=-7\\x^2+y^2+z^2=14\\x^3+y^3+z^3=18\end{cases}$$`,i:r`Calcule $x+y+z$ puis $xyz$.`,s:r`<p>$(x+y+z)^2=14-14=0$, donc $S_1=0$.</p><p>Chaque inconnue vérifie $t^3=7t+S_3$. En sommant : $18=3S_3$, donc $S_3=6$.</p><p>On résout $t^3-7t-6=0$ :</p>$$(t+1)(t+2)(t-3)=0.$$<p>Les solutions sont les permutations de $(-1,-2,3)$.</p>`}
];

// Numérotation stable : par type, dans l'ordre du tableau.
{
 let nc=0,ne=0;
 Q.forEach(x=>{
  if(x.t==='c')x.num=++nc; else x.num=++ne;
  x.id=x.t+x.num;
 });
}

const F={tout:'Tout',c:'Questions de cours',e:'Exercices',revoir:'À revoir'};
const CLE={etats:'colles-pcsi-etats',filtre:'colles-pcsi-filtre',theme:'colles-pcsi-theme'};
let f='tout';
let etats={};
let tirageActif=false;
let dernier=null;
let courant=null;

const $=id=>document.getElementById(id);
const math=el=>{if(window.MathJax&&MathJax.typesetPromise)MathJax.typesetPromise([el]).catch(()=>{})};
const libelle=x=>x.t==='c'?'Question de cours':'Exercice';

function lire(cle){try{return localStorage.getItem(cle)}catch(e){return null}}
function ecrire(cle,val){try{localStorage.setItem(cle,val)}catch(e){}}

// État de révision enregistré.
try{
 const brut=JSON.parse(lire(CLE.etats)||'{}');
 if(brut&&typeof brut==='object'){
  Object.keys(brut).forEach(k=>{
   if((brut[k]==='su'||brut[k]==='revoir')&&Q.some(x=>x.id===k))etats[k]=brut[k];
  });
 }
}catch(e){etats={};}

// Thème : préférence enregistrée, sinon réglage du système.
const mq=window.matchMedia?window.matchMedia('(prefers-color-scheme: dark)'):null;
function themeEffectif(){
 const t=document.documentElement.getAttribute('data-theme');
 if(t==='sombre'||t==='clair')return t;
 return mq&&mq.matches?'sombre':'clair';
}
function majBoutonTheme(){
 const b=$('theme');if(!b)return;
 b.setAttribute('aria-pressed',String(themeEffectif()==='sombre'));
 b.textContent='Thème sombre';
}
function basculerTheme(){
 const nouveau=themeEffectif()==='sombre'?'clair':'sombre';
 try{document.documentElement.setAttribute('data-theme',nouveau)}catch(e){}
 ecrire(CLE.theme,nouveau);
 majBoutonTheme();
}

// Questions et filtres.
function lots(k){
 if(k==='tout')return Q.slice();
 if(k==='revoir')return Q.filter(x=>etats[x.id]==='revoir');
 return Q.filter(x=>x.t===k);
}
function compte(k){return lots(k).length}

function majFiltres(){
 const barre=$('filtres');
 if(!barre)return;
 barre.querySelectorAll('button[data-k]').forEach(b=>{
  const k=b.dataset.k;
  b.setAttribute('aria-pressed',String(k===f));
  b.innerHTML=`${F[k]} <span class="nb">(${compte(k)})</span>`;
 });
}

function majProgression(){
 const zone=$('progression');if(!zone)return;
 const total=Q.length;
 const su=Q.filter(x=>etats[x.id]==='su').length;
 const rev=lots('revoir').length;
 const pct=total?Math.round(su/total*100):0;
 let html=`<p><strong>Progression globale :</strong> ${su} sur ${total} ${total>1?'questions sues':'question sue'} · ${rev} à revoir</p>`;
 html+=`<div class="jauge" role="progressbar" aria-label="Progression globale" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${su}" aria-valuetext="${su} sur ${total} questions sues"><span style="width:${pct}%"></span></div>`;
 if(f!=='tout'){
  const lot=lots(f);
  if(f==='revoir'){
   html+=`<p>Filtre « ${F[f]} » : ${lot.length} ${lot.length>1?'questions à revoir':'question à revoir'}</p>`;
  }else{
   const s=lot.filter(x=>etats[x.id]==='su').length;
   html+=`<p>Filtre « ${F[f]} » : ${s} sur ${lot.length} ${lot.length>1?'questions sues':'question sue'}</p>`;
  }
 }
 zone.innerHTML=html;
}

function carte(x){
 const e=etats[x.id];
 const badge=e?(e==='su'?'✓ Je sais':'À revoir'):'';
 return `<article class="question${e?' etat-'+e:''}" data-id="${x.id}">
<div class="entete">
<h2 id="q-${x.id}" tabindex="-1">${libelle(x)} ${x.num}. ${x.titre} <span class="difficulte" role="img" aria-label="Difficulté : ${x.n} sur 3"><span aria-hidden="true">${'★'.repeat(x.n)}</span></span></h2>
<span class="badge"${e?'':' hidden'}>${badge}</span>
</div>
<div class="txt">${x.q}</div>
<div class="actions suivi" role="group" aria-label="Suivi de révision">
<button type="button" data-etat="revoir" data-id="${x.id}" aria-pressed="${e==='revoir'}">À revoir</button>
<button type="button" data-etat="su" data-id="${x.id}" aria-pressed="${e==='su'}">Je sais</button>
</div>
<details><summary>Indice</summary><div class="txt">${x.i}</div></details>
<details><summary>Corrigé</summary><div class="txt sol">${x.s}</div></details>
</article>`;
}

function majCarte(id){
 const art=document.querySelector(`article[data-id="${id}"]`);
 if(!art)return;
 const e=etats[id]||null;
 art.className='question'+(e?' etat-'+e:'');
 art.querySelectorAll('button[data-etat]').forEach(b=>{
  b.setAttribute('aria-pressed',String(b.dataset.etat===e));
 });
 const badge=art.querySelector('.badge');
 if(badge){
  if(e){badge.hidden=false;badge.textContent=e==='su'?'✓ Je sais':'À revoir';}
  else{badge.hidden=true;badge.textContent='';}
 }
}

function annoncer(txt){
 const a=$('annonce');if(!a)return;
 a.textContent='';
 setTimeout(()=>{a.textContent=txt},60);
}

function rendre(){
 const items=lots(f);
 const zone=$('liste');
 if(!zone)return;
 if(items.length){
  zone.innerHTML=items.map(carte).join('');
 }else if(f==='revoir'){
  zone.innerHTML='<p class="vide">Aucune question à revoir pour l’instant. Marquez une question avec « À revoir » pour la retrouver ici.</p>';
 }else{
  zone.innerHTML='<p class="vide">Aucune question dans ce filtre.</p>';
 }
 majProgression();
 math(zone);
}

function filtre(k){
 if(!Object.prototype.hasOwnProperty.call(F,k))k='tout';
 f=k;
 tirageActif=false;
 ecrire(CLE.filtre,f);
 majFiltres();
 rendre();
}

function afficheTirage(){
 const x=courant;
 const zone=$('liste');
 if(!x||!zone)return;
 const infos=f==='tout'?'':' (filtre : '+F[f]+')';
 const retour=f==='tout'?'Revenir à la liste complète':'Revenir à la liste';
 zone.innerHTML=`<div class="tirage-outils">
<p class="tirage-info">Question tirée au hasard${infos}.</p>
<div class="actions">
<button type="button" id="autre">Tirer une autre question</button>
<button type="button" id="retour">${retour}</button>
</div>
</div>
<div id="proposition" class="proposition" role="status" hidden>
<p>Question marquée. Voulez-vous en tirer une autre ?</p>
<div class="actions">
<button type="button" id="oui-autre">Oui, tirer une autre question</button>
<button type="button" id="non-autre">Non, rester sur cette question</button>
</div>
</div>
${carte(x)}`;
 majProgression();
 math(zone);
 const h=zone.querySelector('h2');
 if(h)h.focus({preventScroll:true});
 window.scrollTo(0,0);
 annoncer(`Question tirée : ${libelle(x)} ${x.num}, ${x.titre}.`);
}

function tirer(){
 const base=lots(f);
 if(!base.length){
  tirageActif=false;
  rendre();
  annoncer(f==='revoir'?'Aucune question à revoir pour le moment.':'Aucune question dans ce filtre.');
  return;
 }
 let choix=base.filter(x=>x!==dernier);
 if(!choix.length)choix=base;
 courant=choix[Math.floor(Math.random()*choix.length)];
 dernier=courant;
 tirageActif=true;
 afficheTirage();
}

function marquer(id,etat){
 const actuel=etats[id]||null;
 const nouveau=actuel===etat?null:etat;
 if(nouveau)etats[id]=nouveau;else delete etats[id];
 ecrire(CLE.etats,JSON.stringify(etats));
 if(tirageActif){
  majCarte(id);
  const prop=$('proposition');
  if(prop)prop.hidden=!nouveau;
 }else if(f==='revoir'){
  rendre();
  const actif=document.querySelector('#filtres button[aria-pressed="true"]');
  if(actif)actif.focus({preventScroll:true});
 }else{
  majCarte(id);
 }
 majFiltres();
 majProgression();
}

function init(){
 const barre=$('filtres');
 if(barre){
  barre.innerHTML=Object.keys(F).map(k=>`<button type="button" data-k="${k}" aria-pressed="false">${F[k]}</button>`).join('');
  barre.addEventListener('click',e=>{
   const b=e.target.closest('button[data-k]');
   if(b)filtre(b.dataset.k);
  });
 }
 const bt=$('theme');
 if(bt)bt.addEventListener('click',basculerTheme);
 const ti=$('tirage');
 if(ti)ti.addEventListener('click',tirer);
 const liste=$('liste');
 if(liste){
  liste.addEventListener('click',e=>{
   const b=e.target.closest('button');
   if(!b)return;
   if(b.dataset.etat){marquer(b.dataset.id,b.dataset.etat);return;}
   if(b.id==='autre'||b.id==='oui-autre'){tirer();return;}
   if(b.id==='retour'){
    tirageActif=false;
    rendre();
    if(ti)ti.focus({preventScroll:true});
    window.scrollTo(0,0);
    return;
   }
   if(b.id==='non-autre'){
    const prop=$('proposition');if(prop)prop.hidden=true;
    const m=liste.querySelector('article button[aria-pressed="true"]');
    if(m)m.focus({preventScroll:true});
    return;
   }
  });
 }
 if(mq&&mq.addEventListener){
  mq.addEventListener('change',()=>{if(!lire(CLE.theme))majBoutonTheme()});
 }
 const gf=lire(CLE.filtre);
 if(gf&&Object.prototype.hasOwnProperty.call(F,gf))f=gf;
 majBoutonTheme();
 majFiltres();
 rendre();
}

init();

// Impression : ouvrir les indices et corrigés, puis restaurer l'état.
let detailsFermes=[];
window.addEventListener('beforeprint',()=>{
 detailsFermes=[...document.querySelectorAll('details')].filter(d=>!d.open);
 detailsFermes.forEach(d=>{d.open=true});
});
window.addEventListener('afterprint',()=>{
 detailsFermes.forEach(d=>{d.open=false});
 detailsFermes=[];
});
