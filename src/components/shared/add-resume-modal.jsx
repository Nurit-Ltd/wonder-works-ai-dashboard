import { useState } from "react";
import {
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../../components/ui/alert-dialog";
import { useAddResume } from "../../hooks/use-add-resume";
import { cn } from "../../lib/utils";
import Modal from "./modal";

const AddResumeModal = () => {
  const { isDialogOpen, closeDialog } = useAddResume();

  const [fileName, setFileName] = useState("");

  // Handle file upload
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFileName(file.name);
    }
  };

  return (
    <Modal
      isDialogOpen={isDialogOpen}
      closeDialog={closeDialog}
    >
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="text-dark text-2xl !text-center font-medium leading-[120%]">
            Add Resume
          </AlertDialogTitle>
          <AlertDialogDescription>
            <div className="space-y-[30px]">
              <div className="relative w-full h-[180px] flex items-center justify-center bg-[#FAFAFA] border border-dashed border-[#B7B7B7] rounded-lg">
                <input
                  type="file"
                  id="file-upload"
                  className="hidden"
                  onChange={handleFileUpload}
                />
                <label
                  htmlFor="file-upload"
                  className={cn(
                    "block w-full h-[180px] cursor-pointer text-sm font-dm-sans",
                    fileName && "bg-transparent text-center"
                  )}
                >
                  <span className="w-full h-full flex items-center justify-center">
                    {fileName ? (
                      <span className="text-sm font-medium text-center">
                        {fileName}
                      </span>
                    ) : (
                      <span className="text-sm text-[#A1A1A1] font-medium text-center">
                        Drag & Drop or{" "}
                        <span className="text-black underline">
                          Upload here
                        </span>
                      </span>
                    )}
                  </span>
                </label>
              </div>
              <button
                onClick={closeDialog}
                type="button"
                className="w-full inline-flex justify-center bg-secondary-gradient hover:bg-hover-secondary-gradient font-dm-sans text-white py-3 px-8 rounded-lg"
              >
                Add New Resume
              </button>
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

export default AddResumeModal;
