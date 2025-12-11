import { useForm, useFieldArray } from "react-hook-form";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/Card";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import Layout from "@/components/layout/Layout";

type FormData = {
  name: string;
  mainImage: FileList;
  subImages: FileList;
  location: {
    city: string;
    area: string;
  };
  mainCuisine: {
    name: string;
    menu: string[];
  };
  subCuisines: {
    name: string;
    menu: string[];
  }[];
  expenseType: "Low" | "Medium" | "High" | "Expensive";
  executiveChef: string;
  paymentOptions: string[];
  dressCode: "Casual" | "Smart Casual" | "Business Casual" | "Formal";
  numberOfTables: number;
  openTime: string;
  closeTime: string;
  policies: string[];
  minimumDeposite: number;
  contactNo: string;
  description: string;
};

export default function AddRestaurant() {
  const {
    register,
    handleSubmit,
    control,
    reset,
    getValues,
    setValue,
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: {
      mainCuisine: { name: "", menu: [] },
      subCuisines: [],
      paymentOptions: [],
      policies: [""],
    },
  });

  const { fields: subCuisines, append: addSubCuisine } = useFieldArray({
    control,
    name: "subCuisines",
  });

  const handleAddPolicy = () => {
    const current = getValues("policies") || [];
    setValue("policies", [...current, ""]);
  };

  const onSubmit = async (data: FormData) => {
    try {
      data.mainCuisine.menu = data.mainCuisine.menu
        .map((item) => item.split(",").map((m) => m.trim()))
        .flat();

      data.subCuisines = data.subCuisines.map((sc) => ({
        ...sc,
        menu: sc.menu
          .map((m) =>
            m
              .toString()
              .split(",")
              .map((s) => s.trim())
          )
          .flat(),
      }));

      console.log("Submitting", data);
      toast.success("Restaurant added successfully!");
      reset();
    } catch (err) {
      toast.error("Failed to add restaurant.");
    }
  };

  return (
    <Layout>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-6 max-w-4xl mx-auto p-4 mt-20 mb-10"
      >
        <Card>
          <CardContent className="grid grid-cols-2 gap-4 pt-6">
            <div>
              <Label>Name</Label>
              <Input {...register("name", { required: true })} />
            </div>

            <div>
              <Label>Main Image</Label>
              <Input type="file" accept="image/*" {...register("mainImage", { required: true })} />
            </div>

            <div>
              <Label>Sub Images</Label>
              <Input type="file" accept="image/*" multiple {...register("subImages", { required: true })} />
            </div>

            <div>
              <Label>City</Label>
              <Input {...register("location.city", { required: true })} />
            </div>
            <div>
              <Label>Area</Label>
              <Input {...register("location.area", { required: true })} />
            </div>

            <div>
              <Label>Main Cuisine</Label>
              <Input placeholder="Indian" {...register("mainCuisine.name", { required: true })} />
            </div>
            <div>
              <Label>Main Menu (comma separated)</Label>
              <Input {...register("mainCuisine.menu.0")} />
            </div>

            <div>
              <Label>Executive Chef</Label>
              <Input {...register("executiveChef", { required: true })} />
            </div>
            <div>
              <Label>Expense Type</Label>
              <select {...register("expenseType", { required: true })} className="w-full border rounded p-2">
                <option value="">Select</option>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Expensive">Expensive</option>
              </select>
            </div>

            <div>
              <Label>Dress Code</Label>
              <select {...register("dressCode")} className="w-full border rounded p-2">
                <option value="Casual">Casual</option>
                <option value="Smart Casual">Smart Casual</option>
                <option value="Business Casual">Business Casual</option>
                <option value="Formal">Formal</option>
              </select>
            </div>

            <div>
              <Label>Open Time</Label>
              <Input type="time" {...register("openTime", { required: true })} />
            </div>
            <div>
              <Label>Close Time</Label>
              <Input type="time" {...register("closeTime", { required: true })} />
            </div>
            <div>
              <Label>Number of Tables</Label>
              <Input type="number" {...register("numberOfTables", { required: true })} />
            </div>
            <div>
              <Label>Minimum Deposit</Label>
              <Input type="number" {...register("minimumDeposite")} />
            </div>
            <div>
              <Label>Contact Number</Label>
              <Input {...register("contactNo", { required: true })} />
            </div>

            <div className="col-span-2">
              <Label>Description</Label>
              <Textarea {...register("description", { required: true, maxLength: 150 })} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6 space-y-4">
            <h3 className="text-lg font-semibold">Sub-Cuisines</h3>
            {subCuisines.map((_, i) => (
              <div key={i} className="grid grid-cols-2 gap-4">
                <Input placeholder="Cuisine name" {...register(`subCuisines.${i}.name`)} />
                <Input placeholder="Menu (comma separated)" {...register(`subCuisines.${i}.menu.0`)} />
              </div>
            ))}
            <Button type="button" onClick={() => addSubCuisine({ name: "", menu: [] })}>
              Add Sub-Cuisine
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6 space-y-4">
            <h3 className="text-lg font-semibold">Policies</h3>
            {(getValues("policies") || []).map((_, i) => (
              <Input key={i} placeholder="Enter policy" {...register(`policies.${i}`)} />
            ))}
            <Button type="button" onClick={handleAddPolicy}>
              Add Policy
            </Button>
          </CardContent>
        </Card>

        <Button type="submit" className="w-full">
          Submit Restaurant
        </Button>
      </form>
    </Layout>
  );
}