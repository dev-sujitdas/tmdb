import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import TopNav from './templates/TopNav'
import Dropdown from './templates/Dropdown'
import Cards from './templates/Cards'
import axios from '../utils/axios';
import InfiniteScroll from 'react-infinite-scroll-component';
import Loader from './templates/Loader';

const Tv = () => {
 const navigate = useNavigate()
    const { id } = useParams()
    const [isLoading, setIsLoading] = useState(true);
    const [category, setCategory] = useState('popular');
    const [page, setPage] = useState(1);
    const [tv, setTv] = useState([]);
    const [hasMore, setHasMore] = useState(true);

    const getTv = async () => {
        try {
            setIsLoading(true);
            const { data } = await axios.get(`/tv/${category}?page=${page}`);

            if (data.results.length > 0) {
                setTv(prev => [...prev, ...data.results]);
                setPage(prev => prev + 1);
                console.log(data.results)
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
        setTv([]);
    };

    useEffect(() => {
        refreshHandler();
    }, [category]);

    useEffect(() => {
        getTv();
    }, [page === 1]);

    return (
        <div className='w-full px-10 bg-[#101828]'>
            <div className='navbar w-full flex items-center justify-between'>
                <h2 onClick={() => navigate(-1)} className='text-blue-400 font-semibold text-lg flex gap-1 cursor-pointer'>
                    ← Back /<span className='text-zinc-500 cursor-auto'>{id || "Tv Shows"}</span>
                </h2>
                <div className='w-fit'>
                    <TopNav />
                </div>
                <div className='flex gap-5'>
                    <Dropdown
                        options={['airing_today', 'on_the_air', 'popular', 'top_rated']}
                        filter="Category"
                        change={(e) => setCategory(e.target.value)} />
                    {/* <Dropdown /> */}
                </div>
            </div>

            <div className='w-full h-full mt-10'>
                <InfiniteScroll
                    dataLength={tv.length}
                    loader={<Loader loading={isLoading} />}
                    hasMore={hasMore}
                    next={getTv}
                >
                    <Cards result={tv} title={"tv"} />
                </InfiniteScroll>
            </div>
        </div>
    )
}

export default Tv