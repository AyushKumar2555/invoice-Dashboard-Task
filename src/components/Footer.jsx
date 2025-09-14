import React from 'react'

const Footer = () => {
    return (
        <div className='bg-white w-140 h-33 rounded-3xl hover:shadow-2xl text-gray-400 flex flex-col justify-center items-center'>
            <div className='flex '>
                <span className='font-bold'>Spark</span>
                <span className='ml-1'>
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        stroke="url(#gradient)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-paw-print-icon lucide-paw-print"
                    >
                        <defs>
                            <linearGradient id="gradient" x1="0" y1="0" x2="1" y2="1">
                                <stop offset="0%" stopColor="#d946ef" />  {/* from-fuchsia-600 */}
                                <stop offset="100%" stopColor="#8b5cf6" /> {/* to-purple-600 */}
                            </linearGradient>
                        </defs>

                        <circle cx="11" cy="4" r="2" />
                        <circle cx="18" cy="8" r="2" />
                        <circle cx="20" cy="16" r="2" />
                        <path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z" />
                    </svg>

                </span>
                <span>nomy</span>
            </div>
            <p>sparking the creator economy</p>
        </div>
    )
}

export default Footer
