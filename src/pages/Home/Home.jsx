import React ,{useState} from 'react'
import './Home.css'
import Sidebar from '../../Components/sidebar/Sidebar'
import Feed from '../../Components/feed/Feed'


const Home = ({ sidebar }) => {
  const[categery,setCategory] = useState(0);
  return (
    <>
    <Sidebar sidebar={sidebar}   categery={categery}  setCategory={setCategory} />
    <div  className={`container ${sidebar ? '' : 'large-container'}`} >
   <Feed   categery={categery}   />
    </div>
    </>
  )
}

export default Home
