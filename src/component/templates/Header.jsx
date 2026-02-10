import React from 'react'
import { Link, useLocation } from 'react-router-dom'


const Header = ({ result }) => {

    return (
        <div className='w-full h-120 p-4'>
            <div className='w-full h-full  rounded-lg overflow-hidden relative'>
                {result && (
                    <img className='w-full h-full object-cover object-top ' src={`https://image.tmdb.org/t/p/original/${result.backdrop_path}`} alt="" />
                )}
                <div className='absolute bottom-0 left-0 p-4 w-full bg-[#00000080] flex justify-between '>
                    {result && (
                        <div className='w-[50%] flex  gap-5'>
                            <div className='h-40 w-52 rounded-xl'>
                                <img className='h-full w-full rounded-lg' src={`https://image.tmdb.org/t/p/original/${result.poster_path}`} alt="" />
                            </div>
                            <div>
                                <h2 className='font-bold text-5xl text-white'>{result.title || result.original_title || result.original_name}</h2>
                                <p className='text-zinc-300 mt-2 text-lg'>{result.overview.slice(0, 160)}... <Link to={`/${result.media_type}/details/${result.id}`}>more</Link> </p>
                                <div className='flex gap-3 items-end'>
                                    <Link to={`/${result.media_type}/details/${result.id}/trailer`}>
                                        <button className='px-3 py-2 bg-blue-500 hover:bg-blue-600 duration-300 transition-all text-white rounded-lg mt-2 text-sm cursor-pointer'>Watch Trailer</button>
                                    </Link>
                                    <div className='flex flex-col justify-center mt-1'>
                                        <h3 className='text-yellow-500 text-base'>{result.release_date || result.first_air_date}</h3>
                                        <h3 className='text-yellow-500 text-sm capitalize'>{result.media_type === "movie" ? "Movie" : "Tv Show"}</h3>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default Header