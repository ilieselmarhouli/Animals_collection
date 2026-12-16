# Collection de personnages Naruto

Application réalisée avec Expo, React Native et TypeScript, utilisable sur navigateur et sur téléphone avec Expo Go. Elle permet de consulter les personnages de Naruto fournis par l’API Dattebayo, de gérer ses favoris annotés et de créer ses propres personnages. L’authentification et les données personnelles sont gérées par Firebase.

**Version web : [animalcollection.web.app](https://animalcollection.web.app/).** Le site est hébergé sur Firebase Hosting, sur le projet `animalcollection`.

## Équipe et répartition du travail

Projet réalisé en binôme par Ilies El Marhouli et Elias Zerar. Les trois CRUD sont répartis entre les deux membres.

| Prénom et nom     | Compte GitHub                                         | Travail réalisé et CRUD                                                                                                                                                                                                    |
| ----------------- | ----------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Ilies El Marhouli | [ilieselmarhouli](https://github.com/ilieselmarhouli) | Catalogue et API publique, filtres combinables, pagination, favoris annotés et compteur partagé, regroupement des favoris, création et gestion des personnages personnels. CRUD des favoris et des personnages personnels. |
| Elias Zerar       | [EliasZerar](https://github.com/EliasZerar)           | Authentification : inscription et connexion, page de détail des personnages, pages Compte et Profil, page introuvable (`+not-found.tsx`) et déploiement sur Firebase Hosting. CRUD des profils utilisateurs.               |

## Fonctionnalités

- Catalogue responsive : une colonne sur téléphone, deux à partir de 768 px et trois à partir de 1 100 px.
- Recherche par nom et filtres par sexe et par clan, combinables sur l’ensemble du catalogue et des créations personnelles.
- Pagination locale de 20 résultats, avec retour à la première page lorsqu’un filtre change.
- Fiche détaillée d’un personnage, accessible depuis son URL.
- Inscription, connexion et déconnexion par e-mail et mot de passe.
- Favoris personnels : ajout et retrait par une étoile, avec compteur partagé dans l’en-tête du catalogue.
- Ajout, modification et effacement d’une note personnelle de 500 caractères maximum pour chaque favori.
- Favoris regroupés par date dans une `SectionList` : aujourd’hui, hier et plus anciens.
- Création, consultation, modification et suppression de personnages personnels, visibles uniquement par leur créateur.
- Consultation et modification du profil, puis suppression du compte et de ses données après confirmation du mot de passe.
- Synchronisation en temps réel des collections personnelles avec Firestore.

## Installer et lancer le projet

### Prérequis

- Node.js 24 et npm.
- Git et un accès au dépôt GitHub.
- Un navigateur récent pour le web.
- Expo Go compatible avec le SDK Expo 58 pour les essais sur téléphone.
- La configuration du projet Firebase de l’équipe, ou un projet Firebase configuré comme indiqué ci-dessous.
- Une connexion Internet pour l’API publique et Firebase.

### Installation des dépendances

```bash
git clone https://github.com/ilieselmarhouli/Animals_collection.git
cd Animals_collection
npm install
```

### Configuration Firebase

Le fichier `src/services/firebase.ts` lit six variables d’environnement. Créer `.env.local` à la racine en copiant `.env.example`.

Sous PowerShell :

```powershell
Copy-Item .env.example .env.local
```

Sous Linux, macOS ou WSL :

```bash
cp .env.example .env.local
```

Renseigner les valeurs correspondant au projet Firebase utilisé :

```dotenv
EXPO_PUBLIC_FIREBASE_API_KEY=
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=
EXPO_PUBLIC_FIREBASE_PROJECT_ID=
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
EXPO_PUBLIC_FIREBASE_APP_ID=
```

Ces valeurs se trouvent dans la console Firebase, dans **Paramètres du projet → Général → Vos applications → application Web → configuration du SDK**. `.env.local` est exclu de Git. Les variables `EXPO_PUBLIC_` sont intégrées à l’application cliente ; les autorisations d’accès aux données sont définies par les règles Firestore.

Pour préparer un nouveau projet Firebase, ou vérifier celui de l’équipe :

1. Ajouter une application Web pour obtenir sa configuration.
2. Activer le fournisseur **E-mail/Mot de passe** dans Authentication.
3. Créer la base Cloud Firestore en mode production.
4. Copier le contenu complet de `firestore.rules` dans **Firestore Database → Règles**, puis le publier.

La configuration de l’équipe utilise le projet `animalcollection`. L’utilisation d’un autre projet demande d’adapter les six variables ; pour y déployer aussi le site, il faut également adapter `.firebaserc`.

### Lancement sur le web et sur téléphone

```bash
npm start
```

Dans le terminal Expo, appuyer sur `w` pour ouvrir l’application dans le navigateur. Pour lancer directement le web :

```bash
npm run web
```

Sur téléphone, ouvrir le projet avec Expo Go depuis le QR code affiché. Le téléphone et l’ordinateur doivent être sur le même réseau. Sur un iPhone physique, se connecter au même compte Expo dans Expo Go et dans la CLI avec `npx expo login`, conformément aux [instructions Expo](https://docs.expo.dev/get-started/start-developing/).

Si le réseau bloque la connexion locale :

```bash
npm start -- --tunnel
```

Créer un compte depuis l’écran d’inscription, puis utiliser le catalogue. Redémarrer Expo après une modification de `.env.local` ; si nécessaire, lancer `npm start -- --clear`.

## Écrans et navigation

Les chemins ci-dessous sont relatifs à l’adresse du site. Les groupes `(tabs)` et `(auth)` organisent les fichiers sans apparaître dans les URL, selon le [fonctionnement d’Expo Router](https://docs.expo.dev/router/basics/core-concepts/).

| Écran                      | URL                                 | Accès                  |
| -------------------------- | ----------------------------------- | ---------------------- |
| Connexion                  | `/login`                            | Visiteur               |
| Inscription                | `/register`                         | Visiteur               |
| Catalogue des personnages  | `/`                                 | Utilisateur connecté   |
| Favoris et notes           | `/favorites`                        | Utilisateur connecté   |
| Création d’un personnage   | `/create-character`                 | Utilisateur connecté   |
| Gestion de ses personnages | `/my-characters`                    | Utilisateur connecté   |
| Compte et profil           | `/account`                          | Utilisateur connecté   |
| Détail d’un personnage     | `/characters/:id`                   | Utilisateur connecté   |
| Page introuvable           | URL ne correspondant à aucune route | Écran `+not-found.tsx` |

Exemples de détail : `/characters/1344` pour un personnage de l’API, et `/characters/custom-<documentId>` pour une création personnelle. Un identifiant inconnu ou une création inaccessible affiche un message de personnage introuvable.

La navigation utilise une pile racine et cinq onglets. Les écrans sont protégés par `Stack.Protected`. Le réglage `anchor: "(tabs)"` conserve une navigation de retour lorsqu’un détail est ouvert directement par son adresse.

## Architecture MVC

```text
src/
├── app/          Écrans et navigation Expo Router
├── components/   Composants d’affichage et formulaires
├── models/       Types, validations, filtres, pagination et regroupements
├── services/     API publique, Firebase et conversion des données
├── hooks/        Contrôleurs : états, chargements et actions
├── context/      Session et favoris partagés
└── types/        Déclarations de types complémentaires
```

Les fonctions du modèle, comme `matchesFilters`, `paginateCharacters`, `listClans` et `groupFavoritesByDate`, calculent les données affichées. Les services effectuent les appels distants. Les hooks coordonnent les services et les états utilisés par les vues.

### Modèle des personnages et API publique

L’application utilise l’API [Dattebayo](https://api-dattebayo.vercel.app/docs#characters), sans clé d’API. Le service `src/services/characters-service.ts` appelle :

```text
https://dattebayo-api.onrender.com/characters
https://dattebayo-api.onrender.com/characters/{id}
```

Les types utilisés par l’application sont définis dans `src/models/character.ts` :

```ts
export type Character = {
  id: number | string;
  createdBy?: string;
  name: string;
  images: string[];
  sex?: string;
  clan?: string;
};

export type CharacterDetail = Character & {
  birthdate?: string;
  affiliation?: string;
  occupation?: string;
  firstEpisode?: string;
  natures?: string;
  jutsu?: string;
};
```

Le service possède un type `CharacterResponse` pour la réponse de l’API. Il vérifie `response.ok`, puis transforme les réponses de la liste et du détail avec `toCharacterDetail`. Par exemple, `personal.sex` devient `sex`, `personal.clan` devient `clan`, `debut.anime` devient `firstEpisode` et `natureType` devient `natures`. Les listes de textes sont réunies dans une chaîne séparée par des virgules. Les types TypeScript décrivent les données attendues ; ils ne constituent pas une validation complète du JSON à l’exécution.

### Chargement, filtres et images

`fetchCharacters()` demande d’abord le total de personnages, puis récupère le catalogue complet en utilisant ce total comme limite. `useCharacters()` associe ces données aux créations de l’utilisateur connecté. `useCharacterFilters()` combine les filtres par nom, sexe et clan, puis applique la pagination de 20 résultats. La liste filtrée est calculée à partir des données et des filtres, sans être stockée dans un état supplémentaire.

`useCharacters()` utilise `useFocusEffect` avec un callback mémorisé par `useCallback` pour recharger le catalogue au retour sur cet écran. La recherche et les filtres sont conservés. Une ancienne réponse est ignorée après la perte du focus. Un changement de page réutilise le catalogue déjà chargé.

Les personnages sans URL d’image sont écartés. Avant l’affichage d’une page, les URL inconnues sont vérifiées par une requête `HEAD`, avec un délai de cinq secondes. Les réponses HTTP 404 et 410 entraînent le retrait des personnages concernés et le remplissage de la page avec les résultats suivants. Si la vérification échoue ou expire, le personnage est conservé. La carte affiche un remplacement si le chargement effectif de l’image échoue.

Les résultats de vérification des images sont mémorisés pendant la consultation et réinitialisés au rechargement du catalogue. Ce cache est en mémoire et ne fournit pas un mode hors ligne complet.

## Firebase : les trois collections

Firebase Authentication gère les identifiants de connexion. Les profils et les données de l’application sont stockés séparément dans Cloud Firestore.

### Profils : `users/{uid}`

| Champ    | Type     | Rôle                                                    |
| -------- | -------- | ------------------------------------------------------- |
| `uid`    | `string` | Identifiant du compte, égal à l’identifiant du document |
| `email`  | `string` | Adresse e-mail du compte connecté                       |
| `pseudo` | `string` | Pseudo non vide, modifiable depuis le compte            |

Le profil est créé lors de l’inscription, lu avec un abonnement Firestore, modifié depuis l’écran Compte et supprimé lors de la suppression du compte. Les opérations sont dans `profile-service.ts` et `auth-service.ts`.

### Favoris : `users/{uid}/favorites/{characterId}`

| Champ stocké | Type            | Rôle                                                 |
| ------------ | --------------- | ---------------------------------------------------- |
| `note`       | `string`        | Note personnelle de 500 caractères maximum           |
| `createdAt`  | `number` entier | Date d’ajout en millisecondes, issue de `Date.now()` |

L’identifiant du document est celui du personnage : nombre converti en texte pour l’API, ou `custom-<documentId>` pour une création. `characterId` est reconstruit dans le modèle à partir de cet identifiant ; il n’est pas enregistré comme champ du document.

L’étoile permet d’ajouter ou de supprimer un favori. La page Favoris permet de lire et modifier sa note, y compris d’enregistrer une note vide pour l’effacer. L’abonnement `onSnapshot` met à jour le Context partagé, les étoiles, le compteur du catalogue et les notes. Le regroupement par date est calculé dans le modèle avant le rendu de la `SectionList`.

### Personnages personnels : `characters/{documentId}`

| Champ          | Type            | Rôle et limites                                                |
| -------------- | --------------- | -------------------------------------------------------------- |
| `name`         | `string`        | Nom obligatoire, de 1 à 100 caractères                         |
| `images`       | `string[]`      | Une URL HTTPS, de 2 000 caractères maximum                     |
| `createdBy`    | `string`        | UID du créateur                                                |
| `createdAt`    | `number` entier | Date de création en millisecondes                              |
| `sex`          | `string`        | `"Male"`, `"Female"` ou chaîne vide                            |
| `birthdate`    | `string`        | Date de naissance, 100 caractères maximum                      |
| `clan`         | `string`        | Clan ou clans séparés par des virgules, 200 caractères maximum |
| `affiliation`  | `string`        | Affiliation, 500 caractères maximum                            |
| `occupation`   | `string`        | Occupation, 500 caractères maximum                             |
| `firstEpisode` | `string`        | Première apparition, 200 caractères maximum                    |
| `natures`      | `string`        | Natures de chakra, 500 caractères maximum                      |
| `jutsu`        | `string`        | Techniques, 5 000 caractères maximum                           |

Les huit champs complémentaires, de `sex` à `jutsu`, sont facultatifs à la saisie et normalisés en chaînes de caractères. L’image est référencée par une URL publique ; son fichier n’est pas envoyé dans Firestore.

La lecture utilise `where("createdBy", "==", uid)` avec `onSnapshot`. Les créations apparaissent dans le catalogue et dans Mes personnages pour leur propriétaire. L’application préfixe leur identifiant par `custom-` pour les distinguer des personnages de l’API. La modification et la suppression sont accessibles depuis Mes personnages.

### Accès et sécurité

`firestore.rules` réserve les profils et les favoris à l’utilisateur dont l’UID figure dans le chemin. Les personnages personnels sont réservés au compte indiqué par `createdBy`. Ce champ et la date de création ne peuvent pas être modifiés lors d’une mise à jour.

La session est partagée par `AuthProvider`. Firebase conserve la session dans le navigateur sur le web et utilise AsyncStorage sur téléphone. La suppression du compte demande le mot de passe, réauthentifie l’utilisateur puis supprime ses favoris, ses créations, son profil et son compte Firebase Auth.

## Déploiement web avec Firebase Hosting

Le script `deploy` de `package.json` exporte le web puis publie le dossier `dist` sur Firebase Hosting. `firebase.json` contient une réécriture des URL vers `index.html`, nécessaire pour ouvrir ou recharger les routes de l’application. `.firebaserc` désigne le projet `animalcollection`.

Depuis un poste disposant de la configuration `.env.local` et d’un compte autorisé sur le projet Firebase :

```bash
npx firebase-tools login
npx tsc --noEmit
npx expo lint
npm run deploy
```

Pour générer les fichiers web sans les publier :

```bash
npx expo export -p web
```

La commande `npm run deploy` publie uniquement l’hébergement. Les règles Firestore doivent être publiées séparément dans la console comme indiqué dans la configuration Firebase. Après publication, vérifier le catalogue, la connexion et le rechargement d’un détail directement depuis son URL. Référence : [documentation Firebase Hosting](https://firebase.google.com/docs/hosting/quickstart).

## Vérifications avant le rendu

```bash
npx tsc --noEmit
npx expo lint
```

Vérifier également le parcours sur le web et dans Expo Go : inscription, connexion, modification du profil, ajout et retrait d’un favori, modification d’une note et création, modification et suppression d’un personnage personnel. Tester les listes vides, les erreurs réseau et l’ouverture d’un détail par son URL.

Avec deux comptes distincts, vérifier que les profils, favoris et créations du premier ne sont pas accessibles au second. Avec le même compte sur deux appareils, vérifier la mise à jour des données Firestore sans recharger l’écran. Vérifier également la conservation de la session après redémarrage.

## Captures d’écran

Les captures fournies par l’équipe sont conservées dans `docs/screenshots/`, avec cinq captures mobiles et quatre captures web.

### Téléphone avec Expo Go

| Catalogue et filtres                                                                                                      | Détail d’Orochimaru                                                                                                    | Création d’un personnage                                                                                                           |
| ------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| <img src="docs/screenshots/mobile/catalogue.png" alt="Catalogue Naruto, filtres et pagination sur téléphone" width="240"> | <img src="docs/screenshots/mobile/detail-orochimaru.png" alt="Fiche détaillée d’Orochimaru sur téléphone" width="240"> | <img src="docs/screenshots/mobile/creation-personnage.png" alt="Formulaire de création d’un personnage sur téléphone" width="240"> |

| Compte et profil                                                                                            | Favoris et note personnelle                                                                                                     |
| ----------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| <img src="docs/screenshots/mobile/compte.png" alt="Compte et profil utilisateur sur téléphone" width="240"> | <img src="docs/screenshots/mobile/favoris.png" alt="Favoris regroupés par date et saisie d’une note sur téléphone" width="240"> |

### Navigateur web

| Connexion                                                                                              | Compte et profil — capture 1                                                                                                  |
| ------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------- |
| <img src="docs/screenshots/web/connexion.png" alt="Écran de connexion dans le navigateur" width="480"> | <img src="docs/screenshots/web/compte-1.png" alt="Compte et profil dans le navigateur, première capture fournie" width="480"> |

| Compte et profil — capture 2                                                                                                 | Détail de Sasuke Uchiha                                                                                                  |
| ---------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| <img src="docs/screenshots/web/compte-2.png" alt="Compte et profil dans le navigateur, seconde capture fournie" width="480"> | <img src="docs/screenshots/web/detail-sasuke.png" alt="Fiche détaillée de Sasuke Uchiha dans le navigateur" width="480"> |

## Usage de l’intelligence artificielle

ChatGPT (Codex) a été utilisé pour la revue du projet, pour proposer des idées d’amélioration et pour repérer les éléments oubliés par rapport aux cours et au sujet. L’outil a également accompagné certaines modifications du code et la rédaction de ce README. Chaque membre reste responsable de comprendre et de pouvoir expliquer le code qu’il présente.
