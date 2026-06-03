import React from 'react'
import Link from 'next/link';

const Navigation = () => {
  return (
    <div className='flex justify-between mx-4'>
        <h1>Logo</h1>
        <ul className='flex gap-4'>
            <Link href="/">Home</Link>
            <Link href="/about">About us</Link>
            <Link href="/service">Services</Link>
            <Link href="/contact">Contact us</Link>
        </ul>
    </div>
  )
}

export default Navigation