import React from 'react'
import PaymentCard from './PaymentCard'

const Earning = () => {
  return ( 
    <div className='bg-white p-6 rounded-2xl shadow-sm mt-4 mb-4'>
      <h1 className='text-lg font-medium text-gray-600'>Total Earning</h1>
      <p className='font-bold text-4xl mt-2 bg-gradient-to-r from-fuchsia-600 to-purple-600 bg-clip-text text-transparent'>
        $1,25,000
      </p>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mt-4'>
        <PaymentCard status="Awaited" amount="$25,000" />
        <PaymentCard status="Overdue" amount="$25,000" />
      </div>
    </div>
  )
}

export default Earning