import React, { useState, useEffect } from 'react'

import { data } from 'react-router-dom';

function Posts() {

    const [posts, setPosts] = useState([]);

    useEffect(() =>{

        fetch('http://localhost:3000/posts').
        then((data)=>data.json()).
        then((data=> setPosts(data))).
        catch(err=>console.log(err))
    },[]);


  return (
    <div className='d-flex justify-content-center'>
         { posts.length > 0 ? (
            <div>
                {posts.map((post)=>(
                    <div className='my-3' key={post.id}>
                        <div className='d-flex'>
                            <img className='dp rounded-circle' src={post.profilePic} alt="Profile_pic" />
                            <h5 className='mt-2'>{post.username}</h5>
                        </div>
                        <img className='image' src={post.image} alt="" />
                        <div>
                            <i className="bi bi-heart"></i>
                            <i className="bi bi-chat"></i>
                            <i className="bi bi-send"></i>
                        </div>
                        <div>
                            <b>{post.likes} likes</b>
                        </div>
                        <p>{post.caption}</p>
                    </div>
                ))}
            </div>

         ) : (
            <div>
                Loading Posts
            </div>
         )}
    </div>
  )
}

export default Posts