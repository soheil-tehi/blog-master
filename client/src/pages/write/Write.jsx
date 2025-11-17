import React, { useState } from 'react'
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import './write.scss'
import axios from '../../api/axios';
import { useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
function Write() {

  const state = useLocation().state;
  const [value, setValue] = useState(state?.description || '');
  const [title, setTitle] = useState(state?.title || '');
  const [img, setImg] = useState(null);
  const [category, setCategory] = useState(state?.category || '');
  const { userInfo } = useSelector(state => state.auth);
  const [error, setError] = useState("");

  const navigate = useNavigate()


  const handleSubmit = async (e) => {

    if(!title || !value || !category) {
      setError("All fields are required")
      return
    }

    e.preventDefault();
    const formData = new FormData();
    formData.append("title", title)
    formData.append("description", value);
    formData.append("category", category)

    if (img) {
      formData.append("img", img);
    }

    if (state) {
      await axios.put(`/post/${state.id}`, formData)
        .then(res => {
          navigate("/")
        }).catch(err => {
          console.log('err', err);
        })
    } else {
      formData.append("userid", userInfo.id);
      await axios.post("/post/", formData)
        .then(res => {
          navigate("/")
        }).catch(err => {
          console.log(err);
        })
    }
  }

  return (
    <div className='write'>
      <div className="write-content">
        <input type="text" placeholder='title' name="" id="" value={title} onChange={e => setTitle(e.target.value)} />
        <div className="editor-container">
          <ReactQuill className='editor' theme="snow" value={value} onChange={setValue} />
        </div>
      </div>
      <div className="write-menu">
        <div className="write-menu-item">
          <h1 >{state?.title ? "Update your post" : "Publish"}</h1>
          <span>
            <b>Status: </b> Draft
          </span>
          <span>
            <b>Visibility:</b> Public
          </span>
          <input style={{ display: "none" }} type="file" id='file' onChange={e => setImg(e.target.files[0])} />
          <label className='label-file' htmlFor="file"><strong> Upload Image</strong></label>
          <div className="write-actions">
            {/* <button>Save as a draft</button> */}
            <button type="button" onClick={handleSubmit}>Publish</button>
          </div>
          <p>{error}</p>
        </div>
        <div className="write-menu-item">
          <h1>Category</h1>
          <div className="write-category">
            <input type="radio" name="cat" checked={category == "art"} id="art" value="art" onChange={e => setCategory(e.target.value)} />
            <label htmlFor="art">Art</label>
          </div>
          <div className="write-category">
            <input type="radio" name="cat" checked={category == "science"} id="science" value="science" onChange={e => setCategory(e.target.value)} />
            <label htmlFor="science">SCIENCE</label>
          </div>
          <div className="write-category">
            <input type="radio" name="cat" checked={category == "technology"} id="technology" value="technology" onChange={e => setCategory(e.target.value)} />
            <label htmlFor="technology">TECHNOLOGY</label>
          </div>
          <div className="write-category">
            <input type="radio" name="cat" checked={category == "cinema"} id="cinema" value="cinema" onChange={e => setCategory(e.target.value)} />
            <label htmlFor="cinema">CINEMA</label>
          </div>
          <div className="write-category">
            <input type="radio" name="cat" checked={category == "design"} id="design" value="design" onChange={e => setCategory(e.target.value)} />
            <label htmlFor="design">DESIGN</label>
          </div>
          <div className="write-category">
            <input type="radio" name="cat" checked={category == "food"} id="food" value="food" onChange={e => setCategory(e.target.value)} />
            <label htmlFor="food">FOOD</label>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Write