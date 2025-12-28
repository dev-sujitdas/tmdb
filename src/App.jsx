import React, { useState, useEffect, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import Loader from './component/templates/Loader'
import "./App.css"
const Home = React.lazy(() => import('./component/Home'));
const Trendings = React.lazy(() => import('./component/Trendings'));
const Popular = React.lazy(() => import('./component/Popular'));
import Movies from './component/Movies';
import MovieDetails from './component/MovieDetails';
import Tv from './component/Tv';
import TvDetails from './component/TvDetails';

const App = () => {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadApp = async () => {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      setIsLoading(false);
    };
    loadApp();
  }, []);

  return (
    <div className='w-full h-screen bg-gray-900'>
      {isLoading ? <Loader loading={isLoading} /> : (
        <Suspense fallback={<Loader loading={isLoading} />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/trendings" element={<Trendings />} />
            <Route path="/popular" element={<Popular />} />
            <Route path='/movies' element={<Movies />} />
            <Route path='/movies/details/:id' element={<MovieDetails />} />
            <Route path="/tv" element={<Tv />} />
            <Route path='/tv/details/:id' element={<TvDetails />} />
          </Routes>
        </Suspense>
      )}
    </div>
  )
}

export default App