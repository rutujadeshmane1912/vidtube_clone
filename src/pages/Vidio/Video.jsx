import React from 'react'
import './Vidio.css'
import Playvideo from '../../Components/playvidio/Playvideo'
import Recommanded from '../../Components/Recommended/Recommanded'
import { useParams } from 'react-router-dom'

const Vidio = () => {

  const { categoryId, videoId } = useParams()

  return (
    <div className='play-container'>
      <Playvideo videoID={videoId} />
      <Recommanded categery={categoryId} />
    </div>
  )
}

export default Vidio