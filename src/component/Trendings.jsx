import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
const TopNav = React.lazy(() => import('./templates/TopNav'));
const Dropdown = React.lazy(() => import('./templates/Dropdown'));
const Cards = React.lazy(() => import('./templates/Cards'));
import axios from '../utils/axios';
import InfiniteScroll from 'react-infinite-scroll-component';
import Loader from './templates/Loader';

const Trendings = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [trending, setTrending] = useState([]);
  const [category, setCategory] = useState('all');
  const [duration, setDuration] = useState('day');
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const navigate = useNavigate();
  const { id } = useParams();

  const GetTrendings = async () => {
    try {
      setIsLoading(true);
      const { data } = await axios.get(`/trending/${category}/${duration}?page=${page}`);

      if (data.results.length > 0) {
        setTrending((prev) => [...prev, ...data.results]);
        setPage((prev) => prev + 1); // ✅ prevents stale state issues
      } else {
        setHasMore(false);
      }
    } catch (error) {
      console.error('Error fetching trending data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const refreshHandler = () => {
    setPage(1);
    setHasMore(true);
    setTrending([]);
  };

  // ✅ When category/duration changes, reset everything
  useEffect(() => {
    refreshHandler();
  }, [category, duration]);

  // ✅ Trigger fetch when page resets (or first mount)
  useEffect(() => {
    GetTrendings();
  }, [page === 1, category, duration]); // ensures first fetch after reset

  return (
    <div className="w-full px-10 bg-[#101828]">
      <div className="navbar w-full flex items-center justify-between">
        <h2
          onClick={() => navigate(-1)}
          className="text-blue-400 font-semibold text-lg flex gap-1 cursor-pointer"
        >
          ← Back /<span className="text-zinc-500 cursor-auto">{id || 'Trendings'}</span>
        </h2>

        <div className="w-fit">
          <TopNav />
        </div>

        <div className="flex gap-5">
          <Dropdown
            options={['all', 'movie', 'tv']}
            filter="Category"
            change={(e) => setCategory(e.target.value)}
          />
          <Dropdown
            options={['day', 'week']}
            filter="Duration"
            change={(e) => setDuration(e.target.value)}
          />
        </div>
      </div>

      <div className="w-full h-full p-5 mt-10">
        <InfiniteScroll
          dataLength={trending.length}
          loader={<Loader loading={isLoading} />}
          hasMore={hasMore}
          next={GetTrendings}
        >
          <Cards result={trending} title={category} />
        </InfiniteScroll>
      </div>
    </div>
  );
};

export default Trendings;
