import {
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../../components/ui/alert-dialog";
import { Input } from "../../components/ui/input";
import { useAddRole } from "../../hooks/use-add-role";
import Modal from "./modal";

const AddRoleModal = () => {
  const { isDialogOpen, closeDialog } = useAddRole();

  return (
    <Modal
      isDialogOpen={isDialogOpen}
      closeDialog={closeDialog}
    >
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="text-dark text-2xl !text-center font-medium leading-[120%]">
            Add Role
          </AlertDialogTitle>
          <AlertDialogDescription>
            <div>
              <form
                action="#"
                className="w-full space-y-6"
                onSubmit={(e) => e.preventDefault()}
              >
                <Input
                  placeholder="Position"
                  type="text"
                  name="position"
                  className="bg-alabaster border border-alto rounded-lg"
                />{" "}
                <Input
                  placeholder="Company"
                  type="text"
                  name="company"
                  className="bg-alabaster border border-alto rounded-lg"
                />
                <textarea
                  placeholder="Job Description"
                  type="textarea"
                  name="job-description"
                  rows={4}
                  className="bg-alabaster border p-4 focus:outline-none placeholder:text-[#A1A1A1] border-alto rounded-lg w-full resize-none"
                />{" "}
                <textarea
                  placeholder="Company Detail"
                  type="textarea"
                  name="company-detail"
                  rows={4}
                  className="bg-alabaster border p-4 focus:outline-none placeholder:text-[#A1A1A1] border-alto rounded-lg w-full resize-none"
                />
                <button
                  onClick={closeDialog}
                  type="button"
                  className="w-full inline-flex justify-center bg-secondary-gradient hover:bg-hover-secondary-gradient text-white py-3 px-8 rounded-lg"
                >
                  Add New Role
                </button>
              </form>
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

export default AddRoleModal;
