const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const multer = require('multer');
const auth = require('../middleware/auth');
const leaveController = require('../controllers/leaveController');

const upload = multer({ dest: 'uploads/' });

router.post('/', auth, upload.single('attachment'), [
  body('type').notEmpty(),
  body('startDate').notEmpty(),
  body('endDate').notEmpty()
], leaveController.applyLeave);

router.get('/me', auth, leaveController.getMyLeaves);
router.get('/dashboard', auth, leaveController.getDashboard);
router.get('/:id', auth, leaveController.getLeaveById);

router.post('/:id/comments', auth, [ body('text').notEmpty() ], leaveController.addComment);

module.exports = router;
