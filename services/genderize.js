const axios = require('axios')

async function getGenderData(name) {
  try {
    const response = await axios.get('https://api.genderize.io', {
      params: { name },
      timeout: 2000,
    })

    return response.data
  } catch (error) {
    throw new Error('EXTERNAL_API_ERROR')
  }
}

module.exports = { getGenderData }