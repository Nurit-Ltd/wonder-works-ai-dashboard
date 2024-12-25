import { useState } from "react";
import {
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../../components/ui/alert-dialog";
import { Input } from "../../components/ui/input";
import { useEditRole } from "../../hooks/use-edit-role";
import Modal from "./modal";

const EditRoleModal = () => {
  const { isDialogOpen, closeDialog } = useEditRole();

  // State variables to manage input values
  const [position, setPosition] = useState("Position");
  const [company, setCompany] = useState("Company");
  const [jobDescription, setJobDescription] = useState(
    "Lorem ipsum dolor sit amet consectetur. Commodo ultrices sit turpis diam curabitur risus nullam suspendisse tincidunt. Massa id in sed aenean ut vitae. Vestibulum aliquam dictumst tortor est ut."
  );
  const [companyDetail, setCompanyDetail] = useState(
    "Lorem ipsum dolor sit amet consectetur. Commodo ultrices sit turpis diam curabitur risus nullam suspendisse tincidunt. Massa id in sed aenean ut vitae. Vestibulum aliquam dictumst tortor est ut."
  );

  return (
    <Modal
      isDialogOpen={isDialogOpen}
      closeDialog={closeDialog}
    >
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="text-dark text-2xl !text-center font-medium leading-[120%]">
            Edit Role
          </AlertDialogTitle>
          <AlertDialogDescription>
            <div>
              <div>
                <form
                  action="#"
                  className="w-full space-y-6"
                  onSubmit={(e) => e.preventDefault()}
                >
                  <Input
                    value={position}
                    type="text"
                    name="position"
                    onChange={(e) => setPosition(e.target.value)}
                    className="border border-alto rounded-lg"
                  />
                  <Input
                    value={company}
                    type="text"
                    name="company"
                    onChange={(e) => setCompany(e.target.value)}
                    className="border border-alto rounded-lg"
                  />
                  <textarea
                    value={jobDescription}
                    name="job-description"
                    rows={4}
                    onChange={(e) => setJobDescription(e.target.value)}
                    className="border p-4 focus:outline-none placeholder:text-[#A1A1A1] border-alto rounded-lg w-full resize-none"
                  />
                  <textarea
                    value={companyDetail}
                    name="company-detail"
                    rows={4}
                    onChange={(e) => setCompanyDetail(e.target.value)}
                    className="border p-4 focus:outline-none placeholder:text-[#A1A1A1] border-alto rounded-lg w-full resize-none"
                  />
                  <button
                    onClick={closeDialog}
                    type="submit"
                    className="w-full inline-flex justify-center bg-secondary-gradient hover:bg-hover-secondary-gradient font-dm-sans text-white py-3 px-8 rounded-lg"
                  >
                    Add New Role
                  </button>
                </form>
              </div>
            </div>
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel onClick={closeDialog} />
        </AlertDialogFooter>
      </AlertDialogContent>
    </Modal>
  );
};

export default EditRoleModal;
