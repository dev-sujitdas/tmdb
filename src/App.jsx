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
import TrendingDetails from './component/TrendingDetails';
import Trailer from "./component/templates/Trailer";

const App = () => {
  const [isLoading, setIsLoading] = useState(true);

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
            <Route path="/trendings/details/:id" element={<TrendingDetails />} />
            <Route path="/popular" element={<Popular />} />
            <Route path='/movie' element={<Movies />} />
            <Route path='/movie/details/:id' element={<MovieDetails />} >
              <Route path='/movie/details/:id/trailer' element={<Trailer />} />
            </Route>
            <Route path="/tv" element={<Tv />} />
            <Route path='/tv/details/:id' element={<TvDetails />} >
              <Route path='/tv/details/:id/trailer' element={<Trailer />} />
            </Route>
          </Routes>
        </Suspense>
      )}
    </div>
  )
}

export default App