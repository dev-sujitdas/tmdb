import React from 'react'
import Dropdown from './Dropdown'
import { BiSolidCameraMovie } from "react-icons/bi";
import { RiTvFill } from "react-icons/ri";
import { Link } from 'react-router-dom';

const HorizontalCard = ({ result, title, state, options, change }) => {
    console.log(result)
    return (
        <div className='w-full p-4 '>
            <div className='flex justify-between items-center'>
                <h2 className='text-3xl font-semibold text-zinc-200'>{title}</h2>
                {state && <Dropdown options={options} change={change} />}
            </div>

            <div className='w-full p-2 mt-5 flex flex-nowrap overflow-x-auto overflow-y-hidden gap-5'>
                {result.map((card, i) => {
                    const titles = card.title || card.original_title || card.name
                    const shortTitle = titles.length >= 22 ? `${titles.slice(0, 20)}...` : titles
                    return (
                        <Link  key={i} to={`/${card.media_type}/details/${card.id}`} >
                            <div className='w-44 h-74 shrink-0 cursor-pointer relative'>
                                {card.media_type && <div className='absolute w-10 h-10 rounded-full  bg-slate-700 flex justify-center items-center -top-2 -right-2 z-777'>
                                    <h4 className='text-2xl'><span className='text-[#3B85EB] capitalize text-center'>
                                        {card.media_type === "movie" ? (<BiSolidCameraMovie />) : card.media_type === "tv" ? (<RiTvFill />) : ""}
                                    </span></h4>
                                </div>}
                                <div className='w-full h-56 overflow-hidden rounded-xl'>
                                    <img src={`https://image.tmdb.org/t/p/original/${card.poster_path}`} className='object-cover h-full w-full rounded-xl duration-300 hover:scale-105' />
                                </div>
                                <h2 className='text-base font-semibold text-zinc-200 mt-1'>{shortTitle}</h2>
                                <h4 className='text-sm text-zinc-400 flex justify-between items-center'>
                                    <span>{card.release_date || card.first_air_date}</span>
                                    {/* <span className='text-amber-500 capitalize'>{card.media_type}</span>*/}
                                </h4>
                            </div>
                        </Link>
                    )
                })}

            </div>
        </div>
    )
}

export default HorizontalCard