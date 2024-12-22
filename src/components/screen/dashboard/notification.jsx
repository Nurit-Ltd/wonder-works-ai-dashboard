import { useNotificationModal } from "../../../hooks/use-notification-modal";
import NotificationModal from "../../shared/notifications-modal";
import { NotificationIcon } from "../../ui/svgs";

// Generate Fake Data (with unique IDs)
const notifications = Array.from({ length: 10 }, (_, index) => ({
  id: `notif-${index + 1}`,
  title: `Upcoming interviews From ABC Company Ltd. #${index + 1}`,
  description:
    "At WonderWorksAI, we provide simple and effective AI services to help you in your professional journey. Whether you want to make meetings more productive or pass an interview, our AI-powered tools are here to support you.",
}));

const Notification = () => {
  const { openDialog } = useNotificationModal();

  return (
    <div className="border rounded-2xl bg-white space-y-2 p-2">
      <div className="flex items-center justify-between gap-4 p-4">
        <h2 className="text-cod-gray text-base font-dm-sans leading-5 font-semibold">
          Notification
        </h2>
        <button
          className="text-primary font-medium text-sm font-dm-sans leading-4"
          onClick={openDialog}
        >
          Show All
        </button>
      </div>
      <div
        className={`h-[296px] overflow-y-scroll scrollbar-hide space-y-2 2xl:space-y-0.5 2xl:h-[275px]`}
      >
        {notifications.slice(0, 4).map((notification) => (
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
      <NotificationModal />
    </div>
  );
};

export default Notification;
