import { useState } from "react";
import { SmartHelperUpcoming } from "../../../data/smart-helper-upcoming.data";
import { useDeleteInterviewUpcoming } from "../../../hooks/use-delete-interview-upcoming";
import { useSmartInterviewEdit } from "../../../hooks/use-smart-upcoming-edit";
import { parseCustomDate } from "../../../lib/parse-custom-date";
import DeleteInterviewUpcomingModal from "../../shared/delete-interview-upcoming";
import SmartInterviewUpcomingModal from "../../shared/smart-edit-interview";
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
      "bg-[#F3FFF1] border border-[#48B534] rounded-full px-3 py-1.5 text-[#48B534] font-inter text-xs",
    "In Progress":
      "bg-[#FFFBF0] border border-[#E7B43B] rounded-full px-3 py-1.5 text-[#E7B43B] font-inter text-xs",
  };

  return (
    <span
      className={`px-3 py-1 rounded-full text-xs  ${
        statusColors[status] ||
        "bg-[#FFFBF0] border border-[#E7B43B] rounded-full px-3 py-1.5 text-[#E7B43B] font-inter text-xs"
      }`}
    >
      {status}
    </span>
  );
};

function SmartHelperTableUpcoming() {
  const [isAsc, setIsAsc] = useState(true);
  const { openDialog } = useSmartInterviewEdit();
  const { openDeUpDialog } = useDeleteInterviewUpcoming();
  const handleSort = () => {
    setIsAsc(!isAsc);
  };

  // Create a sorted copy of the meetings array
  const sortedMeetings = [...SmartHelperUpcoming].sort((a, b) => {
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
            <TableHead className="text-left">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sortedMeetings.map((meeting) => (
            <TableRow key={meeting.id} className="even:bg-[#FBFBFB] border-0">
              <TableCell className="font-medium">{meeting.role}</TableCell>
              <TableCell>
                <StatusBadge status={meeting.status} />
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <img src={meeting.meet_src} alt="meet-src" />{" "}
                  {meeting.conference}
                </div>
              </TableCell>
              <TableCell>{meeting.schedule}</TableCell>
              <TableCell className="text-left flex gap-2.5">
                <button
                  title="Action"
                  onClick={openDialog}
                  className="w-8 h-8 rounded-complete flex items-center justify-center bg-alabaster cursor-pointer border border-alto"
                >
                  <PencilIcon />
                </button>
                <button
                  title="Action"
                  onClick={openDeUpDialog}
                  className="w-8 h-8 rounded-complete flex items-center justify-center bg-alabaster cursor-pointer border border-alto"
                >
                  <TrashIcon />
                </button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {/* modal here */}
      <SmartInterviewUpcomingModal />
      <DeleteInterviewUpcomingModal />
    </div>
  );
}

export default SmartHelperTableUpcoming;
