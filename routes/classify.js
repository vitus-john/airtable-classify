const express = require('express')
const { classifyName } = require('../controllers/classify')
const validateName = require('../middlewares/validateName')
const limiter = require('../middlewares/rateLimiter')

const router = express.Router()

router.get('/classify', limiter, validateName, classifyName)

module.exports = router