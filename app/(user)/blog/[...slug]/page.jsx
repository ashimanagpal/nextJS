import React from 'react'

const BlogPage = async(props) => {

  const { slug } = await props.params;
  console.log(slug);

  return (
    <div>blog page</div>
  )
}

export default BlogPage