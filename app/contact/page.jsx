import React from 'react'
import Link from 'next/link';

const page = () => {
  return (
    <div>
      Contactpage 
      <button className='bg-blue-500 text-white px-4 py-2 rounded mt-4'>
        <Link href="/"> Back </Link>
        </button> 
      </div>
  )
}

export default page