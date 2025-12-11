import { useQuery } from "@tanstack/react-query";
import { useSearchParams, useParams, Link } from "react-router-dom";
import { selectDineLocation } from "../api/booking.api";
import Layout from "../components/layout/Layout";
import { convertToAmPm } from "../utils/convertToAmPm";
import { getRestaurantById } from "../api/restaurant.api";

function SelectDineLocation() {
  const [searchParams] = useSearchParams();
  const restaurantId = useParams()?.restaurantId;
  const date = searchParams.get("date") ?? "";
  const time = searchParams.get("time") ?? "";
  const partySize = searchParams.get("partySize") ?? "";
  const diningDuration = searchParams.get("diningDuration") ?? "";
  const searchQueryKey = [restaurantId, date, time, partySize];

  const { data, isLoading, error } = useQuery({
    queryKey: ["selectDineLocation", searchQueryKey],
    queryFn: async () => {
      return await selectDineLocation({
        people: Number(partySize),
        reservationDate: date,
        reservationTime: time,
        restaurantId: String(restaurantId),
      });
    },
    refetchOnMount: false,
  });

  const {
    data: ResData,
    isLoading: ResIsLoading,
    error: ResError,
  } = useQuery({
    queryKey: ["getRestaurantById", searchQueryKey],
    queryFn: async () => {
      return await getRestaurantById({
        restaurantId: String(restaurantId),
      });
    },
    refetchOnMount: false,
  });

  // if (isLoading || ResIsLoading) {
  //   return <div>Loading...</div>;
  // }

  return (
    <Layout>
      {isLoading || ResIsLoading ? (
        <div className="flex justify-center items-center py-16">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
        </div>
      ) : (
        <div className="max-w-2xl mx-auto p-6 text-gray-900 dark:text-gray-100 pt-32 pb-14">
          <div className="mb-6 flex items-start gap-4">
            <img
              src={ResData?.data.data.mainImage}
              className="w-28 rounded-md"
              alt=""
            />
            <div className="mb-6">
              <h2 className="text-2xl font-semibold">
                {ResData?.data.data.name}
              </h2>
              <div className="flex items-center text-gray-600 dark:text-gray-400 mt-2 space-x-4">
                <span>📅 {date}</span>
                <span>🕓 {convertToAmPm(time)}</span>
                <span>
                  👥{" "}
                  {partySize == "1"
                    ? partySize + " Person"
                    : partySize + " Peoples"}
                </span>
              </div>
            </div>
          </div>

          <h3 className="text-lg font-medium mb-4">
            Available seating options
          </h3>

          {data?.data.data.map((section: any, i: number) => (
            <div key={i} className="mb-4">
              <div className="flex justify-between items-center mb-2">
                <h4 className="text-md font-semibold text-gray-700 dark:text-gray-300">
                  {section.location}
                </h4>
                <Link
                  to={`/booking/${restaurantId}/reserve?tableId=${section.tables[0]._id}&seatingLocation=${section.location}&date=${date}&time=${time}&partySize=${partySize}&diningDuration=${diningDuration}`}
                  className="px-4 py-1 border border-gray-400 dark:border-gray-600 rounded hover:bg-gray-100 dark:hover:bg-gray-800"
                >
                  Select
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </Layout>
  );
}

export default SelectDineLocation;
