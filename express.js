import express from 'express';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import bodyParser from 'body-parser';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const urlEncoderParser = bodyParser.urlencoded({extended: false});
const app = express();


app.use(express.json());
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

app.post('/postStudent', urlEncoderParser, (req, res) => {
  const { studentID, firstName, lastName, section } = req.body;
  if (studentID && firstName && lastName && section) {
    console.log('Student data received:', req.body); 
    res.send(`
      <h2>Student Info</h2>
      <p>ID: ${studentID}</p>
      <p>Name: ${firstName} ${lastName}</p>
      <p>Section: ${section}</p>
    `);
  } else {
    res.status(400).send('Missing student info');
  }
});

app.post('/postAdmin', urlEncoderParser, (req, res) => {
  const { adminID, firstName, lastName, department } = req.body;
  if (adminID && firstName && lastName && department) {
    console.log('Admin data received:', req.body);
    res.send(`
      <h2>Admin Info</h2>
      <p>ID: ${adminID}</p>
      <p>Name: ${firstName} ${lastName}</p>
      <p>Department: ${department}</p>
    `);
  } else {
    res.status(400).send('Missing admin info');
  }
});

const server = app.listen(5000, () => {
  const port = server.address().port;
  console.log(`server running at http://localhost:${port}`);
});
