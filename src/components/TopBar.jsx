import React from 'react'

function TopBar() {
  return (
    <div className='flex justify-between items-center p-4 bg-white rounded-xl shadow-sm mb-4 '>
      <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
        9:41
      </div>
      <div className='flex justify-around space-x-4'>
        <div className="p-2 bg-gray-100 rounded-lg">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-600">
            <path d="M2 8.82a15 15 0 0 1 20 0"/>
            <path d="M21.378 16.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"/>
            <path d="M5 12.859a10 10 0 0 1 10.5-2.222"/>
            <path d="M8.5 16.429a5 5 0 0 1 3-1.406"/>
          </svg>
        </div>
        <div className="p-2 bg-gray-100 rounded-lg">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-600">
            <path d="M12 12h.01"/>
            <path d="M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>
            <path d="M22 13a18.15 18.15 0 0 1-20 0"/>
            <rect width="20" height="14" x="2" y="6" rx="2"/>
          </svg>
        </div>
        <div className="p-2 bg-gray-100 rounded-lg">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-600">
            <path d="M10 10v4"/>
            <path d="M14 10v4"/>
            <path d="M22 14v-4"/>
            <path d="M6 10v4"/>
            <rect x="2" y="6" width="16" height="12" rx="2"/>
          </svg>
        </div>
      </div>
    </div>
  )
}

export default TopBar