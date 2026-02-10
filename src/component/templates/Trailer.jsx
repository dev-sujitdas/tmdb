import React from 'react'
// import ReactPlayer from "react-player";
import { useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import notfound from "../../../public/404.png"

const Trailer = () => {
  const { pathname } = useLocation()
  const navigate = useNavigate();
  const category = pathname.includes("movie") ? "movie" : "tv"
  const trailer = useSelector(state => state[category].info.videos);
  console.log(category, trailer.key)

  return (trailer ?
    <div className='fixed top-0 left-0 h-screen w-full bg-[rgba(0,0,0,0.8)] z-999 flex justify-center items-center'>
      <div className='relative w-7xl h-[800px]'>
        <div onClick={() => navigate(-1)} className='absolute -top-2 -right-2 px-2 py-1 bg-white rounded-full cursor-pointer'>
          <i class="ri-close-large-line text-2xl"></i>
        </div>
        <iframe
          className="w-full h-full"
          src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1&mute=0&rel=0&modestbranding=1&playsinline=1`}
          title="YouTube trailer"
          frameBorder="0"
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      </div>
    </div> : <img src={notfound} alt="" />
  )
}

export default Trailer



