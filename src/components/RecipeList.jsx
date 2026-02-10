import React from 'react'
import RecipeCard from './RecipeCard'

export default function RecipeList({ recipes, onView, onDelete }) {
  if (!recipes) return <p>Loading...</p>
  if (recipes.length === 0) return <p className="text-center text-gray-500">No recipes found.</p>

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
      {recipes.map(r => (
        <RecipeCard key={r.id} recipe={r} onView={onView} onDelete={onDelete} />
      ))}
    </div>
  )
}
