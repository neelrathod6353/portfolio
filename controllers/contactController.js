const { validationResult } = require('express-validator');
const Contact = require('../models/Contact');
const sendEmail = require('../services/emailService');

exports.submitContact = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ errors: errors.array() });
  }

  const { name, email, message } = req.body;

  try {
    const contact = new Contact({ name, email, message });
    await contact.save();

    await sendEmail({
      to: process.env.CONTACT_RECIPIENT,
      subject: `New portfolio contact from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nMessage: ${message}`,
    });

    res.status(201).json({ message: 'Your message has been submitted successfully.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Unable to submit your message at this time.' });
  }
};
