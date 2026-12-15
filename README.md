# AI Job Tracker

Track every job application in one place, and let AI tell you how well each job fits your CV.

![Board](docs/screenshots/board.png)

## The problem

A job search quickly turns into a mess: dozens of applications, links to job ads that get taken down, notes scattered over chats and documents, and no clear picture of where you stand. On top of that, every ad asks for something slightly different, so it is hard to know which jobs are worth your time and what to emphasise in your CV.

## How AI Job Tracker helps

- **One board for all applications.** Every application sits in a column (Wishlist, Applied, Interview, Offer, Rejected). Drag a card to the next stage as things move on.
- **Everything about a job in one place.** Company, position, link to the ad, the full job description, and your own notes.
- **AI reads the job ad for you.** You get a short summary, the key requirements, the responsibilities and anything worth noting.
- **AI compares the job with your CV.** You see a match score, which skills you already have, which are missing, and what to highlight in your CV for this job.
- **AI prepares you for the interview.** It generates likely interview questions based on the ad.
- **A dashboard of your progress.** How many applications you sent, how many are in progress, how many interviews and offers.

## How it works

### 1. Sign up and upload your CV

Create an account with email and password, or sign in with Google or GitHub. Then open the **CV** page and upload your CV as a PDF (up to 5 MB). Click **Analyse** and the AI shows a summary, your detected skills and your experience highlights. It uses this later to match you with job ads.

![CV page](docs/screenshots/cv.png)

### 2. Add applications to the board

On the **Board**, click **Add application**, enter the company, position and a link to the ad, and choose Wishlist or Applied. Drag cards between columns as your search moves forward.

![Board](docs/screenshots/board.png)

### 3. Open an application and paste the job description

Click a card to open it. Edit the details, paste the full job description (the AI uses this text), and add notes: contacts, salary range, follow-up dates. Notes are saved as soon as you add or delete them. Other changes are saved with **Save changes**.

### 4. Let the AI help

On the same page, the **AI assistant** has three blocks. Each one has a **Generate** button.

- **Job ad analysis:** what the role is really about and what they expect.

  ![Job ad analysis](docs/screenshots/job-ad-analysis.png)

- **Skills match:** your CV compared with the job. It shows a match percentage, the skills you have and the ones you are missing.

  ![Skills match](docs/screenshots/skills-match.png)

- **Likely interview questions:** questions to prepare for, grouped as technical, experience and general.

### 5. Follow your progress

The **Dashboard** shows your numbers at a glance: total applications, how many are in progress (Applied and Interview), interviews and offers, plus a chart by status.

![Dashboard](docs/screenshots/dashboard.png)

## Good to know

- Only PDF CVs are supported. Scanned images without text can't be analysed.
- The job ad analysis and the interview questions are not saved. If you reload the page, click **Generate** again. The skills match and the CV analysis are saved.
- The AI needs a saved job description. Without it, **Generate** is disabled.
- Dark mode is in the sidebar.

## Run it yourself

### What you need

- [Docker](https://www.docker.com/) with Docker Compose
- [Node.js](https://nodejs.org/) (current LTS) and npm
- A [Google Gemini API key](https://aistudio.google.com/apikey) for the AI features
- Optional: Google and GitHub OAuth apps, only if you want the "Sign in with Google / GitHub" buttons

### 1. Start the backend

The backend, the PostgreSQL database and the file storage for CVs (SeaweedFS) run together in Docker.

Create the file `backend/.env`:

```
POSTGRES_DB=jobtrail
POSTGRES_USER=postgres
POSTGRES_PASSWORD=choose-a-password
SERVER_PORT=8080
JWT_SECRET=a-random-secret-of-at-least-32-characters
GEMINI_API_KEY=your-gemini-api-key
GOOGLE_CLIENT=
GOOGLE_SECRET=
GITHUB_CLIENT=
GITHUB_SECRET=
```

Fill `GOOGLE_*` and `GITHUB_*` with your OAuth credentials, or put any placeholder text there if you only use email and password. Then run:

```
cd backend
docker compose up --build
```

The API is now at `http://localhost:8080`. The database schema is created automatically.

### 2. Start the frontend

Copy `frontend/.env.example` to `frontend/.env` and fill it in:

```
VITE_API_URL=http://localhost:8080
VITE_GOOGLE_CLIENT_ID=
VITE_GITHUB_CLIENT_ID=
```

Leave the two client IDs empty if you don't use Google or GitHub sign-in. Then run:

```
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`, create an account, and follow the steps above.

## Tech stack

- **Backend:** Java 25, Spring Boot, Spring Security with JWT, Spring Data JPA
- **Database:** PostgreSQL with Flyway migrations
- **AI:** Spring AI with Google Gemini
- **Frontend:** React, TypeScript, Tailwind, dnd-kit
- **Testing:** JUnit 5, Mockito, Testcontainers
- **DevOps:** Docker, Docker Compose, GitHub Actions

## Project structure

- `backend/`: Spring Boot application
- `frontend/`: React application
- `docs/`: design, decisions and progress notes
