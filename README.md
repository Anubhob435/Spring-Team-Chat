# Chat App (Spring Boot)

This project is a Spring Boot chat application with:
- User auth data in PostgreSQL
- Chat updates in MongoDB
- Static frontend files served from `src/main/resources/static`

## Prerequisites

- Java 21
- Maven (or use your IDE build integration)
- PostgreSQL database
- MongoDB database

## Configuration

The app reads configuration from environment variables:

- `SPRING_DATASOURCE_URL`
- `SPRING_DATASOURCE_USERNAME`
- `SPRING_DATASOURCE_PASSWORD`
- `SPRING_DATA_MONGODB_URI`
- Optional: `SPRING_JPA_HIBERNATE_DDL_AUTO` (default: `update`)
- Optional: `SPRING_JPA_SHOW_SQL` (default: `false`)
- Optional: `PORT` (default: `9090`)

## Run Locally

```powershell
$env:SPRING_DATASOURCE_URL="jdbc:postgresql://<host>:5432/<db>?sslmode=require"
$env:SPRING_DATASOURCE_USERNAME="<user>"
$env:SPRING_DATASOURCE_PASSWORD="<password>"
$env:SPRING_DATA_MONGODB_URI="mongodb+srv://<user>:<password>@<cluster>/<db>"

mvn spring-boot:run
```

Open:
- `http://localhost:9090/login.html`

## Deploy on Render

This repository includes `render.yaml` for blueprint deploy.

### Option 1: Blueprint Deploy (recommended)

1. Push this repo to GitHub.
2. In Render, choose **New +** -> **Blueprint**.
3. Select the repo.
4. Fill secret env vars when prompted:
   - `SPRING_DATASOURCE_URL`
   - `SPRING_DATASOURCE_USERNAME`
   - `SPRING_DATASOURCE_PASSWORD`
   - `SPRING_DATA_MONGODB_URI`
5. Deploy.

### Option 2: Manual Web Service

- Runtime: Java
- Build command: `mvn clean package -DskipTests`
- Start command: `java -jar target/chatapp-0.0.1-SNAPSHOT.jar --server.port=$PORT`

Set the same environment variables in the Render dashboard.

## Notes

- `spring.jpa.open-in-view` is disabled to avoid runtime warning noise.
- If you rotate database credentials, update them in your local env and Render env vars.

