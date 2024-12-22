import { format } from "date-fns"; // Use date-fns for formatting dates
import { CalendarIcon } from "lucide-react";
import { useState } from "react";
import { cn } from "../../lib/utils";
import { Button } from "../ui/button";
import { Calendar } from "../ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { DownArrow } from "../ui/svgs";

const timezones = [
  "(GMT+04:00) Abu Dhabi",
  "(GMT+04:00) Baku",
  "(GMT+04:00) Muscat",
  "(GMT+04:00) Samara",
  "(GMT+04:00) Tbilisi",
  "(GMT+04:00) Yerevan",
  "(GMT+04:30) Kabul",
  "(GMT+05:00) Almaty",
  "(GMT+05:00) Astana",
  "(GMT+05:00) Ekaterinburg",
  "(GMT+05:00) Islamabad",
  "(GMT+05:00) Karachi",
  "(GMT+05:00) Tashkent",
  "(GMT+05:30) Chennai",
  "(GMT+05:30) Kolkata",
  "(GMT+05:30) Mumbai",
  "(GMT+05:30) New Delhi",
  "(GMT+05:30) Sri Jayawardenepura",
  "(GMT+05:45) Kathmandu",
  "(GMT+06:00) Dhaka",
  "(GMT+06:00) Almaty",
];

const ScheduleMeeting = () => {
  const [date, setDate] = useState(null);
  const [time, setTime] = useState(null);
  const [timezone, setTimezone] = useState(null);

  // Generate an array of time strings (01:00 to 24:00)
  const times = Array.from({ length: 24 }, (_, i) => {
    const hour = (i + 1).toString().padStart(2, "0");
    return `${hour}:00`;
  });

  return (
    <div className="mt-6 space-y-6">
      <div className="flex items-center gap-3">
        {/* Date Picker */}
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant={"outline"}
              className={cn(
                "w-full h-[49px] p-4 text-left font-normal font-dm-sans rounded-lg text-cod-gray text-sm",
                date && "text-muted-foreground"
              )}
            >
              {date ? format(date, "dd/MM/yy") : <span>Select Date</span>}
              <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
            </Button>
          </PopoverTrigger>
          <PopoverContent
            className="w-auto p-0"
            align="start"
          >
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              className="font-dm-sans"
              disabled={(day) =>
                day < new Date(new Date().setDate(new Date().getDate() - 1))
              }
            />
          </PopoverContent>
        </Popover>

        {/* Time Picker */}
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant={"outline"}
              className="w-full h-[49px] p-4 text-left rounded-lg text-cod-gray opacity-80 text-sm font-dm-sans"
            >
              {time ? time : <span>Select Time</span>}
              <DownArrow className="ml-auto h-4 w-4 opacity-50" />
            </Button>
          </PopoverTrigger>
          <PopoverContent
            className="max-h-[380px] overflow-y-auto border border-gray-300 rounded-lg bg-white"
            align="start"
          >
            <ul>
              {times.map((t) => (
                <li
                  key={t}
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                  onClick={() => setTime(t)}
                >
                  {t}
                </li>
              ))}
            </ul>
          </PopoverContent>
        </Popover>
      </div>

      {/* Timezone Picker */}
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant={"outline"}
            className="w-full h-[49px] p-4 text-left rounded-lg font-dm-sans text-cod-gray opacity-80 text-sm"
          >
            {timezone ? timezone : <span>Select Timezone</span>}
            <DownArrow className="ml-auto h-4 w-4 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent
          className="max-h-[350px] overflow-y-auto border border-gray-300 rounded-lg bg-white"
          align="start"
        >
          <ul>
            {timezones.map((zone) => (
              <li
                key={zone}
                className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                onClick={() => setTimezone(zone)}
              >
                {zone}
              </li>
            ))}
          </ul>
        </PopoverContent>
      </Popover>
    </div>
  );
};

export default ScheduleMeeting;
