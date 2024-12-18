// import { useNavigate } from "react-router-dom";
import { useState } from "react";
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
  const [title, setTitle] = useState("Meeting with XYZ Company");

  return (
    <Modal isDialogOpen={isDialogOpen} closeDialog={closeDialog}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="text-dark text-2xl font-medium leading-[120%]">
            Setup Interview Helper
          </AlertDialogTitle>
          <AlertDialogDescription>
            <div className="space-y-8 h-[600px] overflow-y-auto scrollbar-hide">
              <div className="space-y-3">
                <label
                  htmlFor="Meeting Title"
                  className="font-inter font-medium text-cod-gray"
                >
                  Meeting Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 flex items-center py-4 bg-white border border-alto text-sm font-medium text-dark rounded-lg outline-none font-inter"
                />
              </div>
              <div className="space-y-3">
                <label
                  htmlFor="Agenda"
                  className="font-inter font-medium text-cod-gray"
                >
                  Agenda
                </label>
                <textarea className="w-full h-[145px] px-3 flex items-center py-4 bg-white border border-alto text-sm font-medium text-dark rounded-lg outline-none font-inter resize-none">
                  Lorem ipsum dolor sit amet consectetur. Commodo ultrices sit
                  turpis diam curabitur risus nullam suspendisse tincidunt.
                  Massa id in sed aenean ut vitae. Vestibulum aliquam dictumst
                  tortor est ut. Mauris in ut vel nisl gravida enim. et. dictumst  nisl gravida enim.
                </textarea>
              </div>
              <div className="space-y-3">
                <label
                  htmlFor="Agenda"
                  className="font-inter font-medium text-cod-gray"
                >
                  Objectives
                </label>
                <textarea className="w-full h-[145px] px-3 flex items-center py-4 bg-white border border-alto text-sm font-medium text-dark rounded-lg outline-none font-inter resize-none">
                  Lorem ipsum dolor sit amet consectetur. Commodo ultrices sit
                  turpis diam curabitur risus nullam suspendisse tincidunt.
                  Massa id in sed aenean ut vitae. Vestibulum aliquam dictumst
                  tortor est ut. Mauris in ut vel nisl gravida enim. et. dictumst  nisl gravida enim.
                </textarea>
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

export default ReportHelper;
