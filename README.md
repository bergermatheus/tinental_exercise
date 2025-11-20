# Tinental Exercise

A SvelteKit web application for managing a simple school registry, allowing you to view and add students and teachers. Built with SvelteKit, TypeScript, and TailwindCSS.

## Features

- View students and teachers in organized tables
- Add new students with First Name, Last Name, Age, and Class
- Add new teachers with First Name, Last Name, and Subject
- Mock in-memory data storage (no backend required)

## Prerequisites

- Node.js (v20.19 or higher recommended)
- npm (comes with Node.js)

## Installation

1. Clone the repository:
```sh
git clone https://github.com/bergermatheus/tinental_exercise.git
cd tinental_exercise
```

2. Install dependencies:
```sh
npm install
```

## Development

Start a development server:

```sh
npm run dev

# or start the server and open the app in a new browser tab
npm run dev -- --open
```

The app will be available at `http://localhost:5173` (or the port shown in the terminal).


## Project Structure

- `src/lib/components/` - Svelte components (StudentForm, StudentTable, TeacherForm, TeacherTable)
- `src/lib/services/` - Mock services for data management
- `src/lib/types/` - TypeScript type definitions
- `src/routes/` - SvelteKit routes and pages

## Technologies Used

- **SvelteKit** - Framework
- **TypeScript** - Type safety
- **TailwindCSS** - Styling
