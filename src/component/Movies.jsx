import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import TopNav from './templates/TopNav'
import Dropdown from './templates/Dropdown'
import Cards from './templates/Cards'
import axios from '../utils/axios';
import InfiniteScroll from 'react-infinite-scroll-component';
import Loader from './templates/Loader';

const Movies = () => {
    const navigate = useNavigate()
    const { id } = useParams()
    const [isLoading, setIsLoading] = useState(true);
    const [category, setCategory] = useState('popular');
    const [page, setPage] = useState(1);
    const [movie, setMovie] = useState([]);
    const [hasMore, setHasMore] = useState(true);

    const getMovie = async () => {
        try {
            setIsLoading(true);
            const { data } = await axios.get(`/movie/${category}?page=${page}`);

            if (data.results.length > 0) {
                setMovie(prev => [...prev, ...data.results]);
                setPage(prev => prev + 1);
            } else {
                setHasMore(false)
            }
        } catch (error) {
            console.error('Error fetching popular data:', error);
        } finally {
            setIsLoading(false);
        }
    }

    const refreshHandler = () => {
        setPage(1);
        setHasMore(true);
        setMovie([]);
    };

    useEffect(() => {
        refreshHandler();
    }, [category]);

    useEffect(() => {
        getMovie();
    }, [page === 1]);

    return (
        
        <div className='w-full px-10 bg-[#101828]'>
            <div className='navbar w-full flex items-center justify-between'>
                <h2 onClick={() => navigate(-1)} className='text-blue-400 font-semibold text-lg flex gap-1 cursor-pointer'>
                    ← Back /<span className='text-zinc-500 cursor-auto'>{id || "Movies"}</span>
                </h2>
                <div className='w-fit'>
                    <TopNav />
                </div>
                <div className='flex gap-5'>
                    <Dropdown
                        options={['popular', 'top_rated', 'upcoming', 'now_playing']}
                        filter="Category"
                        change={(e) => setCategory(e.target.value)} />
                    {/* <Dropdown /> */}
                </div>
            </div>

            <div className='w-full h-full mt-10'>
                <InfiniteScroll
                    dataLength={movie.length}
                    loader={<Loader loading={isLoading} />}
                    hasMore={hasMore}
                    next={getMovie}
                >
                    <Cards result={movie} title={"movie"} />
                </InfiniteScroll>
            </div>
        </div>
    )
}

export default Movies