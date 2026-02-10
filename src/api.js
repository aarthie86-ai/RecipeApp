import axios from 'axios'

const API = axios.create({ baseURL: 'http://localhost:4000' })

export async function fetchRecipes() {
  const res = await API.get('/recipes')
  return res.data
}

export async function addRecipe(recipe) {
  const res = await API.post('/recipes', recipe)
  return res.data
}

export async function deleteRecipe(id) {
  await API.delete(`/recipes/${id}`)
}

export default API
