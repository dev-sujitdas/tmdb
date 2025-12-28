import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    info: null
};

export const movieSlice = createSlice({
    name: 'movie',
    initialState,
    reducers: {
        loadMovie: (state, action)=>{
            state.info = action.payload;
        },
        removeDetails: (state)=>{
            state.info = null;
        },
    }
});

export const {loadMovie, removeDetails} = movieSlice.actions;

export default movieSlice.reducer