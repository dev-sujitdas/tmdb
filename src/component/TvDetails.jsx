import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { loadTv, removeDetails } from '../store/reducers/TvSlice';
import { Link, Outlet, useLocation, useNavigate, useParams } from 'react-router-dom';
import { asyncLoadtv } from '../store/actions/TvAction';
import Loader from "../component/templates/Loader"
import HorizontalCard from "../component/templates/HorizontalCard";

const TvDetails = () => {
 const { id } = useParams();
  const { pathname } = useLocation()
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const dispatch = useDispatch();

  const { info } = useSelector(state => state.tv);

  useEffect(() => {
    dispatch(asyncLoadtv(id))

    return () => dispatch(removeDetails());
  }, [id])

  return (
    info ?
      <section
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,.2), rgba(0,0,0,.5), rgba(0,0,0,.8)), 
          url("https://image.tmdb.org/t/p/original/${info.detail.backdrop_path}")`,
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
        className="w-full min-h-screen"
      >
        <div className='w-full h-full px-10 py-5'>
          <h2 onClick={() => navigate(-1)} className="text-blue-400 font-semibold text-lg flex gap-1 cursor-pointer">
           ← Back /<span className="text-zinc-500 cursor-auto">{'Tv Show'}</span>
          </h2>
          <div className='w-full flex justify-between p-10'>
            <div className='w-[20%] h-120 rounded-xl '>
              <img src={`https://image.tmdb.org/t/p/original/${info.detail.poster_path}`} className='h-full w-full object-cover object-center rounded-xl' />
            </div>
            <div className='w-[78%]'>
              <div className='w-1/2'>
                <h2 className='text-white text-6xl font-bold'>{info.detail.title || info.detail.original_title}</h2>
                <h3 className='text-zinc-100 mt-5 text-2xl font-semibold'>Overview:</h3>
                <h3 className='text-zinc-200 mt-1 text-lg'>{info.detail.overview}</h3>
                <h3 className='text-zinc-100 mt-5 text-2xl font-semibold'>Release Date:</h3>
                <h3 className='text-yellow-400 mt-1 text-lg font-semibold'>{info.detail.release_date}</h3>
                <Link to={`${pathname}/trailer`} >
                  <div className='w-fit py-2 px-4 rounded-lg bg-blue-500 text-white font-semibold mt-5'>Watch Trailer</div>
                </Link>
              </div>
              {
                info.watchProviders && <div className='space-y-3 mt-5'>
                  {info.watchProviders.flatrate && info.watchProviders.flatrate.map((f, i) => (
                    <div className='flex gap-4 items-center'>
                      <h2 className='text-white font-semibold text-xl'>Available on:</h2>
                      <div className='flex gap-2 items-center'>
                        <img key={i} src={`https://image.tmdb.org/t/p/original/${f.logo_path}`} className='rounded-xl h-12 w-12' />
                      </div>
                    </div>
                  ))
                  }
                  {info.watchProviders.buy && info.watchProviders.buy.map((b, i) => (
                    <div className='flex gap-4 items-center'>
                      <h2 className='text-white font-semibold text-xl'>Available to Buy:</h2>
                      <div className='flex gap-2 items-center'>
                        <img key={i} src={`https://image.tmdb.org/t/p/original/${b.logo_path}`} className='rounded-xl h-12 w-12' />
                      </div>
                    </div>
                  ))
                  }
                  {info.watchProviders.rent && info.watchProviders.rent.map((r, i) => (
                    <div className='flex gap-4 items-center'>
                      <h2 className='text-white font-semibold text-xl'>Available to Rent:</h2>
                      <div className='flex gap-2 items-center'>
                        <img key={i} src={`https://image.tmdb.org/t/p/original/${r.logo_path}`} className='rounded-xl h-12 w-12' />
                      </div>
                    </div>
                  ))
                  }
                </div>
              }
            </div>
          </div>
          <div>
            {info.detail.seasons &&  
            <div>
              <h2 className='text-zinc-100 font-bold text-3xl'>Seasons</h2>
              <div className='w-full flex gap-10 mt-5'>
                {info.detail.seasons.map((s, i) => (
                  <div>
                    <div key={i} className='w-48 h-56 overflow-hidden rounded-xl'>
                      <img src={`https://image.tmdb.org/t/p/original/${s.poster_path}`} className='object-cover h-full w-full rounded-xl duration-300 hover:scale-105' />
                    </div>
                    <h2 className='text-white font-semibold text-xl'>{s.name}</h2>
                  </div>
                ))}
              </div>
            </div>
            }

            {info.recommendation && (
              <div>
                <h2 className='text-zinc-100 font-bold text-3xl mt-5'>
                  {info.recommendation.length > 0 ? "Recommendation" : info.similar.length > 0 ? "Similar" : ""}
                </h2>
                <HorizontalCard result={info.recommendation.length > 0 ? info.recommendation : info.similar} />
              </div>
            )}
            <Outlet/>
          </div>
        </div>
      </section>
      : <Loader loading={isLoading} />
  )
}

export default TvDetails