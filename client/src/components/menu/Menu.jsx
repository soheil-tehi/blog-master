import React, { useState, useEffect } from 'react'
import axios from '../../api/axios'
function Menu({ postId, category }) {

  const [posts, setPosts] = useState([])
  useEffect(() => {
    const fetchPosts = async () => {
      const response = await axios.get(`/post/?cat=${category}`, {})
      const otherPosts = response.data.filter(post => post.id != postId)
      setPosts(otherPosts)
    }
    fetchPosts()
  }, [category])

  if (!posts.length) return null;

  return (
    <div className="single-menu">
      <h1>Other posts you may like</h1>
      {
        posts.map(post => (
          <div className="post" key={post.id}>
            <img src={`${import.meta.env.VITE_API_URL}${post?.img}`} alt="" />
            <h2>{post.title}</h2>
            <button className='post-btn'>Read More</button>
          </div>
        ))
      }
    </div>
  )
}

export default Menu