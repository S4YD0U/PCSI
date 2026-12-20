# Colles de maths, PCSI

Site statique pour réviser les colles de maths de prépa (PCSI), chapitre Polynômes : des questions de cours et des exercices, chacun avec un indice et un corrigé. Les formules sont rendues avec MathJax.

## Utilisation

Ouvrir `index.html` dans un navigateur : aucune installation et aucune étape de build. Une connexion Internet est nécessaire pour charger MathJax et la police STIX.

- **Filtres** : Tout, Questions de cours, Exercices, À revoir, avec le nombre de questions.
- **Suivi de révision** : sur chaque question, les boutons « À revoir » et « Je sais ». L'état est enregistré dans le navigateur (localStorage). La progression s'affiche en global et pour le filtre actif.
- **Tirage au hasard** : tire une question dans le filtre actif. Un bouton permet de revenir à la liste, et le site propose un autre tirage quand la question tirée est marquée.
- **Thème sombre** : le bouton « Thème sombre » bascule entre clair et sombre et mémorise le choix. Sans choix enregistré, le site suit le réglage du système.
- **Impression** : Ctrl+P (ou Cmd+P) imprime la liste ou la question affichée avec son corrigé, sans les boutons.

Le filtre choisi et le thème sont mémorisés d'une visite à l'autre dans le navigateur.

## Fichiers

- `index.html` : structure de la page.
- `style.css` : styles (thèmes clair et sombre, mobile, impression).
- `script.js` : questions, filtres, suivi, tirage et thème.

## Ajouter une question

Ajouter une ligne dans le tableau `Q` de `script.js` : `t` (`'c'` cours ou `'e'` exercice), `n` (difficulté de 1 à 3), `titre`, `q` (énoncé), `i` (indice), `s` (corrigé en HTML et LaTeX). La numérotation suit l'ordre du tableau.
