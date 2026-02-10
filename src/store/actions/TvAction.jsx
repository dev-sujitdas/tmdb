import axios from "../../utils/axios";
import { loadTv } from "../reducers/TvSlice";
export {removeDetails} from "../reducers/TvSlice";

export const asyncLoadtv  = (id)=> async (dispatch, getState)=>{
    try {
        const detail = await axios.get(`/tv/${id}`);
        const externalId = await axios.get(`/tv/${id}/external_ids`);
        const recommendation = await axios.get(`/tv/${id}/recommendations`);
        const similar = await axios.get(`/tv/${id}/similar`);
        const videos = await axios.get(`/tv/${id}/videos`);
        const watchProviders = await axios.get(`/tv/${id}/watch/providers`);

        let allDetails = {
            detail: detail.data,
            externalId: externalId.data,
            recommendation: recommendation.data.results,
            similar: similar.data.results,
            videos: videos.data.results.find(m => m.type === "Trailer"),
            watchProviders: watchProviders.data.results.IN
        };
        dispatch(loadTv(allDetails))
        console.log(allDetails);
        
    } catch (error) {
        console.log("Error: ", error)
    }
}