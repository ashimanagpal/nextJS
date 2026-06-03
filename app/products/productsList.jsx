"use client"
import React from 'react'
import {useSearchParams} from 'next/navigation';

const productsList = () => {
  const searchParams = useSearchParams()
  const category = searchParams.get('category');
  const page = searchParams.getAll('page');
  const sort = searchParams.get('sort');

  console.log(category, page, sort);

  return (
    <div>productsList category: {category}, page: {page}, sort: {sort}</div>
  )
}

export default productsList