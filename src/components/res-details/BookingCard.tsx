import { CalendarDays, Users, Clock } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function BookingCard() {
  return (
    <div className="w-full md:w-[320px] bg-white dark:bg-[#111827] p-4 rounded-xl shadow sticky top-28">
      <h3 className="text-lg font-semibold mb-4">Make a Reservation</h3>

      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Users className="w-4 h-4" />
          <Select>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="2 people" />
            </SelectTrigger>
            <SelectContent>
              {[...Array(10)].map((_, i) => (
                <SelectItem key={i} value={`${i + 1}`}>
                  {i + 1} {i === 0 ? "person" : "people"}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center gap-2">
          <CalendarDays className="w-4 h-4" />
          <Input type="date" className="w-full" />
        </div>

        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4" />
          <Select>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="19:00" />
            </SelectTrigger>
            <SelectContent>
              {["17:00", "18:00", "19:00", "20:00", "21:00"].map((time) => (
                <SelectItem key={time} value={time}>
                  {time}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Button className="w-full bg-[#e31837] hover:bg-[#c41630]">
          Book Now
        </Button>
      </div>
    </div>
  );
}
