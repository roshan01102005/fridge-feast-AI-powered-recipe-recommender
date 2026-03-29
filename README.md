# 🥗 fridge-feast

fridge-feast is an AI-powered recipe recommender that helps you find delicious meals based on the ingredients you already have in your fridge. Built with React, Vite.

## 🚀 Quick Start for Other Laptop

To run this project on another machine, follow these steps:

### 1. Install Required Software

You will need the following software installed on your laptop:

*   **Node.js (LTS version recommended)**: The runtime environment for JavaScript.
    *   [Download Node.js](https://nodejs.org/)
*   **Git**: For version control and cloning the repository (if applicable).
    *   [Download Git](https://git-scm.com/downloads)
*   **A Code Editor (Optional but recommended)**:
    *   [Download VS Code](https://code.visualstudio.com/)

### 2. Setup the Project

1.  **Clone or Copy the Project**: Transfer the project folder to the new laptop.
2.  **Open Terminal**: Open a terminal or command prompt inside the project directory (`fridge-feast`).
3.  **Install Dependencies**: Run the following command to install all necessary packages:
    ```bash
    npm install
    ```
4.  **Fix Missing SDK (If needed)**: If you encounter an import error for any AI API SDK, install it as needed.

### 3. Run the Application

Start the development server with:
```bash
npm run dev
```

Once the server starts, you will see a local URL (usually `http://127.0.0.1:8080`). Open this link in your web browser to use the application.

## 🛠️ Technology Stack

*   **Frontend**: React, TypeScript, Vite
*   **Styling**: Tailwind CSS, Lucide React (Icons)
*   **AI**: Generic Integration Ready (Replace with your preferred LLM provider)
*   **Animations**: Framer Motion

## 📄 License
This project is for educational and personal use.



________________________________________________

Project Run Instructions
This document outlines the steps to run the fridge-feast project locally on your machine.

Prerequisites
Node.js: Ensure you have Node.js installed (LTS version recommended). Download here.
Steps to Run
Open Terminal: Open your preferred terminal (PowerShell, CMD, or VS Code terminal).
Navigate to the Project Folder:
bash


cd d:\ROSHAN\PROJECT\ccc\fridge-feast


Install Dependencies:
bash


npm install


Start Development Server:
bash


npm run dev


Access the App: Once the server starts, you'll see a local URL (e.g., http://localhost:8080). Open this in your browser.
AI Configuration
The project is configured to accept a generic AI recipe recommendation integration.
You can configure your chosen AI provider by replacing the placeholder in 
`src/lib/ai.ts` with your actual integration code and API key.