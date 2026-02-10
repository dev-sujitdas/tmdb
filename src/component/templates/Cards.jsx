import React from 'react'
import { Link } from 'react-router-dom'

const Cards = ({ result, title }) => {

    return (

        <div className='flex flex-wrap gap-10 justify-center items-center py-10'>
            {result.map((card, index) => {
                const titles = card.title || card.original_title || card.name
                const shortTitle = titles.length >= 22 ? `${titles.slice(0, 20)}...` : titles
                return (
                    <Link key={index} to={`/${result.media_type || title}/details/${card.id}`}>
                        <div className='w-56 h-96 shrink-0 cursor-pointer relative'>
                            <div className='absolute -right-2 -top-2 w-10 h-10 rounded-full bg-yellow-600 flex justify-center items-center z-50 font-semibold text-white'>
                                {(card.vote_average * 10).toFixed()} <sup className='text-xs'>%</sup>
                            </div>
                            <div className='w-full h-74 overflow-hidden rounded-xl shadow-[8px_17px_38px_2px_rgba(0,0,0,.5)]'>
                                <img src={`https://image.tmdb.org/t/p/original/${card.poster_path || card.backdrop_path}`} className='object-cover h-full w-full rounded-xl duration-300 hover:scale-105' />
                            </div>
                            <h2 className='text-base font-semibold text-zinc-200 mt-1'>{shortTitle}</h2>
                            <h4 className='text-sm text-zinc-400 flex justify-between items-center'>
                                <span>{card.release_date || card.first_air_date}</span>
                                <span className='text-amber-500 capitalize bg-zinc-700 w-12 text-center rounded'>{card.media_type}</span>
                            </h4>
                        </div>
                    </Link>
                )
            })}
        </div>
    )
}

export default Cards