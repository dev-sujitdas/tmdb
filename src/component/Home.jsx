import React, { useEffect, useState } from 'react';
import axios from '../utils/axios';
const TopNav = React.lazy(() => import('./templates/TopNav'));
const SideNav = React.lazy(() => import('./templates/SideNav'));
const Header = React.lazy(() => import('./templates/Header'));
const HorizontalCard = React.lazy(() => import('./templates/HorizontalCard'));

const Home = () => {
  document.title = 'TMDB | The Movie Database';

  const [wallpaper, setWallpaper] = useState(null);
  const [trending, setTrending] = useState([]);
  const [category, setCategory] = useState('all');
  // const [upcoming, setUpcoming] = useState([]);
  // const [popular, setPopular] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // 🎬 Wallpaper fetch
  useEffect(() => {
    const GetWallpaper = async () => {
      try {
        const { data } = await axios.get(`/trending/all/day`);
        const validResults = data.results.filter((item) => item.backdrop_path);
        const randomData = validResults[Math.floor(Math.random() * validResults.length)];
        setWallpaper(randomData);
      } catch (error) {
        console.error('Error fetching wallpaper:', error);
      }
    };

    GetWallpaper();
  }, []);

  // 🔥 Trending data
  useEffect(() => {
    const GetTrendings = async () => {
      try {
        setIsLoading(true);
        const { data } = await axios.get(`/trending/${category}/day`);
        setTrending(data.results);
      } catch (error) {
        console.error('Error fetching trending data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    GetTrendings();
  }, [category]);

  // ⏳ Upcoming movies
  // useEffect(() => {
  //   const GetUpcoming = async () => {
  //     try {
  //       const { data } = await axios.get(`movie/upcoming?language=en-US&page=1`);
  //       setUpcoming(data.results);
  //     } catch (error) {
  //       console.error('Error fetching upcoming movies:', error);
  //     }
  //   };

  //   GetUpcoming();
  // }, []); // ✅ runs only once

  // 🌟 Popular movies
  // useEffect(() => {
  //   const GetPopular = async () => {
  //     try {
  //       const { data } = await axios.get(`movie/popular`);
  //       setPopular(data.results);
  //     } catch (error) {
  //       console.error('Error fetching popular movies:', error);
  //     }
  //   };

  //   GetPopular();
  // }, []); // ✅ runs only once

  return (
    <div className="flex w-full h-full">
      <SideNav />
      <div className="content-body w-[85%] h-full overflow-x-hidden overflow-y-auto">
        <TopNav />

        {/* Wallpaper header */}
        {wallpaper && <Header result={wallpaper} />}

        {/* Trending section */}
        {trending.length > 0 && (
          <HorizontalCard
            result={trending}
            title="Trending"
            filter="Filter"
            change={(e) => setCategory(e.target.value)}
            state={true}
            options={['all', 'movie', 'tv']}
          />
        )}

        {/* Upcoming */}
        {/* {upcoming.length > 0 && <HorizontalCard result={upcoming} title="Upcoming Movies" />} */}

        {/* Popular */}
        {/* {popular.length > 0 && <HorizontalCard result={popular} title="Popular Movies" />} */}
      </div>
    </div>
  );
};

export default Home;
