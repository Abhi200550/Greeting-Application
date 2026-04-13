# Greeting Application

## Project Overview
The Greeting Application is a smart, time-aware web application built with React, Vite, and Tailwind CSS. It greets users dynamically based on the current time of day, displaying customized icons and animations for Morning, Afternoon, Evening, and Night. The UI features an aesthetically stunning glassmorphism design pattern wrapped in a fully responsive layout.

## Workflow Diagram

```mermaid
graph TD;
    A[App Initialization] --> B{Check Time Interval}
    B -- "05:00 - 11:59" --> C[Morning State: Sunrise Icon]
    B -- "12:00 - 16:59" --> D[Afternoon State: Sun Icon]
    B -- "17:00 - 20:59" --> E[Evening State: Sunset Icon]
    B -- "21:00 - 04:59" --> F[Night State: Moon Icon]
    C --> G[Render Glassmorphism UI]
    D --> G
    E --> G
    F --> G
    G --> H[Update Clock Every Second]
    H --> B
```

## Setup Instructions

1. **Install Dependencies**
   Run the following command in the root directory to install required packages:
   ```bash
   npm install
   ```

2. **Start Development Server**
   To spin up the Vite development server, run:
   ```bash
   npm run dev
   ```
   *The application will automatically open in your default browser at `http://localhost:5173`.*

3. **Build for Production**
   To create an optimized production build, run:
   ```bash
   npm run build
   ```
