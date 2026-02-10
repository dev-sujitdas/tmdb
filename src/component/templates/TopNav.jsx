import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from '../../utils/axios';

const TopNav = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [showResults, setShowResults] = useState(false)


  const handleChange = (e) => {
    const value = e.target.value
    setSearchQuery(value)
    setShowResults(value.trim().length > 0)
  }

  const clearSearch = () => {
    setSearchQuery('')
    setShowResults(false)
    setSearchResults([])
  }

  const GetData = async () => {
    if (!searchQuery.trim()) return
    try {
      const { data } = await axios.get(`/search/multi?query=${searchQuery}`)
      setSearchResults(data.results || [])
      console.log(data)
    } catch (error) {
      console.log("Error", error)
    }
  }

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      GetData()
    }, 500)

    return () => clearTimeout(delayDebounce)
  }, [searchQuery])


  return (
    <div className='w-full flex justify-center items-center p-3'>
      <div className='w-160 relative'>
        <div className='w-full flex justify-center items-center gap-2'>
          <i className='ri-search-line text-zinc-400 text-2xl'></i>

          <input
            type='text'
            value={searchQuery}
            onChange={handleChange}
            placeholder='Search anything...'
            className='w-full border border-zinc-700 bg-zinc-800 rounded-xl p-2 text-white outline-none focus:border-blue-500 transition'
          />

          {searchQuery && (
            <button onClick={clearSearch} className='w-8'>
              <i className='ri-close-fill text-3xl text-zinc-400 hover:text-white transition'></i>
            </button>
          )}
        </div>
        {showResults && searchResults.length > 0 && (
          <div className='absolute left-0 mt-2 w-full max-h-[50vh] overflow-y-auto bg-zinc-900 border border-zinc-700 rounded-xl shadow-lg p-3 space-y-2 z-999'>
            {searchResults.map((R, i) => (
              <Link
                key={i}
                to={`/${R.media_type}/details/${R.id}`}
                className="w-full flex items-end gap-5 p-2 border-t border-b border-zinc-700"
              >
                <img
                  src={R.poster_path || R.profile_path ? `https://image.tmdb.org/t/p/original/${R.poster_path || R.profile_path}` : '/noimg.jpg'}
                  alt={R.original_title || R.name}
                  className='w-24 h-24 rounded-xl object-cover'
                />
                <h3 className='text-zinc-200 font-semibold capitalize text-lg'>
                  {R.original_title || R.name || R.title}
                </h3>
              </Link>
            ))}
          </div>
        )}

      </div>
    </div>
  )
}

export default TopNav
