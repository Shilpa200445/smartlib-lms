# 📚 SmartLib – Library Management System

A full-stack web application for managing library operations such as book management, member registration, and book issue/return tracking. Built using Node.js, Express, MySQL, and EJS.

---

## 🔧 Tech Stack

- **Backend**: Node.js, Express.js  
- **Database**: MySQL  
- **Frontend**: EJS, HTML5, CSS3  
- **Tools**: npm, VS Code

---

## 💡 Features

- Add, view, and manage books
- Add and manage library members
- Issue and return books
- Automatically update book quantity on issue/return
- Track issue and return dates
- Responsive and user-friendly interface

---

## 🛠️ Installation Guide

### 1. Clone the Repository

```bash
git clone https://github.com/Shilpa200445/smartlib-lms.git
cd smartlib-lms
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure MySQL

Create the database and tables using the following SQL:

```sql
CREATE DATABASE libraryDB;
USE libraryDB;

CREATE TABLE books (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(100),
  author VARCHAR(100),
  publisher VARCHAR(100),
  quantity INT
);

CREATE TABLE members (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(100),
  phone VARCHAR(15)
);

CREATE TABLE issues (
  id INT AUTO_INCREMENT PRIMARY KEY,
  book_id INT,
  member_id INT,
  issue_date DATE,
  return_date DATE,
  status VARCHAR(20),
  FOREIGN KEY (book_id) REFERENCES books(id),
  FOREIGN KEY (member_id) REFERENCES members(id)
);
```

Update your `db.js` file with your MySQL credentials.

---

### 4. Start the Server

```bash
node app.js
```

Open [http://localhost:3000](http://localhost:3000) in your browser to access the app.

---


## 📁 Folder Structure

```
smartlib-lms/
├── app.js
├── db.js
├── public/
│   └── css/
│       └── style.css
├── views/
│   ├── home.ejs
│   ├── books.ejs
│   ├── add-book.ejs
│   ├── members.ejs
│   ├── add-member.ejs
│   ├── issue-book.ejs
│   └── issues.ejs
```

---

## 👩‍💻 Author

**Shilpa**  
Final Year CSE Student  
[GitHub](https://github.com/Shilpa200445) • [LinkedIn](https://www.linkedin.com/in/shilpa-9a65a3310)

---

## 📜 License

This project is intended for educational use and personal development.

