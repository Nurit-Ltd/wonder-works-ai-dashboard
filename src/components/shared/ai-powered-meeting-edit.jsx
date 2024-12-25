import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { routes } from "../../constants/pathnames.constant";
import { useAiPoweredMeetingSupportEdit } from "../../hooks/use-ai-powered-meeting-edit";
import { cn } from "../../lib/utils";
import {
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../ui/alert-dialog";
import Select from "../ui/select";
import { RedCrossIcon, UploadIcon } from "../ui/svgs";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import Modal from "./modal";
import ScheduleMeeting from "./schedule-meeting";

const AiPoweredMeetingSupportEditModal = () => {
  const { isDialogOpen, closeDialog } = useAiPoweredMeetingSupportEdit();
  const [title, setTitle] = useState("Meeting with XYZ Company");
  const [selectedOption, setSelectedOption] = useState("");

  const [activePlatform, setActivePlatform] = useState("meet");

  const navigate = useNavigate();

  const [fileName, setFileName] = useState("");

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
            Edit AI Meeting Support
          </AlertDialogTitle>
          <AlertDialogDescription>
            <div className="max-h-[580px] overflow-hidden overflow-y-scroll scrollbar-hide">
              <div className="space-y-8">
                <div className="space-y-3">
                  <label
                    htmlFor="Meeting Title"
                    className="font-dm-sans font-medium text-cod-gray"
                  >
                    Meeting Title
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full px-3 flex items-center py-4 bg-alabaster border border-alto text-sm font-medium text-dark rounded-lg outline-none font-dm-sans"
                    placeholder="Meeting title"
                    defaultValue="Meeting with XYZ Company"
                  />
                </div>
                <div className="space-y-3">
                  <label
                    htmlFor="Agenda"
                    className="font-dm-sans font-medium text-cod-gray"
                  >
                    Agenda
                  </label>
                  <textarea
                    className="w-full h-[145px] px-3 flex items-center py-4 bg-alabaster border border-alto text-sm font-medium text-dark rounded-lg outline-none font-dm-sans resize-none scrollbar-hide"
                    placeholder="Write agenda here"
                    defaultValue="Lorem ipsum dolor sit amet consectetur. Commodo ultrices sit turpis diam curabitur risus nullam suspendisse tincidunt. Massa id in sed aenean ut vitae. Vestibulum aliquam dictumst tortor est ut. Mauris in ut vel nisl gravida enim. Nisl gravida placerat at suspendisse in sit sit elit sed. Sit ut ut eget turpis euismod platea. Amet neque amet mi nascetur odio et."
                  />
                </div>
                <div className="space-y-3">
                  <label
                    htmlFor="Agenda"
                    className="font-dm-sans font-medium text-cod-gray"
                  >
                    Objectives
                  </label>
                  <textarea
                    className="w-full h-[145px] px-3 flex items-center py-4 bg-alabaster border border-alto text-sm font-medium text-dark rounded-lg outline-none font-dm-sans resize-none scrollbar-hide"
                    placeholder="Write goals here"
                    defaultValue="Lorem ipsum dolor sit amet consectetur. Commodo ultrices sit turpis diam curabitur risus nullam suspendisse tincidunt. Massa id in sed aenean ut vitae. Vestibulum aliquam dictumst tortor est ut. Mauris in ut vel nisl gravida enim. Nisl gravida placerat at suspendisse in sit sit elit sed. Sit ut ut eget turpis euismod platea. Amet neque amet mi nascetur odio et."
                  />
                </div>
                <div className="space-y-3">
                  <h4 className="text text-cod-gray text-base font-medium leading-[120%] font-dm-sans">
                    Participant
                  </h4>
                  <Select
                    options={options}
                    value={selectedOption}
                    placeholder="Select participant"
                    onChange={setSelectedOption}
                  />
                </div>
                <div className="space-y-3">
                  <h4 className="text text-cod-gray text-base font-medium leading-[120%] font-dm-sans">
                    Attach file / notes
                  </h4>

                  <div
                    onChange={handleFileUpload}
                    className="relative w-full flex items-center justify-between bg-alabaster border border-[#D7D7D7] rounded-lg p-4"
                  >
                    {/* Hidden file input */}
                    <input
                      type="file"
                      id="file-upload"
                      className="hidden"
                    />

                    {/* Label for custom styled input */}
                    <label
                      htmlFor="file-upload"
                      className={cn(
                        "block w-full cursor-pointer text-sm font-dm-sans text-[#A1A1A1]",
                        fileName && "bg-transparent text-black"
                      )}
                    >
                      <span className="flex items-center gap-2">
                        {fileName || "My notes.pdf"}
                        {fileName && (
                          <RedCrossIcon
                            size={18}
                            onClick={handleFileRemove}
                          />
                        )}
                      </span>
                    </label>

                    <div
                      onChange={handleFileUpload}
                      className="cursor-pointer"
                    >
                      <UploadIcon />
                    </div>
                  </div>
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
                        activePlatform === "teams" &&
                          "border-[#232323] bg-white"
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
                    className="w-full inline-flex justify-center bg-secondary-gradient hover:bg-hover-secondary-gradient text-white py-3 px-8 rounded-lg font-dm-sans"
                  >
                    Start AI-Powered Meeting Support
                  </button>
                </div>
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

export default AiPoweredMeetingSupportEditModal;
