import axiosInstance from "../../axiosInstance";
import { API_ROUTES } from "../../api.routes";

export const allProducts = async (
    limit = 10,
    skip = 0,
    maxPrice = null
) => {
    const params = { limit, skip };

    if (maxPrice !== null && maxPrice !== undefined) {
        params.maxPrice = maxPrice;
    }

    return axiosInstance.get(API_ROUTES.PRODUCTS, {
        params
    });
};

export const productDetailsById = async ({ productId }) => {
    return axiosInstance.get(API_ROUTES.PRODUCT_BY_ID, {
        params: {
            id: productId
        }
    });
};