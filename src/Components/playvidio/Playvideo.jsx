import React, { useEffect, useState } from 'react'
import './playvidio.css'
import video1 from '../../assets/video.mp4'
import like from '../../assets/like.png'
import dislike from '../../assets/dislike.png'
import share from '../../assets/share.png'
import save from '../../assets/save.png'
import jack from '../../assets/jack.png'
import user_profile from '../../assets/user_profile.jpg'
import { API_KEY, value_converter } from '../../data'
import moment from 'moment'

const Playvideo = ({ videoID }) => {
  const [apidata, setApiData] = useState(null)
  const [channeldata, setchanneldata] = useState(null)
  const [comments, setComments] = useState([])

  // 1. Video Details Fetch Karne Ke Liye
  const feachVideodata = async () => {
    const videoDtails_url = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&id=${videoID}&key=${API_KEY}`
    await fetch(videoDtails_url)
      .then(res => res.json())
      .then(data => {
        if (data && data.items && data.items.length > 0) {
          setApiData(data.items[0]);
        }
      })
      .catch(err => console.error(err));
  }

  // 2. Channel Data Fetch Karne Ke Liye
  const feachotherdata = async () => {
    if (!apidata?.snippet?.channelId) return;

    const channeldata_url = `https://youtube.googleapis.com/youtube/v3/channels?part=snippet%2CcontentDetails%2Cstatistics&id=${apidata.snippet.channelId}&key=${API_KEY}`;
    await fetch(channeldata_url)
      .then(res => res.json())
      .then(data => {
        if (data && data.items && data.items.length > 0) {
          setchanneldata(data.items[0]);
        }
      })
      .catch(err => console.error(err));
  }

  // 3. Comments Fetch Karne Ke Liye (Sahi Function)
  const fetchComments = async () => {
    const comment_url = `https://youtube.googleapis.com/youtube/v3/commentThreads?part=snippet&maxResults=50&videoId=${videoID}&key=${API_KEY}`;
    await fetch(comment_url)
      .then(res => res.json())
      .then(data => {
        if (data && data.items) {
          setComments(data.items);
        }
      })
      .catch(err => console.error(err));
  }

  // Effect 1: Jab videoID badle, tab video aur comments dono fetch karo
  useEffect(() => {
    feachVideodata();
    fetchComments();
  }, [videoID])

  // Effect 2: Jab apidata aa jaye, tab channel details fetch karo
  useEffect(() => {
    feachotherdata();
  }, [apidata])

  return (
    <div className='play-video'>
      <iframe
        src={`https://www.youtube.com/embed/${videoID}?autoplay=1`}
        frameBorder="0"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      ></iframe>
      <h3>{apidata?.snippet?.title || "Title not available"}</h3>
      
      <div className='play-vidio-info'>
        <p>
          {apidata ? value_converter(apidata.statistics.viewCount) : "16k"} views &bull;{" "}
          {apidata ? moment(apidata.snippet.publishedAt).fromNow() : "2 days ago"}
        </p>
        <div>
          <span><img src={like} alt="Like" />{apidata ? value_converter(apidata.statistics.likeCount) : "125"}</span>
          <span><img src={dislike} alt="Dislike" />{apidata ? value_converter(apidata.statistics.dislikeCount) : "2"}</span>
          <span><img src={share} alt="Share" /> Share</span>
          <span><img src={save} alt="Save" /> Save</span>
        </div>
      </div>
      <hr/>
      <div className='publisher'>
        <img src={channeldata?.snippet?.thumbnails?.default?.url || jack} alt="" />
        <div>
          <p>{apidata?.snippet?.channelTitle || "Channel not available"}</p>
          <span>{channeldata ? value_converter(channeldata.statistics.subscriberCount) : "1M"} Subscribers</span>
        </div>
        <button>subscribe</button>
      </div>
      <div className='vid-description'>
        <p>{apidata?.snippet?.description ? apidata.snippet.description.slice(0, 250) : "No description available"}</p>
        <hr/>
        <h4>{apidata ? value_converter(apidata.statistics.commentCount) : "102"} comments</h4>
        
        {/* 4. Real Comments Map Function (Dynamic Rendering) */}
        {comments.map((item, index) => {
          const comment = item.snippet.topLevelComment.snippet;
          return (
            <div key={index} className='comment'>
              <img src={comment.authorProfileImageUrl || user_profile} alt='User Profile' />
              <div>
                <h3> {comment.authorDisplayName} <span>{moment(comment.publishedAt).fromNow()}</span></h3>
                <p>{comment.textDisplay}</p>
                <div className='comment-actions'>
                  <img src={like} alt="" />
                  <span>{value_converter(comment.likeCount)}</span>
                  <img src={dislike} alt="" />
                </div>
              </div>
            </div>
          );
        })}
        
      </div>
    </div>
  )
}

export default Playvideo