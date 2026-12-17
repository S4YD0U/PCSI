const r=String.raw;
// type : c = cours, e = exercice. Ajouter une question = ajouter une ligne.
const Q=[
{t:'c',n:1,titre:'Division euclidienne',q:r`Énoncer le théorème de division euclidienne dans $\mathbb K[X]$ et démontrer l’unicité.`,i:r`Suppose qu’il y a deux couples et compare les degrés.`,s:r`Pour $A,B\in\mathbb K[X]$ avec $B\neq0$, il existe un unique couple $(Q,R)$ tel que $A=BQ+R$ et $\deg R\lt\deg B$. Unicité : si $BQ_1+R_1=BQ_2+R_2$, alors $B(Q_1-Q_2)=R_2-R_1$. Si $Q_1\neq Q_2$, le membre de gauche est de degré $\ge\deg B$, celui de droite de degré $\lt\deg B$ : absurde. Donc $Q_1=Q_2$ puis $R_1=R_2$.`},
{t:'c',n:1,titre:'Racine et divisibilité',q:r`Montrer que $a$ est racine de $P$ si et seulement si $X-a$ divise $P$.`,i:r`Divise $P$ par $X-a$.`,s:r`$P=(X-a)Q+R$ avec $\deg R\lt1$, donc $R$ est une constante. En évaluant en $a$ : $R=P(a)$. Ainsi $X-a$ divise $P$ si et seulement si $P(a)=0$.`},
{t:'c',n:2,titre:'Nombre de racines',q:r`Montrer qu’un polynôme non nul de degré $n$ a au plus $n$ racines distinctes. Quelle conséquence si $P$ a une infinité de racines ?`,i:r`Factorise par les $X-a_k$.`,s:r`Si $a_1,\dots,a_p$ sont des racines distinctes, les $X-a_k$ sont premiers entre eux deux à deux (ou : récurrence), donc $\prod_{k=1}^p(X-a_k)$ divise $P$. Comme $P\neq0$, $p\le n$. Conséquence : un polynôme ayant une infinité de racines est nul.`},
{t:'c',n:2,titre:'Taylor et multiplicité',q:r`Donner la formule de Taylor polynomiale et caractériser la multiplicité d’une racine à l’aide des dérivées.`,i:r`Développe $P$ en puissances de $X-a$.`,s:r`Si $\deg P\le n$ : $P=\sum_{k=0}^n\frac{P^{(k)}(a)}{k!}(X-a)^k$. La racine $a$ est de multiplicité exactement $m$ si et seulement si $P(a)=\dots=P^{(m-1)}(a)=0$ et $P^{(m)}(a)\neq0$.`},
{t:'c',n:1,titre:'Irréductibles',q:r`Énoncer le théorème de d’Alembert-Gauss et donner les irréductibles de $\mathbb C[X]$ et de $\mathbb R[X]$.`,i:r`Dans $\mathbb R[X]$, pense au discriminant.`,s:r`Tout polynôme non constant de $\mathbb C[X]$ admet une racine dans $\mathbb C$. Irréductibles de $\mathbb C[X]$ : les polynômes de degré 1. De $\mathbb R[X]$ : ceux de degré 1 et ceux de degré 2 à discriminant $\lt0$.`},
{t:'c',n:2,titre:'Interpolation de Lagrange',q:r`Soient $x_0,\dots,x_n$ distincts. Construire l’unique $P\in\mathbb K_n[X]$ tel que $P(x_i)=y_i$.`,i:r`Cherche $L_i$ valant 1 en $x_i$ et 0 aux autres points.`,s:r`$L_i=\prod_{j\neq i}\frac{X-x_j}{x_i-x_j}$ et $P=\sum_{i=0}^n y_iL_i$. Unicité : la différence de deux solutions est de degré $\le n$ avec $n+1$ racines, donc nulle.`},
{t:'e',n:1,titre:'Reste d’une puissance',q:r`Pour $n\in\mathbb N$, déterminer le reste de la division de $X^n$ par $X^2-3X+2$.`,i:r`Le reste s’écrit $aX+b$. Évalue aux racines du diviseur.`,s:r`$X^n=(X-1)(X-2)Q+aX+b$. En $1$ : $a+b=1$. En $2$ : $2a+b=2^n$. Donc $R=(2^n-1)X+2-2^n$.`},
{t:'e',n:1,titre:'Racine double',q:r`Montrer que $(X-1)^2$ divise $P=nX^{n+1}-(n+1)X^n+1$ pour $n\ge1$. Quelle est la multiplicité de $1$ ?`,i:r`Calcule $P(1)$, $P'(1)$, puis $P''(1)$.`,s:r`$P(1)=0$ et $P'=n(n+1)(X^n-X^{n-1})$ donc $P'(1)=0$. De plus $P''(1)=n(n+1)\neq0$ : la multiplicité est exactement 2.`},
{t:'e',n:2,titre:'Factoriser dans ℝ',q:r`Factoriser $X^4+1$ en irréductibles de $\mathbb R[X]$.`,i:r`Écris $X^4+1=(X^2+1)^2-2X^2$.`,s:r`$X^4+1=(X^2-\sqrt2X+1)(X^2+\sqrt2X+1)$, les deux facteurs ayant un discriminant égal à $-2$.`},
{t:'e',n:2,titre:'Système symétrique',q:r`Résoudre dans $\mathbb C^3$ : $x+y+z=2$, $x^2+y^2+z^2=6$, $x^3+y^3+z^3=8$.`,i:r`Trouve $\sigma_1,\sigma_2,\sigma_3$ puis le polynôme dont $x,y,z$ sont racines.`,s:r`$\sigma_1=2$, $\sigma_2=\frac{4-6}{2}=-1$. En sommant $t^3=\sigma_1t^2-\sigma_2t+\sigma_3$ sur les trois racines : $8=12+2+3\sigma_3$, donc $\sigma_3=-2$. Or $t^3-2t^2-t+2=(t-2)(t-1)(t+1)$ : les solutions sont les permutations de $(-1,1,2)$.`},
{t:'e',n:3,titre:'Un produit de sinus',q:r`Pour $n\ge2$, calculer $\prod_{k=1}^{n-1}\sin\frac{k\pi}{n}$.`,i:r`Factorise $1+X+\dots+X^{n-1}$ et évalue en 1.`,s:r`Avec $\omega=e^{2i\pi/n}$ : $\prod_{k=1}^{n-1}(X-\omega^k)=1+X+\dots+X^{n-1}$, donc $\prod(1-\omega^k)=n$. Or $|1-\omega^k|=2\sin\frac{k\pi}{n}$. Le produit vaut $\dfrac{n}{2^{n-1}}$.`},
{t:'e',n:3,titre:'Équation fonctionnelle',q:r`Trouver les $P\in\mathbb C[X]$ tels que $(X-3)P(X+1)=(X+1)P(X)$.`,i:r`Cherche des racines en évaluant en $-1$, $3$, $0$, $1$.`,s:r`En $-1$ : $P(0)=0$. En $3$ : $P(3)=0$. En $0$ : $P(1)=0$. En $1$ : $P(2)=0$. Donc $P=X(X-1)(X-2)(X-3)Q$. En reportant, $Q(X+1)=Q(X)$, donc $Q-Q(0)$ a une infinité de racines : $Q$ est constant. Réciproquement $P=\lambda X(X-1)(X-2)(X-3)$ convient.`}
];
const F={tout:'Tout',c:'Questions de cours',e:'Exercices'};
let f='tout';
const $=id=>document.getElementById(id);
const math=el=>{if(window.MathJax&&MathJax.typesetPromise)MathJax.typesetPromise([el]).catch(()=>{})};
function affiche(l){
 $('liste').innerHTML=l.map(x=>`<article><h2>${x.t=='c'?'Question de cours':'Exercice'} ${Q.filter(y=>y.t==x.t).indexOf(x)+1}. ${x.titre} <span aria-label="difficulté ${x.n} sur 3">${'★'.repeat(x.n)}</span></h2><p>${x.q}</p><details><summary>Indice</summary><p>${x.i}</p></details><details><summary>Corrigé</summary><p>${x.s}</p></details></article>`).join('');
 math($('liste'));
}
function filtre(k){
 f=k;
 $('filtres').innerHTML=Object.keys(F).map(c=>`<button data-k="${c}" aria-pressed="${c==f}">${F[c]}</button>`).join('');
 affiche(Q.filter(x=>f=='tout'||x.t==f));
}
$('filtres').onclick=e=>{if(e.target.dataset.k)filtre(e.target.dataset.k)};
let dernier;
$('tirage').onclick=()=>{const l=Q.filter(x=>(f=='tout'||x.t==f)&&x!==dernier);dernier=l[Math.floor(Math.random()*l.length)];affiche([dernier])};
window.MathJax={tex:{inlineMath:[['$','$']]},svg:{fontCache:'global'},startup:{pageReady:()=>MathJax.startup.defaultPageReady()}};
filtre('tout');
