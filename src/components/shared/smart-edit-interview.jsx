// import { useNavigate } from "react-router-dom";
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
import { useSmartInterviewEdit } from "../../hooks/use-smart-upcoming-edit";
import { cn } from "../../lib/utils";
import Select from "../ui/select";
import { UploadIcon } from "../ui/svgs";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import Modal from "./modal";
import ScheduleMeeting from "./schedule-meeting";

const SmartInterviewUpcomingModal = () => {
  const { isDialogOpen, closeDialog } = useSmartInterviewEdit();
  const [selectedOption, setSelectedOption] = useState("");
  const [activePlatform, setActivePlatform] = useState("meet");
  const navigate = useNavigate();

  const options = [
    { id: 1, name: "Developer" },
    { id: 2, name: "Designer" },
    { id: 3, name: "Product Manager" },
    { id: 4, name: "QA Engineer" },
  ];
  const resumeOption = [
    { id: 1, name: "John Doe UI Designer.pdf" },
    { id: 2, name: "Designer John Doe UI Designer.pdf" },
    { id: 3, name: "Product.pdf" },
    { id: 4, name: "QA Engineer.pdf" },
  ];

  return (
    <Modal
      isDialogOpen={isDialogOpen}
      closeDialog={closeDialog}
    >
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="text-dark text-2xl font-medium leading-[120%]">
            Edit Interview Helper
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
                <Select
                  options={resumeOption}
                  value={selectedOption}
                  placeholder="Select Resume"
                  onChange={setSelectedOption}
                />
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

export default SmartInterviewUpcomingModal;
