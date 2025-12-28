import axios from "axios";

const instance = axios.create({
    baseURL: "https://api.themoviedb.org/3",
    headers: {
        accept: 'application/json',
        Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJjZjEyM2ZhZGFjMTg3ZTJiMzRhOGUyMGEzYmY4Y2IzOSIsIm5iZiI6MTc2MDM0MTM3OC41OTMsInN1YiI6IjY4ZWNhZDgyNzBhMjM5YTllMWEyMTU5NCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.Itg4o9fgXhnoNTScady5hbgpsq87y0gg_j-BmCdGcCM'
    }
})

export default instance
