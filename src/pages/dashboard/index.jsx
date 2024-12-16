import { useState } from "react";
import Heading from "../../components/screen/dashboard/heading";
import InterviewMeetings from "../../components/screen/dashboard/interview-meetings";
import InterViewProcessSliderText from "../../components/screen/dashboard/interview-slider-text";
import Notification from "../../components/screen/dashboard/notification";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../../components/ui/alert-dialog";

const DashboardMain = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const openDialog = () => setIsDialogOpen(true);
  const closeDialog = () => setIsDialogOpen(false);
  return (
    <>
      {/* dashboard header part */}
      <Heading />
      {/* slider and notification */}
      <section className="py-6">
        <div className="lg:flex gap-6">
          <div className="w-full flex-1">
            <InterViewProcessSliderText />
          </div>
          <div className="hidden lg:block max-w-[330px] w-full">
            <Notification />
          </div>
        </div>
      </section>
      {/* interview meetings */}
      <section className="py-6">
        <InterviewMeetings openDialog={openDialog} />

        <AlertDialog
          isOpen={isDialogOpen}
          onClose={closeDialog}
        >
          <AlertDialogContent className="max-w-[912px]">
            <AlertDialogHeader>
              <AlertDialogTitle>Subscription plan</AlertDialogTitle>
              <AlertDialogDescription>
                <p className="text-4xl text-dark">
                  {" "}
                  Upgrade your plan Coming soon.
                </p>
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel onClick={closeDialog} />
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </section>
    </>
  );
};

export default DashboardMain;
