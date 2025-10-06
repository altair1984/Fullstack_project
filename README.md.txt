# 🚀 Fullstack Project — FastAPI + PostgreSQL + React + Docker

Полноценный фуллстек-проект с backend на **FastAPI**, frontend на **React (Vite)**, и базой данных **PostgreSQL**.  
Проект полностью контейнеризирован с помощью **Docker Compose** и включает автоматические миграции через **Alembic**.

---

## 🧩 Стек технологий

### Backend
- [FastAPI](https://fastapi.tiangolo.com/)
- [SQLAlchemy + Alembic](https://alembic.sqlalchemy.org/)
- [PostgreSQL](https://www.postgresql.org/)
- [Uvicorn](https://www.uvicorn.org/)
- [Pydantic](https://docs.pydantic.dev/)
- [python-multipart](https://pypi.org/project/python-multipart/)

### Frontend
- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [Axios](https://axios-http.com/)
- [Tailwind CSS](https://tailwindcss.com/)

### DevOps
- [Docker](https://www.docker.com/)
- [Docker Compose](https://docs.docker.com/compose/)
- [Alembic](https://alembic.sqlalchemy.org/)

---

## ⚙️ Запуск проекта

Убедись, что у тебя установлены:
- **Docker**  
- **Docker Compose**

Далее выполни в терминале (из корня проекта):

```bash
docker compose up --build
