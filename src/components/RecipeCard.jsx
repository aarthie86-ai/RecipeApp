import React from 'react'

export default function RecipeCard({ recipe, onView, onDelete }) {
  return (
    <div className="bg-white shadow-sm rounded-lg p-4 flex flex-col justify-between">
      <div>
        <button onClick={() => onView(recipe)} className="block w-full text-left group cursor-pointer">
          {recipe.image ? (
            <img src={recipe.image} alt={recipe.title} className="w-full h-40 object-cover rounded-md group-hover:opacity-90" />
          ) : (
            <div className="w-full h-40 rounded-md bg-[#6ac21d]/15 flex items-center justify-center text-[#6ac21d] text-sm">No image</div>
          )}
          <h3 className="text-lg font-semibold text-gray-800 mt-3 group-hover:text-[#6ac21d] group-hover:underline">{recipe.title}</h3>
        </button>
        <p className="text-sm text-gray-600 mt-1">{recipe.description}</p>
      </div>
      <div className="mt-4 flex items-center justify-between">
        <div className="flex flex-wrap gap-2">
          {recipe.tags?.map(t => (
            <span key={t} className="text-xs bg-[#6ac21d]/15 text-[#6ac21d] px-2 py-1 rounded-full">{t}</span>
          ))}
        </div>
        <button
          onClick={() => onDelete(recipe)}
          aria-label={`Delete ${recipe.title}`}
          className="text-[#6ac21d] bg-[#6ac21d]/10 p-2 rounded-md hover:bg-[#6ac21d]/20"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
            <path fillRule="evenodd" d="M9 3.75a1.5 1.5 0 00-1.5 1.5v.75H5.25a.75.75 0 000 1.5h.62l.86 11.24A2.25 2.25 0 009.98 21h4.04a2.25 2.25 0 002.25-2.11l.86-11.24h.62a.75.75 0 000-1.5H16.5v-.75a1.5 1.5 0 00-1.5-1.5h-6zM9 6h6V5.25a.75.75 0 00-.75-.75h-4.5a.75.75 0 00-.75.75V6zm1.5 4.5a.75.75 0 011.5 0v6a.75.75 0 01-1.5 0v-6zm3.75 0a.75.75 0 10-1.5 0v6a.75.75 0 001.5 0v-6z" clipRule="evenodd" />
          </svg>
        </button>
      </div>
    </div>
  )
}
