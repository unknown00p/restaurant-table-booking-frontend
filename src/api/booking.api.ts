import axios from "axios";
import {
  bookingDataType,
  DineLocationProps,
  reserveTableForBookingProps,
} from "../types";

export const selectDineLocation = async ({
  restaurantId,
  people,
  reservationDate,
  reservationTime,
}: DineLocationProps) => {
  try {
    const res = await axios.post(
      `${import.meta.env.VITE_BACKEND_ENDPOINT}/booking/selectDineLocation`,
      {
        restaurantId,
        people,
        reservationDate,
        reservationTime,
      }
    );

    return res;
  } catch (error) {
    console.log(error);
  }
};

export const bookTable = async ({
  restaurantId,
  tableId,
  reservationDate,
  reservationTime,
  partySize,
  firstName,
  lastName,
  email,
  phone,
  SpecialOccasion,
  AccessibilityNeeds,
}: bookingDataType) => {
  try {
    const res = await axios.post(
      `${import.meta.env.VITE_BACKEND_ENDPOINT}/booking/bookTable`,
      {
        restaurantId,
        partySize,
        reservationDate,
        reservationTime,
        tableId,
        firstName,
        lastName,
        email,
        phone,
        SpecialOccasion,
        AccessibilityNeeds,
      },
      {
        withCredentials: true,
      }
    );

    return res;
  } catch (error) {
    if (error) {
      throw error;
    }
  }
};

export const reserveTableForBooking = async ({
  restaurantId,
  tableId,
}: reserveTableForBookingProps) => {
  try {
    const res = await axios.post(
      `${import.meta.env.VITE_BACKEND_ENDPOINT}/booking/reserveTableForBooking`,
      {
        restaurantId,
        tableId,
      },
      {
        withCredentials: true,
      }
    );

    return res;
  } catch (error) {
    console.log(error);
  }
};

export const unLockReservedTable = async ({ tableId }: { tableId: string }) => {
  try {
    const res = await axios.post(
      `${import.meta.env.VITE_BACKEND_ENDPOINT}/booking/unLockTableForBooking`,
      {
        tableId,
      },
      {
        withCredentials: true,
      }
    );

    return res;
  } catch (error) {
    console.log(error);
  }
};
