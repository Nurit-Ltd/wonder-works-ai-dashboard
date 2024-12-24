import { useState } from "react";
import { meetings } from "../../../data/meetings.data";
import { useDeleteInterviewUpcoming } from "../../../hooks/use-delete-interview-upcoming";
import { useSmartInterviewEdit } from "../../../hooks/use-smart-upcoming-edit";
import { parseCustomDate } from "../../../lib/parse-custom-date";
import { AscendingIcon, PencilIcon, TrashIcon } from "../../ui/svgs";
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
    "Ready to Start":
      "bg-[#F3FFF1] border border-[#48B534] rounded-full px-3 py-1.5 text-[#48B534] font-dm-sans text-xs",
    "In Progress":
      "bg-[#FFFBF0] border border-[#E7B43B] rounded-full px-3 py-1.5 text-[#E7B43B] font-dm-sans text-xs",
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

// Function to parse the date from your custom date format

function InterviewMeetingsTable() {
  const [isAsc, setIsAsc] = useState(true); // State to toggle between asc and desc
  const { openDialog } = useSmartInterviewEdit();
  const { openDeUpDialog } = useDeleteInterviewUpcoming();

  // Function to handle sorting of schedule
  const handleSort = () => {
    setIsAsc(!isAsc);
  };

  // Create a sorted copy of the meetings array
  const sortedMeetings = [...meetings].sort((a, b) => {
    const dateA = parseCustomDate(a.schedule);
    const dateB = parseCustomDate(b.schedule);
    return isAsc ? dateA - dateB : dateB - dateA;
  });

  return (
    <div className="p-4">
      <Table>
        <TableHeader className="bg-alabaster border border-alabaster">
          <TableRow className="!border-b-0">
            <TableHead>Role</TableHead>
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
            <TableHead className="text-right">Action</TableHead>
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
              <TableCell className="text-right flex justify-end gap-2.5">
                <button
                  onClick={openDialog}
                  title="Edit"
                  className="w-8 h-8 rounded-complete flex items-center justify-center border border-[#D7D7D7] bg-alabaster cursor-pointer"
                >
                  <PencilIcon />
                </button>
                <button
                  onClick={openDeUpDialog}
                  title="Delete"
                  className="w-8 h-8 rounded-complete flex items-center justify-center border border-[#D7D7D7] bg-alabaster cursor-pointer"
                >
                  <TrashIcon />
                </button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

export default InterviewMeetingsTable;
