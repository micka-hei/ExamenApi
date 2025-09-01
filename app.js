const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

app.get('/hello', (req, res) => {
    res.status(200).send('Hello world');
});

app.get('/welcome', (req, res) => {
    const name = req.query.name;
    
    if (!name) {
        return res.status(400).json({ error: 'Le paramètre "name" est requis' });
    }
    
    res.status(200).send(`Welcome ${name}`);
});

app.post('/students', (req, res) => {
    const students = req.body;
    
    if (!Array.isArray(students)) {
        return res.status(400).json({ error: 'Le corps doit contenir un tableau d\'étudiants' });
    }
    
    for (let student of students) {
        if (!student.Reference || typeof student.Reference !== 'string') {
            return res.status(400).json({ error: 'Chaque étudiant doit avoir une Reference de type string' });
        }
        if (!student.FirstName || typeof student.FirstName !== 'string') {
            return res.status(400).json({ error: 'Chaque étudiant doit avoir un FirstName de type string' });
        }
        if (!student.LastName || typeof student.LastName !== 'string') {
            return res.status(400).json({ error: 'Chaque étudiant doit avoir un LastName de type string' });
        }
        if (!student.Age || typeof student.Age !== 'number' || !Number.isInteger(student.Age)) {
            return res.status(400).json({ error: 'Chaque étudiant doit avoir un Age de type nombre entier' });
        }
    }
    
    res.status(201).json({
        message: 'Étudiants créés avec succès',
        count: students.length,
        students: students
    });
});

app.listen(port, () => {
    console.log(`Serveur démarré sur http://localhost:${port}`);
});