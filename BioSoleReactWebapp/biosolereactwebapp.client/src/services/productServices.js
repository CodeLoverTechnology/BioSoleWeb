import api from "./api"

export const baseurl = "http://localhost:5152/";

export const getBiosolProductList = async () => {
    const responce = await api.get('/BiosolProduct/GetProductList');
    return responce.data;
};

export const getProductDetails = async (id) => {
    const responce = await api.get(`/BiosolProduct/GetProductDetails/${id}`);
    return responce.data;
};


export const createContactUs = async (data) => {
    const responce = await api.post('/BiosolContact/addcontact', data);
    return responce.data;
};
