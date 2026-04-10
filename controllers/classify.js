const { getGenderData } = require('../services/genderize')
const { successResponse, errorResponse } = require('../utils/response')

async function classifyName(req, res) {
  try {
    const { name } = req.query

    const { gender, probability, count } = await getGenderData(name)

    // Edge case
    if (gender === null || count === 0) {
      return res.status(422).json(
        errorResponse('No prediction available for the provided name')
      )
    }

    const sample_size = count

    const is_confident =
      probability >= 0.7 && sample_size >= 100

    const processed_at = new Date().toISOString()

    return res.status(200).json(
      successResponse({
        name: String(name).toLowerCase(),
        gender,
        probability,
        sample_size,
        is_confident,
        processed_at,
      })
    )
  } catch (error) {
    if (error.message === 'EXTERNAL_API_ERROR') {
      return res.status(502).json(
        errorResponse('Failed to fetch data from external service')
      )
    }

    return res.status(500).json(
      errorResponse('Internal server error')
    )
  }
}

module.exports = { classifyName }