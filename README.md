# EMS Project (Spring Boot + React)

## Backend
- Java 17, Spring Boot 3.3, Spring Data JPA (Hibernate), MySQL 8
- Run:
  ```bash
  cd backend
  mvn spring-boot:run
  ```
- Configure DB in `src/main/resources/application.properties` (username/password).

## Frontend
- React (Create React App via react-scripts)
- Run:
  ```bash
  cd frontend
  npm install
  npm start
  ```
- App opens on http://localhost:3000 and calls backend on http://localhost:8080/api

