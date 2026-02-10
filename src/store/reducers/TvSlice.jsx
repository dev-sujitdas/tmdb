import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    info: null
};

export const tvSlice = createSlice({
    name: 'tv',
    initialState,
    reducers: {
        loadTv: (state, action)=>{
            state.info = action.payload;
        },
        removeDetails: (state)=>{
            state.info = null;
        },
    }
});

export const {loadTv, removeDetails} = tvSlice.actions;

export default tvSlice.reducer