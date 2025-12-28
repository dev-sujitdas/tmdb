import React from 'react'


const Header = ({result}) => {
   
    return (
        <div className='w-full h-120 p-4'>
            <div className='w-full h-full  rounded-lg overflow-hidden relative'>
                {result && (
                    <img className='w-full h-full object-cover object-top ' src={`https://image.tmdb.org/t/p/original/${result.backdrop_path}`} alt="" />
                )}
                <div className='absolute bottom-0 left-0 p-4 w-full bg-[#00000080] '>
                    {result && (
                        <div className='w-[50%] flex items-center gap-5'>
                            <div className='h-full w-48 rounded-xl'>
                                <img className='h-full w-full rounded-lg' src={`https://image.tmdb.org/t/p/original/${result.poster_path}`} alt="" />
                            </div>
                            <div>
                            <h2 className='font-bold text-5xl text-white'>{result.title || result.original_title || result.original_name}</h2>
                            <p className='text-zinc-300 mt-2 text-lg'>{result.overview.slice(0, 160)}...</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default Header