import { SubHistoryData } from "../../../data/sub-history-table.data";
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
    Active:
      "bg-[#F1F6FF] border border-[#3E80FB] rounded-full px-3 py-1.5 text-[#3E80FB] font-dm-sans text-xs",
    Expired:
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

function SubHistoryTable() {
  return (
    <div className=" space-y-6">
      <h4 className="text-base font-semibold text-cod-gray font-dm-sans">
        Subscription History
      </h4>
      <Table>
        <TableHeader className="bg-alabaster border border-alabaster">
          <TableRow className="!border-b-0">
            <TableHead>Role</TableHead>
            <TableHead>Active unit</TableHead>
            <TableHead></TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {SubHistoryData.map((meeting) => (
            <TableRow
              key={meeting.id}
              className="even:bg-[#FBFBFB] border-0"
            >
              <TableCell className="font-medium">{meeting.role}</TableCell>
              <TableCell>{meeting.active_unit}</TableCell>
              <TableCell></TableCell>
              <TableCell>
                <StatusBadge status={meeting.status} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

export default SubHistoryTable;
