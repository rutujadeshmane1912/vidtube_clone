import { Routes ,Route } from 'react-router-dom';
import Navbar from './Components/Navbar/Navbar';
import logo from './logo.svg';
import Home from './pages/Home/Home';
import Video from './pages/Vidio/Video';
import { useState } from 'react';


function App() {
   const[sidebar,setSidebar] = useState(true);
  return (
    <>
    
    <div>
      <Navbar setSidebar={setSidebar} />
      <Routes>
        <Route path='/' element={<Home sidebar={sidebar} />}/>
        <Route path='/video/:categoryId/:videoId' element={<Video/>}/>
      </Routes>
    </div>
    
    
    
    </>
   
  );
}

export default App;
