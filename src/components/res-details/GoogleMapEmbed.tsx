import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useEffect } from "react";

type locationData = {
  city: string;
  area: string;
};

export default function GoogleMapEmbed({
  location,
  name,
}: {
  location: locationData;
  name: string;
}) {
  const address = `${name}, ${location.area}, ${location.city}`;

  const query = useMutation({
    mutationFn: async (address: string) => {
      const res = await axios.post(
        `${import.meta.env.VITE_BACKEND_ENDPOINT}/external/geocordinate`,
        {
          address,
        }
      );
      return res;
    },
    onError: (error) => {
      console.error("Error fetching location data:", error);
    },
  });

  useEffect(() => {
    if (address) {
      query.mutate(address);
    }
  }, [address]);

  if (query.isPending) {
    return (
      <div className="w-full h-[300px] mt-10 flex items-center justify-center">
        Loading map...
      </div>
    );
  }

  if (query.isError) {
    return (
      <div className="w-full h-[300px] mt-10 flex items-center justify-center">
        Error loading map
      </div>
    );
  }

  if (!query.data || !query.data?.data.data.results) {
    return (
      <div className="w-full h-[300px] mt-10 flex items-center justify-center">
        Loading map...
      </div>
    );
  }


  const lat = query?.data?.data.data.results.lat;
  const lng = query?.data?.data.data.results.lng;

  if (!lat || !lng) {
    return (
      <div className="w-full h-[300px] mt-10 flex items-center justify-center">
        Loading map...
      </div>
    );
  }
  const iframeSrc = `https://maps.google.com/maps?q=${lat},${lng}&z=15&output=embed`;

  return (
    <div className="w-full h-[300px] mt-10">
      <iframe
        title="Spago Location"
        className="w-full h-full rounded-md"
        src={iframeSrc}
        allowFullScreen
        loading="lazy"
      ></iframe>
    </div>
  );
}
