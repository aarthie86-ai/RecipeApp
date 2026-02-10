import React from 'react'

export default function SearchBar({ query, onChange }) {
  return (
    <div className="mt-6 relative">
      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6ac21d]">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
          <path fillRule="evenodd" d="M10.5 3.75a6.75 6.75 0 104.2 12.01l3.27 3.27a.75.75 0 101.06-1.06l-3.27-3.27A6.75 6.75 0 0010.5 3.75zm-5.25 6.75a5.25 5.25 0 1110.5 0 5.25 5.25 0 01-10.5 0z" clipRule="evenodd" />
        </svg>
      </span>
      <input
        value={query}
        onChange={e=>onChange(e.target.value)}
        className="w-full rounded-lg border border-[#6ac21d]/30 pl-10 pr-4 py-2 shadow-sm focus:ring-2 focus:ring-[#6ac21d]/30"
        placeholder="Search recipes by title, tag or ingredient"
      />
    </div>
  )
}
