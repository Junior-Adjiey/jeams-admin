# JEAMS Admin

Frontend d'administration pour la plateforme JEAMS (gestion des etudiants, entreprises, contacts et imports CV).

## Apercu
JEAMS Admin permet a un administrateur de :
- se connecter en tant qu'admin
- creer un nouvel admin (avec secret)
- visualiser les etudiants/entreprises/contacts
- consulter les fiches detaillees
- modifier les donnees d'un etudiant ou d'une entreprise
- desactiver un etudiant ou une entreprise
- importer un CV
- changer son mot de passe admin

## Stack technique
- React 19
- Vite 7
- React Router DOM 7
- Axios
- Tailwind CSS v4

## Prerequis
- Node.js 20+
- npm 10+
- Backend JEAMS accessible (local ou heberge)

## Installation
```bash
npm install
```

## Variables d'environnement
Creer un fichier `.env` a la racine :

```env
VITE_API_URL=http://localhost:4000/api
```

Pour ton backend heberge Render :

```env
VITE_API_URL=https://jeams-backend.onrender.com/api
```

Si `VITE_API_URL` n'est pas defini, le front utilise par defaut :
`http://localhost:4000/api`

## Lancement
```bash
npm run dev
```

Application dispo en general sur :
`http://localhost:5173`

## Scripts
- `npm run dev` : lance le serveur de dev
- `npm run build` : build de production
- `npm run preview` : previsualise le build
- `npm run lint` : lance ESLint

## Authentification et acces
- Les routes admin sont protegees par token JWT.
- Le token est stocke dans `localStorage` sous `admin_token`.
- Le role est stocke sous `admin_role` (valeur attendue : `ADMIN`).

### Routes publiques
- `/login` : connexion admin
- `/admin/register` : creation admin (requiert `x-admin-secret`)

### Routes protegees
- `/dashboard`
- `/students`
- `/students/:id`
- `/companies`
- `/companies/:id`
- `/contacts`
- `/import-cv`
- `/password`

## Endpoints backend utilises
### Auth
- `POST /auth/admin/login`
- `POST /auth/admin/register`

### Admin
- `GET /admin/students`
- `GET /admin/students/:id`
- `PATCH /admin/students/:id`
- `PATCH /admin/students/:id/deactivate` (fallback front possible vers `DELETE /admin/students/:id`)
- `GET /admin/companies`
- `GET /admin/companies/:id`
- `PATCH /admin/companies/:id`
- `PATCH /admin/companies/:id/deactivate` (fallback front possible vers `DELETE /admin/companies/:id`)
- `GET /admin/contacts`
- `POST /admin/students/import`
- `POST /admin/password`

## Arborescence
```text
src/
  api/
    axios.js
  auth/
    RequireAdmin.jsx
  components/
    Navbar.jsx
    Sidebar.jsx
    StatCard.jsx
  pages/
    AdminPassword.jsx
    AdminRegister.jsx
    Companies.jsx
    CompanyDetails.jsx
    Contacts.jsx
    Dashboard.jsx
    ImportCV.jsx
    Login.jsx
    StudentDetails.jsx
    Students.jsx
  App.jsx
  main.jsx
  index.css
```

## Fonctionnalites principales
### Dashboard
- Cartes de synthese (nombre d'etudiants, entreprises, contacts debloques).

### Etudiants
- Liste des etudiants.
- Fiche detaillee (identite, contact, profil, skills, CV standard, logs).
- Edition des informations.
- Desactivation d'un etudiant.

### Entreprises
- Liste des entreprises.
- Fiche detaillee (infos generales + relations).
- Edition des informations.
- Desactivation d'une entreprise.

### Contacts
- Historique global des acces contacts.

### Import CV
- Upload d'un fichier PDF/DOC/DOCX via `multipart/form-data` (`cvFile`).

### Mot de passe admin
- Formulaire de changement de mot de passe (`/admin/password`).

## Qualite et DX
- UI construite avec Tailwind CSS v4.
- Gestion des etats `loading` / `error` / `success` sur les pages principales.
- Parsing tolerant des reponses backend (`array`, `data`, `items`, `results`) sur les listes.

## Deployment (frontend)
1. Builder : `npm run build`
2. Deployer le dossier `dist/` sur ton hebergeur (Vercel, Netlify, etc.)
3. Configurer `VITE_API_URL` dans les variables d'environnement de la plateforme.

## Depot GitHub
Repo : `https://github.com/Junior-Adjiey/jeams-admin.git`

## Auteur
Projet realise par Junior-Adjiey.
