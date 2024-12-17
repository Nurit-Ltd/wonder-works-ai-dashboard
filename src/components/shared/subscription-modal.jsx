import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../../components/ui/alert-dialog";
import { useModalDialog } from "../../hooks/use-modal-dialog";
import { Switch } from "../ui/switch";

const SubscriptionModal = () => {
  const { isDialogOpen, closeDialog } = useModalDialog();

  return (
    <AlertDialog
      isOpen={isDialogOpen}
      onClose={closeDialog}
    >
      <AlertDialogContent className="max-w-[912px]">
        <AlertDialogHeader>
          <AlertDialogTitle className="text-dark text-2xl font-medium leading-[120%]">
            Subscription plan
          </AlertDialogTitle>
          <AlertDialogDescription>
            <div className="mb-6">
              <div className="max-w-[192px] mx-auto flex items-center gap-6">
                <p className="text-dark text-base leading-none">Monthly</p>
                <Switch />
                <p className="text-dark text-base leading-none">Yearly</p>
              </div>
            </div>
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel onClick={closeDialog} />
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default SubscriptionModal;
