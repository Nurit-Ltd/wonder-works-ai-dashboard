import Heading from "../../components/screen/dashboard/heading";
import InterviewMeetings from "../../components/screen/dashboard/interview-meetings";
import InterViewProcessSliderText from "../../components/screen/dashboard/interview-slider-text";
import Notification from "../../components/screen/dashboard/notification";

const DashboardMain = () => {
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
      <section className="py-6 mb-96">
        <InterviewMeetings />
      </section>
    </>
  );
};

export default DashboardMain;

/* import { useState } from "react";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../../components/ui/alert-dialog";
import { Button } from "../../components/ui/button"; */

/*   const [isDialogOpen, setIsDialogOpen] = useState(false);

  const openDialog = () => setIsDialogOpen(true);
  const closeDialog = () => setIsDialogOpen(false); */

{
  /*   <Button
        onClick={openDialog}
        className="bg-secondary-gradient hover:bg-hover-secondary-gradient "
      >
        Modal Here
      </Button> */
}
{
  /*     <AlertDialog
        isOpen={isDialogOpen}
        onClose={closeDialog}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Confirmation</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this item? This action cannot be
              undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={closeDialog} />
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog> */
}
