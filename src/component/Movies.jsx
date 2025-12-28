import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import TopNav from './templates/TopNav'
import Dropdown from './templates/Dropdown'
import Cards from './templates/Cards'

const Movies = () => {
    const navigate = useNavigate()
    const { id } = useParams()
    
    return (
        <div className='w-full px-10'>
            <div className='navbar w-full flex items-center justify-between'>
                <h2 onClick={() => navigate(-1)} className='text-blue-400 font-semibold text-lg flex gap-1 cursor-pointer'>
                    Home /<span className='text-zinc-500 cursor-auto'>{id || "Movies"}</span>
                </h2>
                <div className='w-fit'>
                    <TopNav />
                </div>
                <div className='flex gap-5'>
                    <Dropdown />
                    <Dropdown />
                </div>
            </div>

            <div className='w-full h-full mt-10'>
                {/* <Cards /> */}
            </div>
        </div>
    )
}

export default Movies