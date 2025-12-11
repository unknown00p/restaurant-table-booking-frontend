import React, { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Calendar, Clock, Users } from "lucide-react";
import { Input } from "../ui/Input";
import { Select } from "../ui/CustomSelect";
import { Button } from "../ui/Button";
import { DayPicker } from "react-day-picker";
import "react-day-picker/style.css";

const peopleArray = Array.from({ length: 20 }, (_, i) => {
  const num = i + 1;
  return {
    value: num.toString(),
    label: num === 1 ? "1 person" : `${num} people`,
  };
});

const convertStringDateToDate = (date: string) => {
  const mainDate = new Date();
  const [monthStr, dayStr] = date?.split(" ");
  const monthIndex = new Date(`${monthStr} 1`).getMonth();
  const day = parseInt(dayStr, 10);

  mainDate.setMonth(monthIndex, day);

  if (mainDate.toString() === "Invalid Date") {
    return null;
  }

  return mainDate;
};

function isSameDayAndMonth(date1: Date, date2: Date) {
  return (
    date1.getDate() === date2.getDate() && date1.getMonth() === date2.getMonth()
  );
}

const SearchBar: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [selectedDate, setSelectedDate] = useState<string | undefined>(
    new Date().toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
    })
  );
  const [show, setShow] = useState(false);
  const date = searchParams.get("date");
  const time = searchParams.get("time");
  const partySize = searchParams.get("partySize");
  const query = searchParams.get("query");

  const currentDate = new Date();
  const convertedSelectedDate = convertStringDateToDate(String(selectedDate));
  const result = isSameDayAndMonth(currentDate, convertedSelectedDate!);
  const currentHour = currentDate.getHours();
  const currentMinute = currentDate.getMinutes();

  const timeOptions = Array.from({ length: 48 }, (_, i) => {
    const hour = Math.floor(i / 2);
    const minute = i % 2 === 0 ? 0 : 30;

    if (result) {
      if (
        hour < currentHour ||
        (hour === currentHour && minute <= currentMinute)
      ) {
        return null;
      }
    }

    const value = `${hour.toString().padStart(2, "0")}:${
      minute === 0 ? "00" : "30"
    }`;
    const ampm = hour >= 12 ? "PM" : "AM";
    const displayHour = hour % 12 || 12;

    return {
      label: `${displayHour}:${minute === 0 ? "00" : "30"} ${ampm}`,
      value,
    };
  }).filter(Boolean);

  const mainDate = convertStringDateToDate(String(date));

  const navigate = useNavigate();
  const [params, setParams] = useState({
    date: mainDate
      ? date
      : new Date().toLocaleDateString("en-US", {
          month: "long",
          day: "numeric",
        }),
    time: time ? time : timeOptions[0]?.value,
    partySize: partySize ? partySize : peopleArray[0].value,
    query: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setParams((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const queryParams = new URLSearchParams(params);
    navigate(`/SearchedRestaurants?${queryParams.toString()}`);
  };

  const handleDateSelect = (date: Date | undefined) => {
    setSelectedDate(
      date?.toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
      })
    );

    if (date) {
      setParams((prev) => ({
        ...prev,
        date: date.toLocaleDateString("en-US", {
          month: "long",
          day: "numeric",
        }),
      }));
    }
  };

  useEffect(() => {
    if (mainDate) {
      setSelectedDate(
        mainDate.toLocaleDateString("en-US", {
          month: "long",
          day: "numeric",
        })
      );
    }
  }, [searchParams]);

  return (
    <div className="bg-[#b26e4e] mx-6 flex flex-col items-center mb-6 pb-6 dark:bg-[#0a1023] shadow-2xl rounded-sm px-4 py-2">
      <h1 className="text-xl text-white dark:text-white font-bold">
        Search Restaurant
      </h1>
      <form
        onSubmit={handleSubmit}
        className="flex flex-wrap items-center gap-10 w-full max-w-5xl mx-auto mt-6 form"
      >
        <div className="flex items-center dark:text-white gap-2">
          <div className="relative">
            <Button
              type="button"
              id="dateBtn"
              className="dark:bg-[#fff0] bg-white p-5 text-black dark:text-white flex items-center gap-3 border-[1px] border-[#374151] dark:hover:bg-[#fff0] hover:bg-[#ffff]"
              onClick={() => setShow(!show)}
            >
              <Calendar size={16} className="" />
              {selectedDate}
            </Button>

            {show && (
              <DayPicker
                mode="single"
                disabled={{ before: new Date() }}
                selected={convertStringDateToDate(String(selectedDate))}
                onSelect={handleDateSelect}
                className="pl-6 absolute z-30 -left-5 top-14 dark:bg-slate-600 bg-slate-300"
              />
            )}
          </div>
          <Select
            name="time"
            mainValue={params.time}
            onChange={handleChange}
            options={timeOptions}
            className=""
            leftIcon={<Clock size={16} />}
          />
          <Select
            name="partySize"
            mainValue={params.partySize}
            onChange={handleChange}
            options={peopleArray}
            className=""
            leftIcon={<Users size={16} />}
          />
        </div>
        <div className="flex items-center gap-2">
          <Input
            type="text"
            name="query"
            placeholder="Location, Restaurant, or Cuisine"
            value={params.query}
            onChange={handleChange}
            className="min-w-[300px] sm:w-[250px]"
          />
          <Button
            type="submit"
            className="bg-red-600 hover:bg-red-700 text-white px-6 py-5 rounded-sm"
          >
            Let’s go
          </Button>
        </div>
      </form>
    </div>
  );
};

export default SearchBar;
