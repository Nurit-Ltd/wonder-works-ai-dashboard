import { yourResumeData } from "../../../data/your-resume.data";
import { useDeleteResume } from "../../../hooks/use-delete-resume";
import DeleteResumeModal from "../../shared/delete-resume-modal";

import { EyeIcon, TrashIcon } from "../../ui/svgs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../ui/table";

function YourResumeTable() {
  const { openDialog } = useDeleteResume();
  return (
    <div className="p-4">
      <Table>
        <TableHeader className="bg-alabaster border border-alabaster">
          <TableRow className="!border-b-0">
            <TableHead className="w-[50%]">File Name</TableHead>
            <TableHead>Upload Date</TableHead>
            <TableHead className="text-left">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {yourResumeData.map((meeting) => (
            <TableRow key={meeting.id} className="even:bg-[#FBFBFB] border-0">
              <TableCell className="w-[50%]">{meeting.file_name}</TableCell>
              <TableCell>{meeting.dateUpload}</TableCell>
              <TableCell className="text-left flex gap-2.5">
                <button className="w-8 h-8 rounded-complete flex items-center justify-center bg-alabaster cursor-pointer border border-[#D7D7D7]">
                  <EyeIcon />
                </button>
                <button
                  onClick={openDialog}
                  className="w-8 h-8 rounded-complete flex items-center justify-center bg-alabaster cursor-pointer border border-[#D7D7D7]"
                >
                  <TrashIcon />
                </button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <DeleteResumeModal />
    </div>
  );
}

export default YourResumeTable;
