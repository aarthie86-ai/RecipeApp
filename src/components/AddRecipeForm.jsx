import React, { useState } from 'react'

export default function AddRecipeForm({ onAdd }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [tags, setTags] = useState('')
  const [ingredients, setIngredients] = useState('')
  const [steps, setSteps] = useState('')

  function submit(e) {
    e.preventDefault()
    if (!title) return
    const recipe = {
      title,
      description,
      tags: tags.split(',').map(t=>t.trim()).filter(Boolean),
      time: '—',
      servings: 1,
      ingredients: ingredients.split('\n').map(s=>s.trim()).filter(Boolean),
      steps: steps.split('\n').map(s=>s.trim()).filter(Boolean)
    }
    onAdd(recipe)
    setTitle(''); setDescription(''); setTags(''); setIngredients(''); setSteps('')
  }

  return (
    <form onSubmit={submit} className="mt-6 bg-white p-4 rounded-lg shadow-sm">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Title" className="border p-2 rounded" />
        <input value={tags} onChange={e=>setTags(e.target.value)} placeholder="Tags (comma separated)" className="border p-2 rounded" />
      </div>
      <textarea value={description} onChange={e=>setDescription(e.target.value)} placeholder="Short description" className="w-full mt-3 border p-2 rounded" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
        <textarea value={ingredients} onChange={e=>setIngredients(e.target.value)} placeholder="Ingredients (one per line)" className="border p-2 rounded h-36" />
        <textarea value={steps} onChange={e=>setSteps(e.target.value)} placeholder="Steps (one per line)" className="border p-2 rounded h-36" />
      </div>
      <div className="mt-3 flex justify-end">
        <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded">Add Recipe</button>
      </div>
    </form>
  )
}
