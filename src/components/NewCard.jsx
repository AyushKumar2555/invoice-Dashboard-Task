import React from 'react'

const NewCard = () => {
  return (
    <div className='w-full  flex flex-col justify-center items-center bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 p-8 border border-gray-100'>
      <div className='w-16 h-16 rounded-full flex justify-center items-center p-2 bg-gradient-to-r from-fuchsia-600 to-purple-600 mb-6 shadow-lg'>
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          width="28" 
          height="28" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2.5" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          className="text-white"
        >
          <path d="M5 12h14" />
          <path d="M12 5v14" />
        </svg>
      </div>
      
      <h1 className='bg-gradient-to-r from-fuchsia-600 to-purple-600 bg-clip-text text-transparent text-2xl font-bold mb-4 text-center'>
        Create New Invoice
      </h1>
      
      <p className='font-medium mb-2 text-gray-600 text-center text-sm'>
        Start by creating and sending new invoice
      </p>
      <p className='font-medium mb-6 text-gray-600 text-center text-sm'>
        or Upload existing invoice and set payment reminder
      </p>
      
      <div className='flex space-x-4'>
        <button className='bg-gradient-to-r from-fuchsia-600 to-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:from-fuchsia-700 hover:to-purple-700 transition-all duration-200 shadow-md hover:shadow-lg'>
          Create Invoice
        </button>
        <button className='border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition-all duration-200'>
          Upload Invoice
        </button>
      </div>
    </div>
  )
}

export default NewCard