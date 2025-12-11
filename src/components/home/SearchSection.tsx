import React, { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Calendar, Clock, Users, MapPin } from "lucide-react";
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
    setShow(false); // Close calendar after selection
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

  // Close calendar when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        !target.closest("#dateBtn") &&
        !target.closest(".day-picker-container")
      ) {
        setShow(false);
      }
    };

    if (show) {
      document.addEventListener("click", handleClickOutside);
      return () => document.removeEventListener("click", handleClickOutside);
    }
  }, [show]);

  return (
    <div className="relative w-full">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-[#ffffff] dark:bg-[#030712]" />

      {/* Content Container */}
      <div className="relative mx-6 mt-6 flex flex-col items-center mb-8 pb-8 shadow-lg rounded-lg px-4 py-8 sm:py-10 bg-gradient-to-r from-slate-800 via-slate-900 to-slate-800">
        <div className="max-w-5xl w-full">
          {/* Header Section */}
          <div className="text-center mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2 drop-shadow-lg">
              Discover Your Perfect Restaurant
            </h1>
            <p className="text-orange-100 dark:text-slate-300 text-sm sm:text-base">
              Find the best dining experiences tailored to your preferences
            </p>
          </div>

          {/* Search Form */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-col lg:flex-row items-stretch lg:items-center gap-4 sm:gap-6"
          >
            {/* Date, Time, Party Size - Top Row */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 flex-shrink-0">
              {/* Date Picker */}
              <div className="relative flex-1 sm:flex-none">
                <Button
                  type="button"
                  id="dateBtn"
                  className="w-full sm:w-auto bg-slate-700 hover:bg-slate-600 text-slate-300 px-4 lg:py-[22px] py-3 flex items-center justify-center sm:justify-start gap-3 border-0 shadow-md hover:shadow-lg transition-all duration-200 rounded-lg font-medium"
                  onClick={() => setShow(!show)}
                >
                  <Calendar
                    size={18}
                    className="text-[#b8b1ff] flex-shrink-0"
                  />
                  <span className="text-sm sm:text-base">{selectedDate}</span>
                </Button>

                {/* Calendar Dropdown */}
                {show && (
                  <div className="day-picker-container absolute z-30 top-12 left-0 lg:right-[-85px] sm:left-auto dark:bg-slate-700 bg-slate-300 rounded-lg shadow-xl border border-orange-200 dark:border-slate-600 p-2">
                    <DayPicker
                      mode="single"
                      disabled={{ before: new Date() }}
                      selected={convertStringDateToDate(String(selectedDate))}
                      onSelect={handleDateSelect}
                      className="dark:text-white"
                    />
                  </div>
                )}
              </div>

              {/* Time Picker */}
              <Select
                name="time"
                mainValue={params.time}
                onChange={handleChange}
                options={timeOptions}
                leftIcon={<Clock size={18} className="text-[#b8b1ff]" />}
                className="flex-1 sm:flex-none dark:bg-slate-700 bg-slate-700 text-slate-300 border-slate-600 border-0 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 py-3 px-4 sm:py-2.5"
              />

              {/* Party Size Picker */}
              <Select
                name="partySize"
                mainValue={params.partySize}
                onChange={handleChange}
                options={peopleArray}
                leftIcon={<Users size={18} className="text-[#b8b1ff]" />}
                className="flex-1 sm:flex-none bg-slate-700 dark:bg-slate-700 text-slate-300 border-slate-600 border-0 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 py-3 px-4 sm:py-2.5"
              />
            </div>

            {/* Location/Search Input and Submit Button - Bottom Row */}
            <div className="flex items-stretch gap-3 sm:gap-4 flex-1 lg:flex-none">
              <div className="relative flex-1">
                <Input
                  type="text"
                  name="query"
                  placeholder="Location, Restaurant, or Cuisine"
                  value={params.query}
                  onChange={handleChange}
                  leftIcon={<MapPin size={18} className="text-[#b8b1ff]" />}
                  className="w-full dark:bg-slate-700 bg-slate-700 text-white border-slate-600 dark:placeholder:text-slate-200 placeholder:text-slate-200 border-0 rounded-lg shadow-md focus:ring-2 focus:ring-orange-400 dark:focus:ring-orange-500 focus:ring-offset-0 px-4 py-3 sm:py-2.5 pl-10 transition-all duration-200"
                />
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                className="bg-gradient-to-r from-[#46415f] to-[#3b3757] 
           hover:from-[#322e4e] hover:to-[#383450] 
           dark:from-[#383450] dark:to-[#322e4e] 
           text-white font-semibold rounded-lg shadow-md hover:shadow-lg 
           px-6 py-3 sm:px-8 sm:py-[22px] text-sm sm:text-base 
           transition-all duration-200 border-0 whitespace-nowrap"
              >
                Search
              </Button>
            </div>
          </form>

          {/* Helper Text */}
          <p className="text-center text-orange-50 dark:text-slate-400 text-xs sm:text-sm mt-4">
            💡 Tip: Search for a location, restaurant name, or cuisine type
          </p>
        </div>
      </div>
    </div>
  );
};

export default SearchBar;
