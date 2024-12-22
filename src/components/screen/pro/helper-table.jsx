import { useState } from "react";
import { Link } from "react-router-dom";
import { helperMeeting } from "../../../data/helper-meeting.data";
import { parseCustomDate } from "../../../lib/parse-custom-date";
import { AscendingIcon, EyeIcon } from "../../ui/svgs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../ui/table";

// Status Badge Component
const StatusBadge = ({ status }) => {
  const statusColors = {
    Complete:
      "bg-[#F1F6FF] border border-[#3E80FB] rounded-full px-3 py-1 text-[#3E80FB] font-dm-sans text-xs",
  };

  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-semibold ${
        statusColors[status] ||
        "bg-[#FFFBF0] border border-[#E7B43B] rounded-full px-3 py-1.5 text-[#E7B43B] font-dm-sans text-xs"
      }`}
    >
      {status}
    </span>
  );
};

function HelperTable() {
  const [isAsc, setIsAsc] = useState(true);

  const handleSort = () => {
    setIsAsc(!isAsc);
  };

  // Create a sorted copy of the meetings array
  const sortedMeetings = [...helperMeeting].sort((a, b) => {
    const dateA = parseCustomDate(a.schedule);
    const dateB = parseCustomDate(b.schedule);
    return isAsc ? dateA - dateB : dateB - dateA;
  });

  return (
    <div className="p-4">
      <Table>
        <TableHeader className="bg-alabaster border border-alabaster">
          <TableRow className="!border-b-0">
            <TableHead>Meeting Title</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Conference type</TableHead>
            <TableHead>
              <button
                type="button"
                onClick={handleSort}
                className="inline-flex items-center gap-1 cursor-pointer"
              >
                Schedule <AscendingIcon />
              </button>
            </TableHead>
            <TableHead className="text-left">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sortedMeetings.map((meeting) => (
            <TableRow
              key={meeting.id}
              className="even:bg-[#FBFBFB] border-0"
            >
              <TableCell className="font-medium">{meeting.role}</TableCell>
              <TableCell>
                <StatusBadge status={meeting.status} />
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <img
                    src={meeting.meet_src}
                    alt="meet-src"
                  />{" "}
                  {meeting.conference}
                </div>
              </TableCell>
              <TableCell>{meeting.schedule}</TableCell>
              <TableCell className="text-left flex gap-2.5">
                <Link
                  to={"/report"}
                  className="h-8 px-4 py-2 rounded-lg bg-alabaster flex items-center justify-center gap-2 border border-alto text-dark text-xs font-medium font-dm-sans"
                >
                  View Report <EyeIcon />
                </Link>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

export default HelperTable;
