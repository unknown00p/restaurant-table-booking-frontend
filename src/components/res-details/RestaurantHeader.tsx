import { Star, MapPin, Phone, Utensils } from "lucide-react";

type data = {
  mainImage: string;
  name: string;
  mainCuisineName: string;
  location: {
    city: string;
    area: string;
  };
  contactNo: string;
  expenseType: string;
};

const expenseSymbols: Record<string, string> = {
  Low: "$",
  Medium: "$$",
  High: "$$$",
  Expensive: "$$$$",
};

export default function RestaurantHeader({ data }: { data: data }) {
  return (
    <div className="relative h-[350px] w-full">
      <img
        src={data.mainImage}
        alt={data.name}
        className="object-cover w-full h-full"
      />
      <div className="absolute inset-0 bg-black bg-opacity-50" />
      <div className="absolute bottom-6 left-6 text-white space-y-3">
        <h1 className="text-4xl font-bold">{data.name}</h1>
        <div className="flex flex-wrap gap-4 text-sm text-gray-200">
          <span className="flex items-center gap-1">
            <Star className="w-4 h-4 text-yellow-400" /> 4.8 (1,234)
          </span>
          <span className="flex items-center gap-1">
            <Utensils className="w-4 h-4" />
            {data.mainCuisineName}
          </span>
          <span>
            {expenseSymbols[data.expenseType]|| ""}
          </span>
          <span className="flex items-center gap-1">
            <MapPin className="w-4 h-4" /> {data.location.area}, {data.location.city}
          </span>
          <span className="flex items-center gap-1">
            <Phone className="w-4 h-4" /> {data.contactNo}
          </span>
        </div>
      </div>
    </div>
  );
}
