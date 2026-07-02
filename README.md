# AI-Powered Talent Acquisition & Resume Screening System

A full-stack web application for talent acquisition and AI-driven resume screening, built with Java Spring Boot, React, and MySQL. Perfect for final-year Computer Science projects!

## Features

### Admin Features
- ✅ Secure login/logout with JWT authentication
- 📊 Dashboard with hiring statistics (total jobs, candidates, applications, shortlisted, rejected)
- 📝 Create, update, delete job postings
- 👥 View all job applications
- 🤖 AI-powered resume screening
- 📈 Calculate candidate suitability score (0-100)
- 🟢 Highlight matched/missing skills
- 📋 Recommend shortlist/hold/reject
- 🏷️ Update application status (PENDING → SHORTLISTED/REJECTED)

### Candidate Features
- ✅ Register and login
- 📝 Create and edit profile
- 📄 Upload resume (PDF/DOCX supported)
- 📥 Browse and apply for active jobs
- 📊 Track application status
- 🔍 View matched skills and score

### Tech Stack
**Backend:**
- Java 21
- Spring Boot 3.3.0
- Spring Security + JWT
- Spring Data JPA + Hibernate
- MySQL 8.0+
- Maven

**Frontend:**
- React 18
- Vite (build tool)
- React Router
- Axios (HTTP client)
- Chart.js (for stats visualization)

**Other Tools:**
- Apache PDFBox (PDF text extraction)
- Apache POI (DOCX text extraction)

## Installation & Setup

### Prerequisites
- Java 21 or higher
- Maven 3.6+
- Node.js 18+ and npm
- MySQL 8.0+

### Backend Setup
1. **Clone the repository**
   ```bash
   cd ai-talent-acquisition
   ```

2. **Configure MySQL**
   - Create a database named `ai_talent_acquisition` (or use the one auto-created by the app)
   - Update `src/main/resources/application.properties` with your MySQL credentials:
     ```properties
     spring.datasource.url=jdbc:mysql://localhost:3306/ai_talent_acquisition?createDatabaseIfNotExist=true&useSSL=false&serverTimezone=UTC
     spring.datasource.username=root
     spring.datasource.password=your_password
     ```

3. **Run the backend**
   ```bash
   mvn spring-boot:run
   ```
   The backend will start on `http://localhost:8080`

### Frontend Setup
1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   The frontend will be available at `http://localhost:5173`

## Project Structure

```
ai-talent-acquisition/
├── src/
│   └── main/
│       ├── java/com/ai/aquisition/
│       │   ├── entity/              # JPA entities
│       │   ├── repository/          # Spring Data JPA repositories
│       │   ├── service/             # Business logic
│       │   ├── controller/          # REST controllers
│       │   ├── dto/                 # Data transfer objects
│       │   ├── config/              # Security & config
│       │   └── util/                # Utility classes (JWT)
│       └── resources/
│           └── application.properties
├── frontend/
│   ├── src/
│   │   ├── components/              # React components
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
├── schema.sql
├── pom.xml
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login and get JWT token

### Jobs
- `GET /api/jobs` - Get all jobs
- `GET /api/jobs/active` - Get active jobs
- `GET /api/jobs/{id}` - Get job by ID
- `POST /api/jobs` - Create job (Admin)
- `PUT /api/jobs/{id}` - Update job (Admin)
- `DELETE /api/jobs/{id}` - Delete job (Admin)

### Applications
- `GET /api/applications` - Get all applications (Admin)
- `GET /api/applications/candidate/{id}` - Get candidate's applications
- `GET /api/applications/job/{id}` - Get applications for a job
- `POST /api/applications/apply` - Apply for a job
- `PUT /api/applications/{id}/status` - Update application status (Admin)

### Screening
- `POST /api/screening/application/{id}` - Screen a resume and calculate score
- `GET /api/screening/application/{id}` - Get screening result

### Resumes
- `POST /api/resumes/upload/{candidateId}` - Upload resume
- `GET /api/resumes/candidate/{candidateId}` - Get candidate's resume

### Dashboard
- `GET /api/dashboard/stats` - Get dashboard statistics

## How It Works (AI Screening)

1. **Text Extraction**: The system uses Apache PDFBox for PDFs and Apache POI for DOCX files to extract raw text from uploaded resumes.
2. **Skill Matching**: It compares the extracted text (and candidate's profile skills) against the job's required skills.
3. **Score Calculation**:
   - Base score is calculated based on percentage of matched skills
   - Bonus points if candidate meets or exceeds minimum experience requirement
   - Penalty if candidate has less experience than required
4. **Recommendation**:
   - Score ≥ 70: Recommend SHORTLIST
   - Score 40-69: Recommend HOLD
   - Score < 40: Recommend REJECT
5. **Visualization**: Matched and missing skills are highlighted in the dashboard.

## Usage Instructions

1. **Start the application** (follow Installation steps above)
2. **Register an account**:
   - Go to `http://localhost:5173/register`
   - Create an Admin account first to post jobs
   - Create a Candidate account to apply for jobs
3. **Admin workflow**:
   - Login as Admin
   - Go to "Jobs" and create a new job posting
   - View applications in Dashboard
   - Click "Screen" to run AI screening on an application
   - Update status to Shortlist or Reject
4. **Candidate workflow**:
   - Login as Candidate
   - Complete your profile and upload a resume
   - Browse active jobs and apply
   - Track your application status in the dashboard

## Contributing

Feel free to fork this repository and submit pull requests! For major changes, please open an issue first.

## License

MIT License - feel free to use this project for educational purposes!
