import axios from "../../utils/axios";
import { loadMovie } from "../reducers/MovieSlice";
export {removeDetails} from "../reducers/MovieSlice";

export const asyncLoadMovie  = (id)=> async (dispatch, getState)=>{

    try {
        const detail = await axios.get(`/movie/${id}`);
        const externalId = await axios.get(`/movie/${id}/external_ids`);
        const recommendation = await axios.get(`/movie/${id}/recommendations`);
        const similar = await axios.get(`/movie/${id}/similar`);
        const videos = await axios.get(`/movie/${id}/videos`);
        const watchProviders = await axios.get(`/movie/${id}/watch/providers`);

        let allDetails = {
            detail: detail.data,
            externalId: externalId.data,
            recommendation: recommendation.data.results,
            similar: similar.data.results,
            videos: videos.data.results.find(m => m.type === "Trailer"),
            watchProviders: watchProviders.data.results.IN
        };
        dispatch(loadMovie(allDetails))
        console.log(allDetails);
        
    } catch (error) {
        console.log("Error: ", error)
    }

}