import React from 'react'
import { Link } from 'react-router-dom'


const navitems = [
    {
        title: "New Feeds",
        items: [
            { name: "Trending", link: "/trendings", icon: "ri-fire-fill" },
            { name: "Popular", link: "/popular", icon: "ri-star-fill" },
            { name: "Movies", link: "/movies", icon: "ri-movie-2-fill" },
            { name: "Tv Shows", link: "/tv", icon: "ri-tv-fill" },
            // { name: "People", link: "", icon: "ri-team-fill" },
        ]
    },
    {
        title: "Website Information",
        items: [
            { name: "About", link: "", icon: "ri-info-i" },
            { name: "Contact", link: "", icon: "ri-phone-fill" },
        ]
    }
];


const SideNav = () => {
    return (
        <div className='side-nav w-[15%] h-full px-10 py-5 border-r border-zinc-600'>
            <div className='flex gap-3 items-center'>
                <img className='h-10 w-10' src="/video.png" alt="" />
                <h1 className='text-white font-bold text-3xl'>TMDB</h1>
            </div>
            <nav className='flex flex-col'>

                {navitems.map((items, index) => (
                    <div key={index}>
                        <h1 className='mt-10 mb-5 text-zinc-100 text-xl'>{items.title}</h1>
                        {items.items.map((item, i) => (
                            <Link key={i} to={item.link} className='flex gap-2 text-zinc-400 text-lg mb-4 font-semibold cursor-pointer hover:bg-[#706DF6] p-3 rounded-xl hover:text-white duration-300'>
                                <i className={`${item.icon}`}></i>{item.name}
                            </Link>
                        ))}
                        {index !== navitems.length - 1 && (
                            <hr className='text-zinc-500 my-5' />
                        )}
                    </div>
                ))}

            </nav>
        </div>
    )
}

export default SideNav