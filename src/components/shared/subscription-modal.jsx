import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
} from "../../components/ui/alert-dialog";
import { useModalDialog } from "../../hooks/use-modal-dialog";

const SubscriptionModal = () => {
  const { isDialogOpen, closeDialog } = useModalDialog();

  return (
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
  );
};

export default SubscriptionModal;
