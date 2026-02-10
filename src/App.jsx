import React, { useEffect, useState, useMemo } from 'react'
import './App.css'
import { fetchRecipes, addRecipe, deleteRecipe } from './api'
import RecipeList from './components/RecipeList'
import RecipeDetail from './components/RecipeDetail'
import SearchBar from './components/SearchBar'
import AddRecipeForm from './components/AddRecipeForm'

function App() {
  const [recipes, setRecipes] = useState(null)
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(null)
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    fetchRecipes().then(setRecipes).catch(() => setRecipes([]))
  }, [])

  async function handleAdd(recipe) {
    const created = await addRecipe(recipe)
    setRecipes(prev => [created, ...(prev || [])])
    setShowForm(false)
  }

  async function handleDelete(recipe) {
    if (!recipe?.id) return
    await deleteRecipe(recipe.id)
    setRecipes(prev => (prev || []).filter(r => r.id !== recipe.id))
    if (selected?.id === recipe.id) setSelected(null)
  }

  const filtered = useMemo(() => {
    if (!recipes) return []
    const q = query.trim().toLowerCase()
    if (!q) return recipes
    return recipes.filter(r => {
      if (r.title.toLowerCase().includes(q)) return true
      if (r.description?.toLowerCase().includes(q)) return true
      if (r.tags?.join(' ').toLowerCase().includes(q)) return true
      if (r.ingredients?.join(' ').toLowerCase().includes(q)) return true
      return false
    })
  }, [recipes, query])

  return (
    <div className="max-w-6xl mx-auto p-6">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src="/logo.svg" alt="Recipe Studio" className="w-10 h-10" />
          <h1 className="text-3xl font-extrabold text-[#6ac21d]">Recipe Studio</h1>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => setShowForm(s => !s)} className="bg-[#6ac21d] text-white px-4 py-2 rounded-md hover:bg-[#5aaa19]">{showForm ? 'Close' : 'Add Recipe'}</button>
        </div>
      </header>

      <SearchBar query={query} onChange={setQuery} />

      {showForm && <AddRecipeForm onAdd={handleAdd} />}

      <RecipeList recipes={filtered} onView={setSelected} onDelete={handleDelete} />

      {selected && <RecipeDetail recipe={selected} onClose={() => setSelected(null)} />}
    </div>
  )
}

export default App
