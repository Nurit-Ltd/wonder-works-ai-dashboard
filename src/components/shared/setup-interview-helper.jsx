// import { useNavigate } from "react-router-dom";
import { X } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../../components/ui/alert-dialog";
import { routes } from "../../constants/pathnames.constant";
import { useSetupInterviewHelper } from "../../hooks/use-setup-interview-helper";
import { cn } from "../../lib/utils";
import Select from "../ui/select";
import { UploadIcon } from "../ui/svgs";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import Modal from "./modal";
import ScheduleMeeting from "./schedule-meeting";

const SetupInterviewHelper = () => {
  const { isDialogOpen, closeDialog } = useSetupInterviewHelper();
  const [fileName, setFileName] = useState("");
  const [selectedOption, setSelectedOption] = useState("");
  const [activePlatform, setActivePlatform] = useState("meet");

  const navigate = useNavigate();

  // Handle file upload
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFileName(file.name);
    }
  };

  // Handle file removal
  const handleFileRemove = () => {
    setFileName(""); // Clear the file name
    document.getElementById("file-upload").value = ""; // Reset the input field
  };

  const options = [
    { id: 1, name: "Developer" },
    { id: 2, name: "Designer" },
    { id: 3, name: "Product Manager" },
    { id: 4, name: "QA Engineer" },
  ];

  return (
    <Modal
      isDialogOpen={isDialogOpen}
      closeDialog={closeDialog}
    >
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="text-dark text-2xl font-medium leading-[120%]">
            Setup Interview Helper
          </AlertDialogTitle>
          <AlertDialogDescription>
            <div className="space-y-8">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-1">
                  <h4 className="text text-cod-gray text-base font-medium leading-[120%] font-dm-sans">
                    Resume
                  </h4>
                  <UploadIcon className="text-primary" />
                </div>
                <div className="relative w-full">
                  {/* Hidden file input */}
                  <input
                    type="file"
                    id="file-upload"
                    className="hidden"
                    onChange={handleFileUpload}
                  />

                  {/* Label for custom styled input */}
                  <label
                    htmlFor="file-upload"
                    className={cn(
                      "block w-full cursor-pointer bg-alabaster border border-[#D7D7D7] rounded-lg p-4 text-sm font-dm-sans text-[#A1A1A1]",
                      fileName && "bg-white text-black/85"
                    )}
                  >
                    {fileName || "Upload resume"}
                  </label>

                  {/* Upload icon */}
                  {!fileName && (
                    <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                      <UploadIcon />
                    </div>
                  )}

                  {/* Close icon when file is uploaded */}
                  {fileName && (
                    <div
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-500 hover:text-gray-700"
                      onClick={handleFileRemove}
                    >
                      <X size={18} />
                    </div>
                  )}
                </div>
              </div>
              <div className="space-y-3">
                <h4 className="text text-cod-gray text-base font-medium leading-[120%] font-dm-sans">
                  Select Role
                </h4>
                <Select
                  options={options}
                  value={selectedOption}
                  placeholder="Select Role"
                  onChange={setSelectedOption}
                />
              </div>
              <div className="space-y-3">
                <h4 className="text text-cod-gray text-base font-medium leading-[120%] font-dm-sans">
                  Start at
                </h4>
                <Tabs
                  defaultValue="immediately"
                  className="w-full"
                >
                  <TabsList className="w-full">
                    <TabsTrigger
                      className="w-full"
                      value="immediately"
                    >
                      Immediately
                    </TabsTrigger>
                    <TabsTrigger
                      className="w-full"
                      value="schedule"
                    >
                      Schedule
                    </TabsTrigger>
                  </TabsList>
                  <TabsContent value="immediately">
                    <p className="sr-only">Immediately</p>
                  </TabsContent>
                  <TabsContent value="schedule">
                    <ScheduleMeeting />
                  </TabsContent>
                </Tabs>
              </div>
              <div className="space-y-3">
                <h4 className="text text-cod-gray text-base font-medium leading-[120%] font-dm-sans">
                  Video Conference Platform
                </h4>
                <div className="grid grid-cols-3 gap-4">
                  <button
                    onClick={() => setActivePlatform("meet")}
                    className={cn(
                      "w-[119.3px] h-14 rounded-lg border-2 bg-alabaster border-[#d7d7d7] flex items-center justify-center",
                      activePlatform === "meet" && "border-[#232323] bg-white"
                    )}
                  >
                    <img
                      className="w-8 h-8"
                      src="/meet.svg"
                      alt="meet"
                    />
                  </button>{" "}
                  <button
                    onClick={() => setActivePlatform("zoom")}
                    className={cn(
                      "w-[119.3px] h-14 rounded-lg border-2 bg-alabaster border-[#d7d7d7] flex items-center justify-center",
                      activePlatform === "zoom" && "border-[#232323] bg-white"
                    )}
                  >
                    <img
                      className="w-8 h-8"
                      src="/zoom.svg"
                      alt="zoom"
                    />
                  </button>{" "}
                  <button
                    onClick={() => setActivePlatform("teams")}
                    className={cn(
                      "w-[119.3px] h-14 rounded-lg border-2 bg-alabaster border-[#d7d7d7] flex items-center justify-center",
                      activePlatform === "teams" && "border-[#232323] bg-white"
                    )}
                  >
                    <img
                      className="w-8 h-8"
                      src="/teams.svg"
                      alt="teams"
                    />
                  </button>
                </div>
              </div>
              <div>
                <button
                  onClick={() => navigate(routes.interviewMeetingLoaded)}
                  type="button"
                  className="w-full inline-flex justify-center bg-secondary-gradient hover:bg-hover-secondary-gradient text-white py-3 px-8 rounded-lg"
                >
                  Start Interview Helper
                </button>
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

export default SetupInterviewHelper;
