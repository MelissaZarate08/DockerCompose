# Microservicios con Docker Compose — Melissa

**Proyecto:** Microservicios didáctico con Docker Compose  
**Autor:** Melissa Zarate  
**Repositorio:** https://github.com/MelissaZarate08/DockerCompose.git

---

## Resumen
Este proyecto implementa una arquitectura didáctica de microservicios (frontend, backend y base de datos) orquestada con Docker Compose. Está pensado para prácticas y demostraciones de contenedores, redes internas, volúmenes persistentes y dependencias entre servicios.

- **Frontend**: HTML estático + JS servido por un pequeño servidor Node (puerto `80`). Consume la API REST del backend.
- **Backend**: API REST en Node.js (Express) que realiza operaciones CRUD contra MySQL (puerto `5000`). Incluye el endpoint especial `GET /zarate` que devuelve el nombre completo de la autora.
- **Base de datos**: MySQL con volumen nombrado para persistencia (`microservices-melissa_mysql_data`).

Los servicios se comunican por red interna de Docker usando los nombres de servicio (`mysql`, `backend`, `frontend`). `docker-compose.yml` incluye `depends_on` y healthchecks.

---

## Estructura del repositorio

microservices-melissa/
├─ frontend/
│ ├─ Dockerfile
│ ├─ package.json
│ ├─ server.js
│ └─ public/
│ ├─ index.html
│ └─ app.js
├─ backend/
│ ├─ Dockerfile
│ ├─ package.json
│ └─ src/
│ ├─ app.js
│ └─ db.js
├─ mysql/
│ └─ init.sql
├─ docker-compose.yml
├─ .env # NOTA: No subir al repo público
├─ .gitignore
└─ README.md
--- ## Variables de entorno (.env) Crea un archivo .env en la raíz. Ejemplo:
MYSQL_ROOT_PASSWORD=RootPassStrong123!
MYSQL_DATABASE=melissa_db
MYSQL_USER=melissa_user
MYSQL_PASSWORD=UserPassStrong123!

Asegúrate de que `.env` esté en `.gitignore`.

---

## Requisitos
- Docker
- Docker Compose (plugin v2 o `docker-compose`)

---

## Cómo levantar el entorno (en la EC2 o local)
Desde la raíz del proyecto (`~/microservices-melissa`):

# Asegúrate de tener .env con contraseñas correctas

# Construir imagenes y levantar servicios en segundo plano
docker compose up --build -d

# Verificar estado de servicios
docker compose ps

Accesos de prueba (desde tu máquina / navegador):

Frontend: http://98.87.219.234/ (puerto 80)

Backend: http://98.87.219.234:5000 (puerto 5000)

Endpoint especial: GET /zarate → http://98.87.219.234:5000/zarate
Comprobaciones y pruebas rápidas
# Health del backend
curl -sS http://localhost:5000/health

# Listar usuarios
curl -sS http://localhost:5000/users

# Crear usuario
curl -sS -X POST http://localhost:5000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Nombre","email":"email@example.com"}'

# Actualizar usuario
curl -sS -X PUT http://localhost:5000/users/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Nuevo","email":"nuevo@example.com"}'

# Eliminar usuario
curl -sS -X DELETE http://localhost:5000/users/1

Persistencia y respaldo

La base de datos utiliza un volumen nombrado microservices-melissa_mysql_data. Para verificar persistencia:

Crear un registro.

Parar el stack sin eliminar volúmenes:
docker compose down
docker compose up -d

Verificar que el registro persiste:
curl -sS http://localhost:5000/users

Para generar un respaldo SQL:
docker exec mysql_melissa sh -c 'exec mysqldump -u melissa_user -p"zarate123" melissa_db' > ~/melissa_db_backup.sql

Diagrama (Mermaid)
flowchart LR
  Browser --> Frontend[Frontend (Node static)]
  Frontend --> Backend[Backend (Express)]
  Backend --> MySQL[(MySQL - microservices-melissa_mysql_data)]
  subgraph network [app-network]
  end

Comandos útiles
docker compose ps
docker compose logs -f backend
docker compose logs -f frontend
docker volume ls
docker volume inspect microservices-melissa_mysql_data
docker exec -it mysql_melissa mysql -u melissa_user -pUserPassStrong123! -e "USE melissa_db; SELECT * FROM users;"

