import {
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../../components/ui/alert-dialog";
import { useNotificationModal } from "../../hooks/use-notification-modal";
import { NotificationIcon } from "../ui/svgs";
import Modal from "./modal";

const NotificationModal = () => {
  const { isDialogOpen, closeDialog } = useNotificationModal();

  const notifications = Array.from({ length: 10 }, (_, index) => ({
    id: `notif-${index + 1}`,
    title: `Upcoming interviews From ABC Company Ltd. #${index + 1}`,
    description:
      "At WonderWorksAI, we provide simple and effective AI services to help you in your professional journey. Whether you want to make meetings more productive or pass an interview, our AI-powered tools are here to support you.",
  }));

  return (
    <Modal
      isDialogOpen={isDialogOpen}
      closeDialog={closeDialog}
    >
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Notification</AlertDialogTitle>
          <AlertDialogDescription>
            <div className="max-h-[500px] overflow-y-scroll scrollbar-hide">
              {notifications.map((notification) => (
                <div
                  key={notification.id}
                  className="px-4 py-3 bg-white hover:bg-gray-50 cursor-pointer duration-300 transition-all ease-in-out flex items-center gap-3 rounded-lg"
                >
                  <div className="w-[42px] h-[42px] rounded-complete border border-border-bon-jour bg-alabaster inline-flex justify-center items-center">
                    <NotificationIcon />
                  </div>
                  <div className="flex-1 space-y-1">
                    <h4 className="text-cod-gray text-sm font-dm-sans leading-4 font-medium text-ellipsis line-clamp-1">
                      {notification.title}
                    </h4>
                    <button className="text-primary font-dm-sans text-xs leading-4">
                      Details
                    </button>
                  </div>
                </div>
              ))}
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

export default NotificationModal;
