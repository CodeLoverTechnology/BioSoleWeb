import api from "./api"

export const baseurl = "http://localhost:5152/";

export const getBlogList = async (catogery) => {
    const responce = await api.get(`/Blogs/getblogsbycatogery/${catogery}`);
    return responce.data;
};

export const getBlogDetails = async (id) => {
    const responce = await api.get(`/Blogs/GetBlogDetails/${id}`);
    return responce.data;
};