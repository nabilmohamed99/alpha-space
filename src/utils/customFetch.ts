import axios from "axios"

const snapAPI ="https://api.spaceflightnewsapi.net/v4/articles/"

 export const snapaiCustomFetch= axios.create({
    baseURL: snapAPI,
});
