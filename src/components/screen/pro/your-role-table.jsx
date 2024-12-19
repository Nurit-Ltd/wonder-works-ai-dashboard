import { yourRoleData } from "../../../data/your-role.data";
import { useDeleteRole } from "../../../hooks/use-delete-role";
import { useEditRole } from "../../../hooks/use-edit-role";
import DeleteRoleModal from "../../shared/delete-role-modal";
import EditRoleModal from "../../shared/edit-role-modal";

import { EyeIcon, PencilIcon, TrashIcon } from "../../ui/svgs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../ui/table";

function YourRoleTable() {
  const { openDialog } = useEditRole();
  const { openDeDialog } = useDeleteRole();

  return (
    <div className="p-4">
      <Table>
        <TableHeader className="bg-alabaster border border-alabaster">
          <TableRow className="!border-b-0">
            <TableHead>Role Position</TableHead>
            <TableHead>Company</TableHead>
            <TableHead>Company Description</TableHead>
            <TableHead>Job Description</TableHead>
            <TableHead className="text-left">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {yourRoleData.map((meeting) => (
            <TableRow key={meeting.id} className="even:bg-[#FBFBFB] border-0">
              <TableCell className="font-medium">{meeting.role}</TableCell>
              <TableCell>{meeting.company}</TableCell>
              <TableCell>{meeting.c_description}</TableCell>
              <TableCell>{meeting.j_description}</TableCell>
              <TableCell className="text-left flex gap-2.5">
                <button className="w-8 h-8 rounded-complete flex items-center justify-center bg-alabaster cursor-pointer border border-[#D7D7D7]">
                  <EyeIcon />
                </button>

                <button
                  onClick={openDialog}
                  className="w-8 h-8 rounded-complete flex items-center justify-center bg-alabaster cursor-pointer border border-[#D7D7D7]"
                >
                  <PencilIcon />
                </button>
                <button
                  onClick={openDeDialog}
                  className="w-8 h-8 rounded-complete flex items-center justify-center bg-alabaster cursor-pointer border border-[#D7D7D7]"
                >
                  <TrashIcon />
                </button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <EditRoleModal />
      <DeleteRoleModal />
    </div>
  );
}

export default YourRoleTable;
