"use client"
import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation';

const productsList = () => {
  const searchParams = useSearchParams()
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const category = searchParams.get('category');
  const page = searchParams.getAll('page');
  const sort = searchParams.get('sort');

  console.log(category, page, sort);

  return (
    <div>productsList category: {category}, page: {page}, sort: {sort}</div>
  )
}

export default productsList