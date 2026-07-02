# Quick Start Guide for AI Talent Acquisition System

## What's Wrong?
You can't run this project with just `javac AiTalentAcquisitionApplication.java` - that's for simple single-file Java programs!
Spring Boot projects have **hundreds of dependencies** (libraries like Spring Boot, Spring Security, MySQL connector, etc.), so we need to use Maven to manage them!

## Step 1: Install Java 17
First, make sure Java 17 is installed:
1. Download from: https://adoptium.net/temurin/releases/?version=17
2. Install it
3. Set `JAVA_HOME` environment variable to point to your Java 17 installation directory
4. Verify by running: `java -version` in a terminal (should say 17.x.x)

## Step 2: Use the Maven Wrapper
I added `mvnw.cmd` to the project! This lets you use Maven without installing it!

### To Build the Project:
Open a terminal in `c:\AI Aquisition\` and run:
```powershell
mvnw.cmd clean install -DskipTests
```

### To Run the Backend:
```powershell
mvnw.cmd spring-boot:run
```
This will start the backend on http://localhost:8080

## Step 3: Set Up MySQL
1. Install MySQL 8.0 or higher
2. Create a database (or let Spring Boot create it for you)
3. Update your database credentials in `src/main/resources/application.properties`

## Step 4: Run the Frontend
1. Open a new terminal in `c:\AI Aquisition\frontend`
2. Install dependencies:
   ```powershell
   npm install
   ```
3. Start the frontend:
   ```powershell
   npm run dev
   ```
This will start the frontend on http://localhost:5173

## Important Notes:
- **DO NOT** use `javac` to compile individual files! Always use Maven!
- Use `mvnw.cmd` (not `mvn`) if you don't have Maven installed!
