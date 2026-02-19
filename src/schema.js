const mongoose = require('mongoose');

const Cat = mongoose.model('Cat', { name: String, age: String });

module.exports = { Cat };