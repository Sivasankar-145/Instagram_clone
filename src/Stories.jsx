import React, { useEffect, useState } from 'react'

function Stories() {
  
  const [Stories, setStories]=useState([]);

  useEffect(()=>{
    fetch('http://localhost:3000/story')
    .then(data => data.json())
    .then(data => setStories(data))
    .catch(err => console.log(err))
  },[])

  return (
    <div className="Stories d-flex">
        {Stories.length >0 ?(
          Stories.map((story)=>(
            <div key={story.id} className='mx-2'>
              <div className="gradient-border ">
                   <img src={story.profilePic} alt="dp" className="story-dp rounded-circle" />
              </div>
              
               <p className="text-truncate" style={{width:"60px"}}>{story.username}</p>
            </div>
          ))
        ):(<p>loading</p>)}

    </div>
  )
}

export default Stories