const { errorResponse } = require('../utils/response')

function validateName(req, res, next) {
  const { name } = req.query

  //Missing or empty
  if (name === undefined || name === null) {
    return res.status(400).json(errorResponse('Missing or empty name parameter'))
  }

  // Type validation
  if (Array.isArray(name) || typeof name !== 'string') {
    return res.status(422).json(errorResponse('Non-string name'))
  }

  const trimmed = name.replace(/^["']|["']$/g, '').trim()

  // empty after cleanup
  if (trimmed.length === 0) {
    return res.status(400).json(errorResponse('Missing or empty name parameter'))
  }

  // Reject pure numbers (business rule)
  if (/^\d+$/.test(trimmed)) {
    return res.status(422).json(errorResponse('name cannot be only numbers'))
  }

  // Allow letters + numbers mix
  if (!/^[\p{L}\p{N}]+[\p{L}\p{N}\s'-]*$/u.test(trimmed)) {
    return res.status(422).json(errorResponse('Invalid name format'))
  }

  req.query.name = trimmed
  next()
}

module.exports = validateName