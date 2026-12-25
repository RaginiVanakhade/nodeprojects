const BASE_URL = "http://localhost:5000";

export const getImageUrl = (url) => {

    if (!url) {
        return "/images/placeholder.jpg";
    }

    if (url.startsWith("http")) {
        return url;
    }

    return `${BASE_URL}${url}`;
};