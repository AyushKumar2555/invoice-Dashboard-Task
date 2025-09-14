import React, { useState } from 'react'

const Period = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('1 month');
  const [showCustom, setShowCustom] = useState(false);

  const periods = [
    { id: '1-month', label: '1 month' },
    { id: '3-month', label: '3 month' },
    { id: '1-year', label: '1 Year' },
    { id: 'custom', label: 'Custom' }
  ];

  return (
    <div className='bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 mt-4 border border-gray-100'>
      <div className='flex justify-between items-center mb-4'>
        <h1 className='text-sm font-medium text-gray-600'>Time Period</h1>
        <p className='text-sm text-gray-400'>dd mm yyyy - dd mm yyyy</p>
      </div>
      
      <div className='flex flex-wrap gap-3 mb-4'>
        {periods.map((period) => (
          <button
            key={period.id}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
              selectedPeriod === period.label
                ? 'bg-gradient-to-r from-fuchsia-600 to-purple-600 text-white shadow-md'
                : 'border border-gray-300 text-gray-500 hover:border-fuchsia-300 hover:text-fuchsia-700'
            }`}
            onClick={() => {
              setSelectedPeriod(period.label);
              setShowCustom(period.label === 'Custom');
            }}
          >
            {period.label}
            {period.label === '1 Year' && (
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                width="16" 
                height="16" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                className="inline-block ml-1"
              >
                <path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z" />
                <path d="M5 21h14" />
              </svg>
            )}
          </button>
        ))}
      </div>
      
      {showCustom && (
        <div className='flex items-center space-x-3 p-3 bg-gray-50 rounded-lg border border-gray-200'>
          <input
            type="date"
            className='flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-fuchsia-500 focus:border-transparent'
          />
          <span className='text-gray-400'>to</span>
          <input
            type="date"
            className='flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-fuchsia-500 focus:border-transparent'
          />
        </div>
      )}
    </div>
  )
}

export default Period