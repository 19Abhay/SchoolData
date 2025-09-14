# School Mini-Project

This is a Next.js project with MySQL backend to manage school data.

## Features

- Add school data with image upload via a form (addSchool page).
- Display list of schools with name, address, city, and image (showSchools page).
- Responsive design for desktop and mobile.
- Uses react-hook-form with validation.
- Stores images in public/schoolImages folder.
- MySQL database connection with mysql2.

## Setup

1. Ensure MySQL is running and create the database and table:

```sql
CREATE DATABASE IF NOT EXISTS schools;

USE schools;

CREATE TABLE IF NOT EXISTS schools (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name TEXT NOT NULL,
  address TEXT NOT NULL,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  contact VARCHAR(20) NOT NULL,
  image TEXT NOT NULL,
  email_id TEXT NOT NULL
);
```

2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Access pages:

- Add school: http://localhost:3000/addSchool
- Show schools: http://localhost:3000/showSchools

## Notes

- Database password is `Anay@2003`.
- Images are saved in `public/schoolImages`.
