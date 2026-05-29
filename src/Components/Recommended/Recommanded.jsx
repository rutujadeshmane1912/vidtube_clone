import React, { useState, useEffect } from 'react'
import './Recommanded.css'
import { API_KEY, value_converter } from '../../data'
import { Link } from 'react-router-dom'

const Recommanded = ({ categoryId }) => {

  const [apiData, setApiData] = useState([]);
  const [loading, setLoading] = useState(true); // Loading state add ki

  const fetchdata = async () => {
    setLoading(true);
    
    // Agar categoryId undefined ya null hai, toh '0' (Film & Animation) ya blank rakhein taaki API crash na ho
    const currentCategory = categoryId ? categoryId : '0';

    const relatedvidio_url = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&chart=mostPopular&maxResults=45&regionCode=US&videoCategoryId=${currentCategory}&key=${API_KEY}`;

    await fetch(relatedvidio_url)
      .then(res => res.json())
      .then(data => {
        if (data && data.items) {
          setApiData(data.items);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchdata();
  }, [categoryId]); // Jab bhi categoryId badlegi, naya data aayega

  // Agar data load ho raha hai, toh screen blank nahi dikhegi
  if (loading) {
    return <div className='recommanded'>Loading recommendations...</div>;
  }

  // Agar API se koi video mili hi nahi (Khali items array)
  if (apiData.length === 0) {
    return <div className='recommanded'>No recommended videos found.</div>;
  }

  return (
    <div className='recommanded'>
      {apiData.map((item, index) => {
        return (
          <Link  to={`/video/${item.snippet.categoryId}/${item.id}`}    key={index} className="side-video-list" style={{ display: "flex", marginBottom: "10px", cursor: "pointer" }}>
            
            {/* 1. Thumbnail */}
            <img src={item.snippet?.thumbnails?.medium?.url} alt={item.snippet?.title} style={{ width: "120px", borderRadius: "4px" }} />
            
            <div className='vid-info' style={{ marginLeft: "10px" }}>
              {/* 2. Title */}
              <h4 style={{ fontSize: "14px", margin: "0 0 5px 0", lineBreak: "anywhere" }}>{item.snippet?.title}</h4>
              
              {/* 3. Channel Name */}
              <p style={{ fontSize: "12px", margin: "0 0 3px 0", color: "#555" }}>{item.snippet?.channelTitle}</p>
              
              {/* 4. Views */}
              <p style={{ fontSize: "12px", margin: "0", color: "#555" }}>{item.statistics ? value_converter(item.statistics.viewCount) : "0"} views</p>
            </div>

          </Link>
        )
      })}
    </div>
  )
}

export default Recommanded