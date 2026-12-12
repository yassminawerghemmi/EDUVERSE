# EduVerse — Angular 19 · Tailwind 4 · three.js · json-server

Plateforme d'apprentissage 3D (anatomie, biologie, informatique) : on explore les **composants internes** de chaque sujet.

## Lancer
```bash
npm install
npm run api     # terminal 1 → http://localhost:3000 (json-server, db.json)
npm start       # terminal 2 → http://localhost:4200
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


