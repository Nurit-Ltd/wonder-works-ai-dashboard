import { Button } from "@/components/ui/button";
import { DownArrow } from "../../components/ui/svgs";

const DashboardMain = () => {
  const user = { name: "James Harden" };
  return (
    <div>
      {/* dashboard header part */}
      <div className=" flex items-center justify-between gap-4">
        <h2 className="text-dark text-[28px] font-medium leading-[120%]">
          Hello, {user?.name || "Guest"}
        </h2>
        <Button className="bg-primary-gradient hover:bg-hover-primary-gradient">
          <span>Smart Services</span>
          <DownArrow className="-mt-1" />
        </Button>
      </div>
    </div>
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
