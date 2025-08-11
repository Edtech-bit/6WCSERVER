import express from 'express';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
app.use(express.static('public'));


app.get('/', (req, res) => {
  res.sendFile(__dirname + '/pages/home.html');
});
app.get('/studentForm', (req, res) => {
  res.sendFile(__dirname + '/pages/studentForm.html');
});
app.get('/adminForm', (req, res) => {
  res.sendFile(__dirname + '/pages/adminForm.html');
});

app.get('/getStudent', (req, res) => {
  const { studentID, firstName, lastName, section } = req.query;
  if (studentID && firstName && lastName && section) {
    res.send(`
      <h2>Student Info</h2>
      <p>ID: ${studentID}</p>
      <p>Name: ${firstName} ${lastName}</p>
      <p>Section: ${section}</p>
    `);
  } else {
    res.status(400).send('missing student info');
  }
});

app.get('/getAdmin', (req, res) => {
  const { adminID, firstName, lastName, department } = req.query;
  if (adminID && firstName && lastName && department) {
    res.send(`
      <h2>Admin Info</h2>
      <p>ID: ${adminID}</p>
      <p>Name: ${firstName} ${lastName}</p>
      <p>Department: ${department}</p>
    `);
  } else {
    res.status(400).send('missing admin info');
  }
});

const server = app.listen(5000, () => {
  const port = server.address().port;
  console.log(`server running at http://localhost:${port}`);
});
