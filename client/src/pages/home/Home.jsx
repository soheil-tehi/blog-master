import { Link, useLocation } from 'react-router-dom'
import "./home.scss"
import { useEffect, useState } from 'react'
import axios from '../../api/axios'
import SafeHtml from '../../helpers/generateSafeHtml';

function Home() {

    const [posts, setPosts] = useState(null);

    const category = useLocation().search;

    useEffect(() => {
        const fetchPosts = async () => {
            const response = await axios.get(`/post/${category}`, {})
            setPosts(response.data)
        }

        fetchPosts()
    }, [category])

    return (
        <div className="home">
            <div className="posts">
                {
                    posts && posts.map(post => (
                        <div className="post" key={post.id}>
                            <div className="post-img">
                                <img src={`${import.meta.env.VITE_API_URL}${post?.img}`} alt="" />
                            </div>
                            <div className="post-content">
                                <Link className='link' to={`/post/${post.id}`}>
                                    <h1>{post.title}</h1>
                                </Link>
                                <SafeHtml html={post?.description} isLimit={true} />
                                <button>Read More</button>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default Home