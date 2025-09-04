# MERN Screen Recorder Web App 🎬

A full-stack **screen recording web application** built with **React (frontend)**, **Node.js + Express (backend)**, and **SQL database** for metadata.  
This app allows users to record their browser tab (with optional microphone audio), preview, download, and upload recordings to the backend.  

---

## **Table of Contents**
1. [Project Overview](#project-overview)  
2. [Features](#features)  
3. [Project Structure](#project-structure)  
4. [Frontend Setup](#frontend-setup)  
5. [Backend Setup](#backend-setup)  
6. [Database Setup](#database-setup)  
7. [Deployment](#deployment)  
8. [Git & GitHub Setup](#git--github-setup)  
9. [Usage Instructions](#usage-instructions)  
10. [Known Limitations](#known-limitations)  
11. [License](#license)  

---

## **Project Overview**

This project is a **MERN stack screen recorder**:  
- **Frontend (React)**: Records current browser tab using `navigator.mediaDevices.getDisplayMedia` + `MediaRecorder`. Provides Start/Stop, live timer, preview, download, and upload functionality.  
- **Backend (Node + Express)**: Receives uploaded recordings, stores metadata in SQL, and provides API endpoints for listing, fetching, and deleting recordings.  
- **Database (SQL)**: Stores filename, size, creation date, and Cloud/Local URL.  

---

## **Features**

### Recording
- Record the **current browser tab** (Chrome recommended)  
- Capture **video + mic audio**  
- Start / Stop buttons  
- Live timer (max 3 minutes per recording)  

### Playback & Download
- Preview after stopping recording  
- Download recorded video  

### Upload & Backend
- Upload recording to **Node/Express API**  
- Display **success / failure message**  
- Store metadata in SQL database  
- Store file in **Cloud storage** (e.g., Cloudinary)  

### Recordings List
- List uploaded recordings  
- Display: **Title, Size, Created Date**  
- Inline play option  

---

## **Project Structure**

project/
├─ backend/
│ ├─ index.js # Node + Express server
│ ├─ package.json
│ └─ temp/ # Temporary folder for recordings
├─ frontend/
│ ├─ src/
│ │ ├─ api.js
│ │ ├─ components/
│ │ │ ├─ Recorder.jsx
│ │ │ └─ RecordingList.jsx
│ │ ├─ App.js
│ │ └─ styles.css
│ ├─ package.json
├─ .gitignore
└─ README.md


# Start frontend
npm start


Opens at http://localhost:3000

Supports screen + mic recording with preview, download, and upload.

# Backend Setup
1. Install dependencies
cd backend
npm install