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
import { useEndSession } from "../../hooks/use-end-session";
import { Button } from "../ui/button";
import Modal from "./modal";

const EndSessionModal = () => {
  const { isDialogOpen, closeDialog } = useEndSession();
  const navigate = useNavigate();

  return (
    <Modal
      isDialogOpen={isDialogOpen}
      closeDialog={closeDialog}
    >
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="text-dark text-2xl font-bold leading-[120%]">
            End Session
          </AlertDialogTitle>
          <AlertDialogDescription>
            <div className="space-y-8">
              <div className="space-y-4 text-center">
                <h2 className="text-dark text-[28px] font-bold leading-[120%] ">
                  Are you sure want to end session of meeting?
                </h2>
                <p className="font-dm-sans text-[#7b7b7b] text-base">
                  After you end session you the service will be stopped.
                </p>
              </div>
              <div className="flex items-center gap-4 w-full">
                <Button
                  onClick={closeDialog}
                  variant="outline"
                  className="border  font-dm-sans h-full rounded-lg !px-8 !py-3 text-dark w-full bg-transparent"
                >
                  Cancel
                </Button>
                <Button
                  onClick={() => navigate(routes.subscriptions)}
                  className="border border-danger rounded-lg font-dm-sans h-full  !px-8 !py-3 text-white w-full bg-danger hover:bg-red-500"
                >
                  End Now
                </Button>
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

export default EndSessionModal;
