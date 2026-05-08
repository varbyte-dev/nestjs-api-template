# NestJS API Template

![NestJS](https://img.shields.io/badge/NestJS-10.x-E0234E?style=flat&logo=nestjs)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat&logo=typescript)
![TypeORM](https://img.shields.io/badge/TypeORM-0.3.x-FE0902?style=flat)
![License](https://img.shields.io/badge/License-MIT-green?style=flat)

Boilerplate de producción para construir APIs REST en NestJS. Incluye autenticación JWT, ORM con TypeORM, rate limiting, documentación Swagger interactiva, respuestas estandarizadas y Docker listo para desplegar.

---

## Características

- 🔐 **Autenticación JWT** — Access + refresh tokens con rotación automática
- 🗄️ **ORM con TypeORM + SQLite** — Fácil de cambiar a PostgreSQL o MySQL
- 🌐 **NestJS Framework** — Con middlewares de CORS, Logger y Rate Limiting
- 📦 **Respuestas JSON estandarizadas** — Estructura `{success, data, request_id}` consistente
- 🚦 **Rate limiting** — Protección anti brute-force en endpoints de auth
- 📚 **Swagger UI interactivo** — Documentación OpenAPI auto-generada
- 📄 **Paginación genérica** — Helpers listos para usar en cualquier recurso
- ⚡ **Hot-reload** — Desarrollo con recarga automática
- 🐳 **Docker** — Multi-stage build optimizado para producción
- 🛡️ **Graceful shutdown** — Cierre limpio del servidor ante señales del SO
- 📝 **Logging estructurado** — Con Winston para logs JSON
- 🐶 **Husky + Commitlint** — Git hooks para convenciones de commits
- 🎨 **Prettier + ESLint** — Formateo y linting automático
- ✅ **Tests unitarios y e2e** — Cobertura completa

---

## Requisitos

| Herramienta | Versión mínima | Notas |
|---|---|---|
| Node.js | 18.x+ | [nodejs.org](https://nodejs.org/) |
| npm | 9.x+ | Incluido con Node.js |
| Docker | 20.10+ | Opcional, para despliegue con contenedores |

---

## Inicio rápido

```bash
# 1. Clonar el repositorio
git clone https://github.com/tu-usuario/nestjs-api-template.git
cd nestjs-api-template

# 2. Instalar dependencias
npm install

# 3. Copiar las variables de entorno
cp .env.example .env

# 4. Ejecutar en modo desarrollo
npm run start:dev
```

La API estará disponible en `http://localhost:3000`.  
La documentación interactiva estará en `http://localhost:3000/docs`.

---

## Variables de entorno

Copia `.env.example` a `.env` y ajusta los valores según tu entorno.

| Variable | Descripción | Default |
|---|---|---|
| `APP_PORT` | Puerto en el que escucha la API | `3000` |
| `APP_ENV` | Entorno de ejecución (`development` \| `production`) | `development` |
| `DB_PATH` | Ruta al archivo de base de datos SQLite | `./data.db` |
| `JWT_SECRET` | Clave secreta para firmar los tokens JWT | *(requerido)* |
| `JWT_ACCESS_EXPIRY` | Duración del access token | `15m` |
| `JWT_REFRESH_EXPIRY` | Duración del refresh token | `7d` |
| `CORS_ORIGINS` | Orígenes permitidos (separados por coma o `*`) | `*` |
| `LOG_LEVEL` | Nivel de log (`debug` \| `info` \| `warn` \| `error`) | `info` |
| `RATE_LIMIT_ENABLED` | Activa el rate limiting | `true` |
| `THROTTLE_TTL` | Time to live para rate limit (ms) | `60000` |
| `THROTTLE_LIMIT` | Límite de requests por TTL | `100` |
| `SWAGGER_ENABLED` | Sirve la UI de Swagger en `/docs` | `true` |

> ⚠️ **Importante:** Cambia `JWT_SECRET` por un valor seguro en producción (mínimo 32 caracteres). Considera poner `SWAGGER_ENABLED=false` en producción para no exponer la documentación.

---

## Estructura del proyecto

```
nestjs-api-template/
├── src/
│   ├── auth/                    # Módulo de autenticación
│   │   ├── dto/                 # DTOs para requests/responses
│   │   ├── entities/            # Entidades TypeORM
│   │   ├── strategies/        # Estrategias Passport
│   │   ├── auth.controller.ts
│   │   ├── auth.module.ts
│   │   └── auth.service.ts
│   ├── users/                   # Módulo de usuarios
│   │   ├── dto/
│   │   ├── entities/
│   │   ├── users.controller.ts
│   │   ├── users.module.ts
│   │   └── users.service.ts
│   ├── health/                  # Health checks
│   │   ├── health.controller.ts
│   │   └── health.module.ts
│   ├── common/                  # Código compartido
│   │   ├── decorators/          # Decoradores personalizados
│   │   ├── dto/                 # DTOs comunes
│   │   ├── guards/              # Guards de autorización
│   │   ├── interceptors/        # Interceptors
│   │   ├── interfaces/          # Interfaces
│   │   └── middleware/          # Middlewares
│   ├── config/                  # Configuración
│   │   ├── app.config.ts
│   │   ├── database.config.ts
│   │   └── jwt.config.ts
│   ├── database/                # Configuración de base de datos
│   │   ├── database.module.ts
│   │   └── data-source.ts
│   ├── logger/                  # Configuración de logging
│   │   └── logger.module.ts
│   ├── app.module.ts            # Módulo principal
│   └── main.ts                  # Punto de entrada
├── test/                        # Tests
├── .env.example                 # Plantilla de variables de entorno
├── .eslintrc.js                 # Configuración ESLint
├── .gitignore
├── package.json
├── README.md
└── tsconfig.json
```

---

## Endpoints

| Método | Ruta | Auth | Descripción |
|---|---|---|---|
| `GET` | `/health` | ❌ Público | Estado del servicio |
| `GET` | `/docs` | ❌ Público | Swagger UI (desactivar en producción) |
| `POST` | `/api/v1/auth/register` | ❌ Público | Registra un nuevo usuario |
| `POST` | `/api/v1/auth/login` | ❌ Público | Inicia sesión y devuelve tokens JWT |
| `POST` | `/api/v1/auth/refresh` | ❌ Público | Renueva el access token con el refresh token |
| `POST` | `/api/v1/auth/logout` | ❌ Público | Invalida el refresh token |
| `GET` | `/api/v1/users/me` | ✅ Bearer token | Perfil del usuario autenticado |

---

## Rate limiting

El rate limiting está configurado globalmente usando `@nestjs/throttler`:

- **TTL**: 60 segundos
- **Límite**: 100 requests por TTL
- Configurable vía `THROTTLE_TTL` y `THROTTLE_LIMIT`

---

## Formato de respuesta

Todas las respuestas siguen la misma estructura JSON.

### Éxito

```json
{
  "success": true,
  "data": { "id": 1, "name": "John Doe", "email": "john@example.com" },
  "request_id": "550e8400-e29b-41d4-a716-446655440000"
}
```

### Error

```json
{
  "success": false,
  "error": {
    "code": "UNAUTHORIZED",
    "message": "Invalid credentials"
  },
  "request_id": "550e8400-e29b-41d4-a716-446655440000"
}
```

### Paginación

```json
{
  "success": true,
  "data": [
    { "id": 1, "title": "First post" },
    { "id": 2, "title": "Second post" }
  ],
  "meta": {
    "page": 1,
    "per_page": 20,
    "total": 100,
    "total_pages": 5
  },
  "request_id": "550e8400-e29b-41d4-a716-446655440000"
}
```

---

## Documentación Swagger

La documentación OpenAPI se genera automáticamente y está disponible en:
- **Swagger UI**: `http://localhost:3000/docs`
- **JSON**: `http://localhost:3000/docs-json`
- **YAML**: `http://localhost:3000/docs-yaml`

Para probar endpoints protegidos, haz click en **Authorize** e ingresa tu access token con el formato `Bearer <token>`.

> Recomendación: usa `SWAGGER_ENABLED=false` en producción para no exponer la documentación de tu API.

---

## Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm run start` | Ejecuta la app en modo producción |
| `npm run start:dev` | Ejecuta con hot-reload en desarrollo |
| `npm run start:debug` | Ejecuta con debugger activado |
| `npm run build` | Compila el proyecto |
| `npm run test` | Ejecuta todos los tests |
| `npm run test:cov` | Ejecuta tests con cobertura |
| `npm run lint` | Ejecuta ESLint |
| `npm run migration:generate` | Genera una nueva migración |
| `npm run migration:run` | Ejecuta migraciones pendientes |
| `npm run migration:revert` | Revierte la última migración |

---

## Docker

```bash
# Construir y levantar el servicio
docker-compose up -d --build

# Detener y eliminar los contenedores
docker-compose down

# Ver logs
docker-compose logs -f
```

---

## Agregar un nuevo recurso

A continuación se muestra cómo agregar un recurso `Post` de forma consistente con la arquitectura del proyecto.

### 1. Crear la entidad

```typescript
// src/posts/entities/post.entity.ts
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { User } from '../../users/entities/user.entity';

@Entity('posts')
export class Post {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column({ nullable: true })
  content: string;

  @Column({ name: 'user_id' })
  userId: number;

  @ManyToOne(() => User, user => user.id)
  @JoinColumn({ name: 'user_id' })
  user: User;
}
```

### 2. Crear los DTOs

```typescript
// src/posts/dto/create-post.dto.ts
import { IsString, IsNotEmpty, IsOptional, MinLength } from 'class-validator';

export class CreatePostDto {
  @IsNotEmpty()
  @IsString()
  @MinLength(3)
  title: string;

  @IsOptional()
  @IsString()
  content?: string;
}
```

### 3. Crear el servicio

```typescript
// src/posts/posts.service.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Post } from './entities/post.entity';
import { CreatePostDto } from './dto/create-post.dto';
import { User } from '../users/entities/user.entity';

@Injectable()
export class PostsService {
  constructor(
    @InjectRepository(Post)
    private readonly postRepository: Repository<Post>,
  ) {}

  async create(createPostDto: CreatePostDto, user: User): Promise<Post> {
    const post = this.postRepository.create({
      ...createPostDto,
      userId: user.id,
    });
    return this.postRepository.save(post);
  }

  async findAll(userId: number): Promise<Post[]> {
    return this.postRepository.find({
      where: { userId },
    });
  }
}
```

### 4. Crear el controlador

```typescript
// src/posts/posts.controller.ts
import { Controller, Get, Post, Body } from '@nestjs/common';
import { PostsService } from './posts.service';
import { CreatePostDto } from './dto/create-post.dto';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { User } from '../users/entities/user.entity';

@Controller('posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @Get()
  async findAll(@CurrentUser() user: User) {
    return this.postsService.findAll(user.id);
  }

  @Post()
  async create(@Body() createPostDto: CreatePostDto, @CurrentUser() user: User) {
    return this.postsService.create(createPostDto, user);
  }
}
```

### 5. Crear el módulo

```typescript
// src/posts/posts.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PostsService } from './posts.service';
import { PostsController } from './posts.controller';
import { Post } from './entities/post.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Post])],
  controllers: [PostsController],
  providers: [PostsService],
})
export class PostsModule {}
```

### 6. Registrar el módulo

En `src/app.module.ts`:

```typescript
import { PostsModule } from './posts/posts.module';

@Module({
  imports: [
    // ... otros módulos
    PostsModule,
  ],
})
export class AppModule {}
```

---

## Licencia

Este proyecto está bajo la licencia **MIT**. Consulta el archivo [LICENSE](LICENSE) para más detalles.
