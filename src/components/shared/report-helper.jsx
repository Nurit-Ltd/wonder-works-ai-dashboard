// import { useNavigate } from "react-router-dom";
import {
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../../components/ui/alert-dialog";
import { useReportHelper } from "../../hooks/use-report-helper";
import Modal from "./modal";

const ReportHelper = () => {
  const { isDialogOpen, closeDialog } = useReportHelper();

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
            <div className="">ReportHelper s</div>
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel onClick={closeDialog} />
        </AlertDialogFooter>
      </AlertDialogContent>
    </Modal>
  );
};

export default ReportHelper;
