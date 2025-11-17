import React, { useEffect, useState } from 'react'
import './single.scss'
import { generatePath, Link, useLocation, useNavigate } from 'react-router-dom'
import Menu from '../../components/menu/Menu'
import axios from '../../api/axios'
import moment from 'moment'
import { useSelector } from 'react-redux'
import SafeHtml from '../../helpers/generateSafeHtml'
function Single() {

  const [post, setPost] = useState()
  const postId = useLocation().pathname.split("/")[2]

  const { userInfo } = useSelector(state => state.auth)
  const navigate = useNavigate();

  useEffect(() => {
    const getPost = async () => {
      try {
        const response = await axios.get(`/post/${postId}`)
        setPost(response.data[0])
      } catch (error) {
        console.log('error', error);
      }
    }
    getPost()
  }, [postId])


  const handleDelete = async () => {
    try {
      // todo you have to authorize with token to delete
      await axios.delete(`/post/${postId}`);
      navigate('/')
    } catch (error) {
      console.log('error', error);
    }
  }


  return (
    <div className="single">
      <div className="single-content">
        <img src={`${import.meta.env.VITE_API_URL}${post?.img}`} alt="" />
        <div className="single-user-info">
          <img src={post?.avatar} alt="" />
          <div className="user-info">
            <span>{post?.username}</span>
            <p>Posted {moment(post?.date).fromNow()}</p>
          </div>
          {
            post?.username === userInfo?.username &&
            <div className="single-user-actions">
              <Link to={`/write?edit=${post?.id}`} state={post}>
                <img src="/img/edit.png" alt="" />
              </Link>
              <img onClick={handleDelete} src="/img/delete.png" alt="" />
            </div>
          }
        </div>
        <h1>{post?.title}</h1>
        <SafeHtml html={post?.description} />
      </div>
      <Menu postId={postId} category={post?.category} />
    </div>
  )
}

export default Single