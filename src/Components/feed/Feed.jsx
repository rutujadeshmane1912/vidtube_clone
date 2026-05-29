import React, { useEffect, useState } from 'react'
import './feed.css'
import { Link } from 'react-router-dom'
import { API_KEY } from '../../data'
import moment from 'moment'

const Feed = ({ categery }) => {
  const [data, setData] = useState([]);

  const feachData = async () => {
    // 1. Yahan part=snippet ke sath ',statistics' joda gaya hai
    // 2. maxResults=20 bhi joda hai taaki sirf 5 videos na aayein, zyada data aaye
    const categoryParam = categery && categery !== 0 ? `&videoCategoryId=${categery}` : '';
    const videoList_url = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet,statistics&chart=mostPopular${categoryParam}&maxResults=20&key=${API_KEY}`;
    
    await fetch(videoList_url)
      .then(res => res.json())
      .then(data => setData(data.items || []))
      .catch(err => console.log(err))
  }

  useEffect(() => {   
    feachData();  
  }, [categery])

  return (
    <div className='feed'>
      {data?.map(item => {
        // Views ko ache format me (jaise 15k, 120k) dikhane ke liye helper logic
        const views = item.statistics?.viewCount 
          ? `${(item.statistics.viewCount / 1000).toFixed(0)}k` 
          : "0";

        return (
          <Link  
            key={item.id} 
            to={`/video/${item.snippet.categoryId}/${item.id}`}
            className='card'
          >
            {/* Safe image rendering check ke sath */}
            <img src={item.snippet.thumbnails?.medium?.url} alt={item.snippet.title} />
            <h2>{item.snippet.title}</h2>
            <h3>{item.snippet.channelTitle}</h3>
            {/* Ab aapka views bina crash huye dikhega */}
            <p>{views} views &bull; {moment(item.snippet.publishedAt).fromNow()}</p>
          </Link>
        )
      })}
    </div>
  )
}

export default Feed