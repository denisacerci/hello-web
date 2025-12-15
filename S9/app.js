const express = require('express');
const sequelize = require('./models/db');
const Employee = require('./models/Employee');
const { Op } = require('sequelize'); 

const app = express();
const port = 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Serverul funcționează ✅');
});

app.get('/employees', async (req, res) => {
  try {
    const { sortBy, order } = req.query;

    
    const allowedFields = ['id', 'name', 'position', 'salary'];
    let sortField = 'id';
    let sortOrder = 'ASC';

    if (sortBy && allowedFields.includes(sortBy)) {
      sortField = sortBy;
    }

    if (order && ['asc', 'desc'].includes(order.toLowerCase())) {
      sortOrder = order.toUpperCase();
    }

    const employees = await Employee.findAll({
      order: [[sortField, sortOrder]]
    });

    res.json(employees);
  } catch (err) {
    console.error('Eroare la GET /employees', err);
    res.status(500).json({ error: 'Eroare la citirea angajaților' });
  }
});

app.post('/employees', async (req, res) => {
  const { name, position, salary } = req.body;

  try {
    const employee = await Employee.create({ name, position, salary });
    res.status(201).json(employee);
  } catch (err) {
    console.error('Eroare la POST /employees', err);
    res.status(400).json({
      error: err.message,
      details: err.errors ? err.errors.map(e => e.message) : undefined
    });
  }
});

app.get('/employees/filter', async (req, res) => {
    try {
        const { name } = req.query;

        if (!name) {
            return res.status(400).json({ error: 'Trebuie trimis un parametru "name"' });
        }

        const employees = await Employee.findAll({
            where: {
                name: {
                    [Op.like]: `%${name}%`   
                }
            }
        });

        res.json(employees);
    } catch (err) {
        console.error('Eroare la filtrare employees:', err);
        res.status(500).json({ error: 'Eroare de server la filtrare' });
    }
});


app.delete('/employees/:id', async (req, res) => {
    try {
        const id = req.params.id;

        const employee = await Employee.findByPk(id);

        if (!employee) {
            return res.status(404).json({ error: `Nu există employee cu id = ${id}` });
        }

        await employee.destroy();

        res.json({ message: `Employee cu id = ${id} a fost șters cu succes` });
    } catch (err) {
        console.error('Eroare la ștergere employee:', err);
        res.status(500).json({ error: 'Eroare de server la ștergere' });
    }
});


sequelize.sync()
  .then(() => {
    console.log('DB sincronizată');
    app.listen(port, () => {
      console.log(`Server pornit pe http://localhost:${port}`);
    });
  })
  .catch(err => {
    console.error('Eroare la sincronizarea DB:', err);
  });
