# NestJS Blog — Clean Architecture + CQRS

API REST de blog construite avec NestJS, Clean Architecture et le pattern CQRS.

## Stack technique

- **NestJS** — framework
- **CQRS** via `@nestjs/cqrs` — séparation commandes/requêtes
- **TypeORM** + **PostgreSQL** — persistance
- **JWT** + **Passport** — authentification
- **bcrypt** — hachage des mots de passe
- **class-validator** — validation des DTOs

## Architecture

```
src/
├── domain/                    # Logique métier pure (aucune dépendance framework)
│   ├── entities/              # User, Post, Comment
│   ├── value-objects/         # Email, Password, Slug
│   └── ports/                 # Interfaces (UserRepository, PostRepository, TokenService...)
│
├── application/               # Cas d'usage (CQRS)
│   ├── commands/              # RegisterCommand, CreatePostCommand...
│   ├── queries/               # ListPostsQuery, GetPostQuery...
│   ├── handlers/
│   │   ├── commands/          # RegisterHandler, CreatePostHandler...
│   │   └── queries/           # ListPostsHandler, GetPostHandler...
│   └── dtos/                  # RegisterDto, CreatePostDto...
│
├── adapters/                  # Implémentations des ports
│   ├── controllers/           # AuthController, PostsController, CommentsController
│   ├── repositories/          # UserRepository, PostRepository, CommentRepository (TypeORM)
│   └── security/              # JwtStrategy, JwtAuthGuard, JwtTokenService
│
└── infrastructure/
    └── database/
        ├── entities/          # ORM entities (TypeORM)
        ├── mappers/           # Conversion Domain ↔ ORM
        └── database.module.ts
```

## Installation

```bash
# Copier la configuration
cp .env.example .env

# Installer les dépendances
npm install

# Démarrer en mode développement
npm run start:dev
```

## Variables d'environnement (.env)

```
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_NAME=nestjs_blog
JWT_SECRET=your-super-secret-key
JWT_EXPIRES_IN=7d
```

## Endpoints API

### Auth
| Méthode | Route           | Description          |
|---------|-----------------|----------------------|
| POST    | /api/auth/register | Inscription        |
| POST    | /api/auth/login    | Connexion          |

### Posts
| Méthode | Route                  | Auth | Description             |
|---------|------------------------|------|-------------------------|
| GET     | /api/posts             | Non  | Liste paginée des posts |
| GET     | /api/posts/:slug       | Non  | Détail d'un post        |
| POST    | /api/posts             | Oui  | Créer un post           |
| PUT     | /api/posts/:id         | Oui  | Modifier un post        |
| PATCH   | /api/posts/:id/publish | Oui  | Publier un post         |
| DELETE  | /api/posts/:id         | Oui  | Supprimer un post       |

### Comments
| Méthode | Route                               | Auth | Description             |
|---------|-------------------------------------|------|-------------------------|
| POST    | /api/posts/:postId/comments         | Oui  | Commenter un post       |
| DELETE  | /api/posts/:postId/comments/:id     | Oui  | Supprimer un commentaire|

### Users
| Méthode | Route                       | Auth | Description        |
|---------|-----------------------------|------|--------------------|
| GET     | /api/users/:username/profile| Non  | Profil utilisateur |

## Exemples d'utilisation

### Inscription
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","username":"john","password":"Secret123"}'
```

### Créer un post (avec token)
```bash
curl -X POST http://localhost:3000/api/posts \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <TOKEN>" \
  -d '{"title":"Mon premier post","content":"Contenu du post avec au moins 10 caractères."}'
```

### Lister les posts
```bash
curl http://localhost:3000/api/posts?page=1&limit=10
```
