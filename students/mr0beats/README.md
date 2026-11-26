# DevOps Status Page

Це індивідуальний проєкт для курсу DevOps. Застосунок на Node.js перевіряє доступність популярних вебсайтів і виводить результат.

## Технології
- **Код:** Node.js (Express, Axios)
- **Контейнеризація:** Docker, оптимізований `node:20-alpine`
- **Інфраструктура (IaC):** Terraform (AWS EC2, Security Group)
- **CI/CD:** GitHub Actions

## Локальний запуск
1. Клонувати репозиторій.
2. Перейти в папку `app/`.
3. Виконати `docker build -t status-page .`
4. Запустити `docker run -p 3000:3000 status-page`
5. Відкрити `http://localhost:3000`

## Деплой (CI/CD)
Процес повністю автоматизований. При пуші в репозиторій:
1. GitHub Actions збирає Docker-образ і пушить його в Docker Hub.
2. Terraform автоматично створює AWS EC2 інстанс і відкриває порти.
3. Pipeline підключається до EC2 через SSH і запускає контейнер через `docker-compose`.

## Змінні середовища (Secrets)
Для коректної роботи GitHub Actions необхідні такі Secrets:
- `DOCKER_USERNAME` / `DOCKER_PASSWORD`
- `AWS_ACCESS_KEY_ID` / `AWS_SECRET_ACCESS_KEY`
- `EC2_SSH_KEY_B64` (приватний ключ для підключення до сервера)
