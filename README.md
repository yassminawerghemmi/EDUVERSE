# EduVerse — Angular 19 · Tailwind 4 · three.js · json-server

Plateforme d'apprentissage 3D (anatomie, biologie, informatique) : on explore les **composants internes** de chaque sujet.

## Lancer
```bash
npm install
npm run api     # terminal 1 → http://localhost:3000 (json-server, db.json)
npm start       # terminal 2 → http://localhost:4200
npm test        # tests unitaires (Karma + Jasmine, Chrome requis)
```
Comptes : **test@edu.com / 123456** (utilisateur) · **admin@edu.com / admin123** (admin). Inscription et « Continuer avec Google » (simulé) possibles.

## Parcours
`/login` → `/domains` (choix du domaine) → `/explore?domain=…` (interface 3D) · `/quiz/:topicId` · `/favorites` · `/notes` · `/profile` · `/admin/**` (admin seulement) · `**` → 404.

## Architecture (comme l'exemple TaskFlow)
```
src/app/
├── app.ts / app.html / app.css / app.config.ts / app.routes.ts
├── core/
│   ├── services/      auth, user, topic, notes, favorites, image, chatbot, loading (+ .spec.ts)
│   ├── guards/        auth, guest, admin, unsaved-changes (canDeactivate)
│   ├── interceptors/  auth (Bearer), loading (barre de progression), error (toast)
│   └── resolvers/     quiz.resolver.ts (quiz + topic → inputs du composant)
├── features/
│   ├── auth/          login, register
│   ├── domains/       domain-list → domain-card → domain-illustration
│   ├── topics/        topic-explorer → parts-list, topic-viewer (3D), topic-library → topic-card, topic-detail → fact-item
│   │                  models/ · utils/model-builder.ts (modèles 3D)
│   ├── quiz/          quiz-page → question, quiz-result
│   ├── notes/         notes-page → note-form, note-list → note-item
│   ├── favorites/     favorites-page
│   ├── chatbot/       chatbot
│   ├── users/         user-list → user-card, user-details
│   ├── admin/         admin.routes.ts (lazy) · admin-shell, admin-dashboard, admin-topics, admin-users
│   └── not-found/
└── shared/
    ├── components/    navbar, logo, auth-shell (ng-content), auth-field, view-toggle (model), empty-state, level-badge
    ├── directives/    highlight, tooltip, hover-zoom, difficulty-badge
    ├── pipes/         truncate-pipe, initials-pipe, filter-topics-pipe
    └── validators/    auth.validators.ts (sync + async), note.validators.ts
```

## Barème → où le voir
| Critère | Réalisation |
|---|---|
| Composants (≥ 4) | ~35 composants standalone (un dossier .ts/.html/.css par composant) |
| Composants imbriqués | explorer → library → card ; domain-list → card → illustration ; quiz → question/result ; notes → form/list → item (`input()` / `output()` / `model()`) |
| Services partagés | `FavoritesService` (navbar, cartes, détail, page favoris), `NotesService` (form + liste), `AuthService`, `LoadingService`… (`providedIn: 'root'`, `inject()`) |
| Formulaires + validation | Réactifs typés : login, register (validateur de groupe + **async** e-mail unique), note, admin ; template-driven : `ngModel` (filtre, chatbot) |
| Directives & pipes | Prédéfinis : `@if/@for/@switch`, `date`, `titlecase`, `async`… · Perso : `appHighlight`, `appTooltip`, `appHoverZoom`, `appDifficultyBadge`, `truncate`, `initials`, `filterTopics` |
| Routage | lazy loading (`loadComponent`, `loadChildren`), params, query params, `resolve`, guards (canActivate, canDeactivate), `withComponentInputBinding`, titres, 404 |
| Services HTTP | `HttpClient` GET/POST/PATCH/DELETE vers json-server + 3 intercepteurs fonctionnels |
| Design | Tailwind 4 (`.postcssrc.json`), responsive, 3 colonnes plein écran |
| Cours | Signals (`signal/computed/effect/model`), RxJS (`map/tap/catchError/debounceTime/switchMap/forkJoin`), ng-content, ngx-toastr |

## Crédits des modèles 3D
`src/assets/models/anatomy.glb` : BodyParts3D © DBCLS (CC BY 4.0), modifié par open-anatomy-3d (github.com/MervinR07/open-anatomy-3d).
Les autres modèles (cellule, mitochondrie, ADN, composants informatiques) sont générés par code.
