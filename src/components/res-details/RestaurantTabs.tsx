import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import PhotoGallery from "./PhotoGallery";
import ReviewSection from "./ReviewSection";
import { convertToAmPm } from "@/utils/convertToAmPm";

type tabData = {
  description: string;
  openTime: string;
  closeTime: string;
  dressCode: string;
  executiveChef: string;
  paymentOptions: string[];
  mainCuisine: {
    name: string;
    menu: string[];
  };
  subCuisines: {
    name: string;
    menu?: string[];
  }[];
  subImages: string[];
};

export default function RestaurantTabs({ data }: { data: tabData }) {
  return (
    <Tabs defaultValue="overview" className="w-full mt-10">
      <TabsList className="w-full justify-start gap-2 bg-gray-100 dark:bg-gray-800">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="menu">Menu</TabsTrigger>
        <TabsTrigger value="photos">Photos</TabsTrigger>
        <TabsTrigger value="reviews">Reviews</TabsTrigger>
      </TabsList>

      <TabsContent value="overview" className="py-4 space-y-4">
        <p>{data.description}</p>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="p-4 rounded bg-gray-50 dark:bg-gray-900">
            <h4 className="font-semibold mb-1">Hours</h4>
            <p>
              Mon–Sun: {convertToAmPm(data.openTime)} –{" "}
              {convertToAmPm(data.closeTime)}
            </p>
          </div>
          <div className="p-4 rounded bg-gray-50 dark:bg-gray-900">
            <h4 className="font-semibold mb-1">Dress Code</h4>
            <p>{data.dressCode}</p>
          </div>
          <div className="p-4 rounded bg-gray-50 dark:bg-gray-900">
            <h4 className="font-semibold mb-1">Executive Chef</h4>
            <p>{data.executiveChef}</p>
          </div>
          <div className="p-4 rounded bg-gray-50 dark:bg-gray-900">
            <h4 className="font-semibold mb-1">Payment Options</h4>
            <ul className="flex gap-2">
              {data.paymentOptions.map((paymentOption, i) => (
                <li key={i}>{paymentOption + ","}</li>
              ))}
            </ul>
          </div>
        </div>
      </TabsContent>

      <TabsContent value="menu" className="py-4 flex gap-4">
        <div>
          {<h4 className="text-lg font-semibold mb-2">{data.mainCuisine.name}</h4>}
          <ul>
            {data.mainCuisine.menu.map((item, i) => (
              <li key={i} className="list-disc ml-5">
                {item}
              </li>
            ))}
          </ul>
        </div>

        {data.subCuisines.map((subCuisine, i) => (
          <div key={i}>
            <h4 className="text-lg font-semibold mb-2">{subCuisine.name}</h4>
            <ul className="list-disc ml-5 space-y-1">
              {subCuisine.menu?.map((menuName, i) => (
                <li key={i}>{menuName}</li>
              ))}
            </ul>
          </div>
        ))}
      </TabsContent>

      <TabsContent value="photos" className="py-4">
        <PhotoGallery subImages={data.subImages} />
      </TabsContent>

      <TabsContent value="reviews" className="py-4">
        <ReviewSection />
      </TabsContent>
    </Tabs>
  );
}
