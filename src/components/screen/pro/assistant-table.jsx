import { useState } from "react";
import { assistantmeeting } from "../../../data/assistant-meeting.data";
import { useAiPoweredMeetingSupportEdit } from "../../../hooks/use-ai-powered-meeting-edit";
import { useDeleteAiPoweredMeeting } from "../../../hooks/use-delete-ai-powered-meeting";
import { parseCustomDate } from "../../../lib/parse-custom-date";
import {
  AscendingIcon,
  PencilIcon,
  PhoneSlashIcon,
  RocketIcon,
  SignInIcon,
  TrashIcon,
} from "../../ui/svgs";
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

function AssistantTable() {
  const { openDialog } = useAiPoweredMeetingSupportEdit();
  const { openDeUpDialog } = useDeleteAiPoweredMeeting();
  const [isAsc, setIsAsc] = useState(true);

  const handleSort = () => {
    setIsAsc(!isAsc);
  };

  // Create a sorted copy of the meetings array
  const sortedMeetings = [...assistantmeeting].sort((a, b) => {
    const dateA = parseCustomDate(a.schedule);
    const dateB = parseCustomDate(b.schedule);
    return isAsc ? dateA - dateB : dateB - dateA;
  });

  // Define the dynamic actions based on the index or other conditions
  const getActions = (index) => {
    const actionsByIndex = {
      0: [
        {
          icon: <RocketIcon />,
          borderColor: "border-alto",
          actionType: "other",
        },
        {
          icon: <PencilIcon />,
          borderColor: "border-alto",
          actionType: "edit",
        },
        {
          icon: <TrashIcon />,
          borderColor: "border-alto",
          actionType: "delete",
        },
      ],
      1: [
        {
          icon: <RocketIcon />,
          borderColor: "border-alto",
          actionType: "other",
        },
        {
          icon: <PencilIcon />,
          borderColor: "border-alto",
          actionType: "edit",
        },
        {
          icon: <TrashIcon />,
          borderColor: "border-alto",
          actionType: "delete",
        },
      ],
      2: [
        {
          icon: <SignInIcon />,
          borderColor: "border-alto",
          actionType: "other",
        },
        {
          icon: <PhoneSlashIcon />,
          borderColor: "border-danger",
          actionType: "other",
        },
      ],
      3: [
        {
          icon: <SignInIcon />,
          borderColor: "border-alto",
          actionType: "other",
        },
        {
          icon: <PhoneSlashIcon />,
          borderColor: "border-danger",
          actionType: "other",
        },
      ],
      4: [
        {
          icon: <SignInIcon />,
          borderColor: "border-alto",
          actionType: "other",
        },
        {
          icon: <PhoneSlashIcon />,
          borderColor: "border-danger",
          actionType: "other",
        },
      ],
    };

    return actionsByIndex[index] || [];
  };

  const handleActionClick = (actionType) => {
    if (actionType === "edit") {
      openDialog();
    }
    if (actionType === "delete") {
     openDeUpDialog();
    }
  };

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
          {sortedMeetings.map((meeting, index) => (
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
                {getActions(index).map((action, idx) => (
                  <button
                    key={idx}
                    title="Action"
                    onClick={() => handleActionClick(action.actionType)} // Handle click dynamically
                    className={`w-8 h-8 rounded-complete flex items-center justify-center bg-alabaster cursor-pointer border ${action.borderColor}`}
                  >
                    {action.icon}
                  </button>
                ))}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

export default AssistantTable;
