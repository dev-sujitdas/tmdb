import { configureStore } from '@reduxjs/toolkit'
import  movieReducer  from './reducers/MovieSlice'
import tvReducer from './reducers/TvSlice'

export default configureStore({
  reducer: {
    movie: movieReducer,
    tv: tvReducer
  },
})