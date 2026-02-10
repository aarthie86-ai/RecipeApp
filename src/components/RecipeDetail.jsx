import React from 'react'

export default function RecipeDetail({ recipe, onClose }) {
  if (!recipe) return null

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg max-w-3xl w-full p-6 overflow-auto max-h-[90vh]">
        <div className="flex items-start justify-between">
          <h2 className="text-2xl font-bold">{recipe.title}</h2>
          <button onClick={onClose} className="text-[#6ac21d]">Close</button>
        </div>
        {recipe.image ? (
          <img src={recipe.image} alt={recipe.title} className="w-full h-64 object-cover rounded-md mt-4" />
        ) : (
          <div className="w-full h-64 rounded-md bg-[#6ac21d]/15 flex items-center justify-center text-[#6ac21d] text-sm mt-4">No image</div>
        )}
        <p className="mt-2 text-gray-600">{recipe.description}</p>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold">Ingredients</h4>
            <ul className="list-disc list-inside mt-2 text-gray-700">
              {recipe.ingredients?.map((ing, i) => <li key={i}>{ing}</li>)}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold">Steps</h4>
            <ol className="list-decimal list-inside mt-2 text-gray-700 space-y-1">
              {recipe.steps?.map((s, i) => <li key={i}>{s}</li>)}
            </ol>
          </div>
        </div>
      </div>
    </div>
  )
}
