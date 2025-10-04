const express = require('express');
const router = express.Router();
const controller = require('../controllers/departmentController');


router.post('/', controller.create);

router.get('/:id/employees', controller.getEmployees);


module.exports = router;