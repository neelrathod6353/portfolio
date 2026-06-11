const express = require('express');
const { body } = require('express-validator');
const portfolioController = require('../controllers/portfolioController');
const contactController = require('../controllers/contactController');

const router = express.Router();

router.get('/portfolio', portfolioController.getPortfolio);

router.post(
  '/contact',
  [
    body('name').trim().notEmpty().withMessage('Name is required.'),
    body('email').trim().isEmail().withMessage('A valid email is required.'),
    body('message').trim().notEmpty().withMessage('Message cannot be blank.'),
  ],
  contactController.submitContact
);

module.exports = router;
