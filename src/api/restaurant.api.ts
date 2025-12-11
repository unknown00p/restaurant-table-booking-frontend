import axios from "axios";

type restaurntSearchData = {
  searchInput: string | null;
  people: number | null;
  reservationDate: string | null;
  reservationTime: string | null;
};

export const searchRestaurant = async ({
  searchInput,
  people,
  reservationDate,
  reservationTime,
}: restaurntSearchData) => {
  const res = await axios.post(
    `${import.meta.env.VITE_BACKEND_ENDPOINT}/restaurant/SearchRestaurant`,
    {
      searchTerm: searchInput,
      people,
      reservationDate,
      reservationTime,
    }
  );
  return res;
};

export const getRatingOfRestaurant = async ({
  restaurantId,
}: {
  restaurantId: string;
}) => {
  const res = await axios.get(
    `${
      import.meta.env.VITE_BACKEND_ENDPOINT
    }/restaurant/getRatingOfRestaurant/${restaurantId}`
  );

  return res;
};

export const getRestaurantById = async ({
  restaurantId,
}: {
  restaurantId: string;
}) => {
  const res = await axios.get(
    `${
      import.meta.env.VITE_BACKEND_ENDPOINT
    }/restaurant/getRestaurantById/${restaurantId}`
  );

  return res;
};
