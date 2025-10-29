const {default:axiosClient} = require('./axiosClient');


const addToCart = (data) => axiosClient.post('/carts', data);


const getUserCartItems = (email) =>
  axiosClient.get(
    `carts?populate[products][populate]=images&filters[email][$eq]=${email}`
  );

  const getDeleteCartItem = (id) => axiosClient.delete(`/carts/${id}`);
export default {
    addToCart,
    getUserCartItems,
    getDeleteCartItem,
};