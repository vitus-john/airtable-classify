const { errorResponse } = require('../utils/response')

function validateName(req, res, next) {
  const { name } = req.query
  console.log('query:', req.query)
console.log('name:', req.query.name)
console.log('type:', typeof req.query.name)
console.log('isArray:', Array.isArray(req.query.name))
  if (name === undefined || name === null) {
    return res.status(400).json(errorResponse('Missing or empty name parameter'))
  }

  if (Array.isArray(name) || typeof name !== 'string') {
    return res.status(422).json(errorResponse('name is not a string'))
  }

  const trimmed = name.replace(/^["']|["']$/g, '').trim()

  if (trimmed.length === 0) {
    return res.status(400).json(errorResponse('Missing or empty name parameter'))
  }

  if (!/^\p{L}+[\p{L}\s'-]*$/u.test(trimmed)) {
    return res.status(422).json(errorResponse('name is not a string'))
  }

  req.query.name = trimmed
  next()
}

module.exports = validateName