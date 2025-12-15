const { DataTypes } = require('sequelize');
const sequelize = require('./db');

const Employee = sequelize.define('Employee', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },

  name: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      len: {
        args: [3, 10],
        msg: 'Numele trebuie să aibă între 3 și 10 caractere'
      }
    }
  },

  position: {
    type: DataTypes.STRING,
    allowNull: false
  },

  salary: {
    type: DataTypes.FLOAT,
    allowNull: false,
    defaultValue: 0,
    validate: {
      min: {
        args: [0],
        msg: 'Salary trebuie să fie ≥ 0'
      }
    }
  }
}, {
  tableName: 'employees'
});

module.exports = Employee;
