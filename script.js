<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Student Portfolio — Registration</title>
  <style>
    body {
      margin: 0;
      font-family: Arial, sans-serif;
      background: #f4f7fa;
      color: #333;
    }
    header {
      background: #004080;
      color: #fff;
      padding: 16px;
      text-align: center;
    }
    nav a {
      margin: 0 12px;
      color: #fff;
      text-decoration: none;
      font-weight: bold;
    }
    section {
      padding: 40px 20px;
      max-width: 900px;
      margin: auto;
    }
    h2 {
      color: #004080;
      margin-bottom: 16px;
    }
    .about, .skills, .projects {
      background: #fff;
      padding: 20px;
      border-radius: 8px;
      margin-bottom: 30px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.08);
    }
    .skills ul, .projects ul {
      list-style: none;
      padding: 0;
    }
    .skills li, .projects li {
      background: #e6f0ff;
      margin: 6px 0;
      padding: 8px;
      border-radius: 4px;
    }
    /* Registration form */
    form {
      background: #fff;
      padding: 20px;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.08);
    }
    form label {
      display: block;
      margin: 12px 0 6px;
      font-weight: bold;
    }
    form input, form select, form textarea {
      width: 100%;
      padding: 10px;
      border: 1px solid #ccc;
      border-radius: 6px;
    }
    form button {
      margin-top: 16px;
      background: #004080;
      color: #fff;
      padding: 12px 20px;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      font-size: 16px;
    }
    form button:hover {
      background: #0059b3;
    }
    footer {
      text-align: center;
      padding: 20px;
      background: #004080;
      color: #fff;
      margin-top: 40px;
    }
  </style>
</head>
<body>
  <header>
    <h1>Student Portfolio</h1>
    <nav>
      <a href="#about">About</a>
      <a href="#skills">Skills</a>
      <a href="#projects">Projects</a>
      <a href="#register">Register</a>
    </nav>
  </header>

  <section id="about" class="about">
    <h2>About Me</h2>
    <p>Hello! I'm <strong>Kogulan.M</strong>, a Computer Science student passionate about web development, data science, and problem-solving. This is my portfolio showcasing my skills and projects.</p>
  </section>

  <section id="skills" class="skills">
    <h2>Skills</h2>
    <ul>
      <li>HTML, CSS, JavaScript</li>
      <li>Python & Java</li>
      <li>Database Management (MySQL)</li>
      <li>Problem Solving (DSA)</li>
    </ul>
  </section>

  <section id="projects" class="projects">
    <h2>Projects</h2>
    <ul>
      <li><strong>Library Management System</strong> — Built with Java & MySQL</li>
      <li><strong>Personal Portfolio Website</strong> — Built with HTML, CSS, and JS</li>
      <li><strong>Weather App</strong> — Fetches live weather data using an API</li>
    </ul>
  </section>

  <section id="register">
    <h2>Student Registration Form</h2>
    <form id="regForm">
      <label for="fullname">Full Name:</label>
      <input type="text" id="fullname" name="fullname" required>

      <label for="email">Email Address:</label>
      <input type="email" id="email" name="email" required>

      <label for="course">Course:</label>
      <select id="course" name="course" required>
        <option value="">--Select Course--</option>
        <option value="bsc">B.Sc</option>
        <option value="btech">B.Tech</option>
        <option value="mca">MCA</option>
        <option value="msc">M.Sc</option>
      </select>

      <label for="year">Year of Study:</label>
      <select id="year" name="year" required>
        <option value="">--Select Year--</option>
        <option value="1">1st Year</option>
        <option value="2">2nd Year</option>
        <option value="3">3rd Year</option>
        <option value="4">4th Year</option>
      </select>

      <label for="message">Message (Optional):</label>
      <textarea id="message" name="message" rows="4"></textarea>

      <button type="submit">Register</button>
    </form>
    <p id="status" style="margin-top:10px; color:green;"></p>
  </section>

  <footer>
    ©️ 2025 Student Portfolio | All Rights Reserved
  </footer>

  <script>
    const form = document.getElementById('regForm');
    const status = document.getElementById('status');
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const name = form.fullname.value.trim();
      const email = form.email.value.trim();
      if(name && email){
        status.textContent = "✅ Thank you, " + name + "! Your registration has been submitted.";
        form.reset();
      } else {
        status.textContent = "❌ Please fill all required fields.";
        status.style.color = "red";
      }
    });
  </script>
</body>
</html>