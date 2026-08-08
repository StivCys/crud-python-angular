# ERP/CRM — Bootstrap (Django + Angular)

Projeto fullstack local para aprendizado e portfólio.

Arquitetura separada: backend Django REST Framework, frontend Angular, infraestrutura MySQL e Redis via Docker Compose.

## Stack

| Camada         | Tecnologia                                          |
| -------------- | --------------------------------------------------- |
| Backend        | Python 3, Django 5.2, Django REST Framework         |
| Frontend       | Angular 19, TypeScript, Router, HttpClient, Signals |
| Banco de dados | MySQL 8.4 (Docker)                                  |
| Cache          | Redis 7.4 (Docker)                                  |

## Requisitos

- Python 3.10+
- Node.js 18.19+ / 20.11+
- Angular CLI 19 (`npm install -g @angular/cli@19`)
- Docker + Docker Compose

## Estrutura

```text
crud-python/
├── backend/
│   ├── venv/
│   ├── manage.py
│   ├── requirements.txt
│   ├── config/          # projeto Django (settings, urls)
│   └── core/            # app base (endpoint health)
├── frontend/
│   └── angular-app/     # aplicação Angular
├── docker-compose.yml   # MySQL + Redis
├── .env.example
└── README.md
```

## Instalação

### 1. Backend

```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

### 2. Infraestrutura (Docker)

Na raiz do projeto:

```bash
cp .env.example .env
# edite .env e troque as senhas
docker compose up -d
```

Verifique que os serviços estão saudáveis:

```bash
docker compose ps
```

### 3. Configuração do Django

```bash
cd backend
source venv/bin/activate
python manage.py migrate
```

### 4. Frontend

```bash
cd frontend/angular-app
npm install
```

## Execução

### Django

```bash
cd backend
source venv/bin/activate
python manage.py runserver
```

API disponível em `http://localhost:8000`.

### Angular

```bash
cd frontend/angular-app
ng serve
```

Aplicação disponível em `http://localhost:4200`.

A página inicial consulta `GET /api/health/` e exibe `{"status": "ok"}`.

## Endpoint de Health

```bash
curl http://localhost:8000/api/health/
```

Resposta:

```json
{ "status": "ok" }
```

## Fluxo

```text
Angular (localhost:4200)
   │  GET /api/health/
   ▼
Django + DRF (localhost:8000)
   ├── MySQL (container, porta 3306)
   └── Redis (container, porta 6379, cache)
```

## Configuração por ambiente

Todas as credenciais vêm de variáveis de ambiente (`.env` na raiz). Veja `.env.example` para as variáveis disponíveis.

- Django: `DJANGO_SECRET_KEY`, `DJANGO_DEBUG`, `DJANGO_ALLOWED_HOSTS`
- MySQL: `MYSQL_DATABASE`, `MYSQL_USER`, `MYSQL_PASSWORD`, `MYSQL_ROOT_PASSWORD`, `MYSQL_HOST`, `MYSQL_PORT`
- Redis: `REDIS_PORT`

A URL da API no Angular é configurada em `frontend/angular-app/src/app/environments/environment.ts`.

## Notas

- Backend e frontend executam localmente (fora do Docker) nesta etapa, priorizando simplicidade no desenvolvimento.
- Redis está configurado como cache padrão do Django (`CACHES`), pronto para uso futuro com Celery.
- `core/` é o app base; apps de negócio (clientes, produtos etc.) serão adicionados em etapas futuras.
- Containerização do backend/frontend, autenticação, CRUDs e Celery ficam para as próximas etapas.

## Problemas comuns

- **Porta 3306 em uso**: altere `MYSQL_PORT` no `.env` e rode `docker compose up -d` novamente.
- **First boot do MySQL lento**: o healthcheck demora alguns minutos na primeira inicialização. Aguarde `docker compose ps` mostrar `healthy`.
- **CORS**: `http://localhost:4200` já está liberado em `CORS_ALLOWED_ORIGINS`.
  </write_to_file>

<task_progress>

- [x] Re-testar Redis após mudança
- [x] Criar README.md
- [ ] Verificação final (git status, .env não versionado, estrutura completa)
      </task_progress>
      </｜｜DSML｜｜>
