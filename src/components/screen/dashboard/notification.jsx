import { useState } from "react";
import { Link } from "react-router-dom";
import { NotificationIcon } from "../../ui/svgs";

// Generate Fake Data (with unique IDs)
const notifications = Array.from({ length: 10 }, (_, index) => ({
  id: `notif-${index + 1}`,
  title: `Upcoming interviews From ABC Company Ltd. #${index + 1}`,
  description:
    "At WonderWorksAI, we provide simple and effective AI services to help you in your professional journey. Whether you want to make meetings more productive or pass an interview, our AI-powered tools are here to support you.",
}));

const Notification = () => {
  const [showAll, setShowAll] = useState(false);

  const toggleShowAll = () => {
    setShowAll((prev) => !prev); // Toggle between true and false
  };

  return (
    <div className="border rounded-2xl bg-white space-y-2 p-2">
      <div className="flex items-center justify-between gap-4 p-4">
        <h2 className="text-cod-gray text-base font-inter leading-5 font-semibold">
          Notification
        </h2>
        <button
          className="text-primary font-medium text-sm font-inter leading-4"
          onClick={toggleShowAll}
        >
          {showAll ? "Show Less" : "Show All"}
        </button>
      </div>
      <div
        className={`h-[296px] overflow-y-scroll scrollbar-hide space-y-2 2xl:space-y-0.5 2xl:h-auto`}
      >
        {notifications
          .slice(0, showAll ? notifications.length : 4) // Show all when showAll is true, else only the latest one
          .map((notification) => (
            <div
              key={notification.id}
              className="px-4 py-3 bg-white hover:bg-gray-50 cursor-pointer duration-300 transition-all ease-in-out flex items-center gap-3"
            >
              <div className="w-[42px] h-[42px] rounded-complete border border-border-bon-jour bg-alabaster inline-flex justify-center items-center">
                <NotificationIcon />
              </div>
              <div className="flex-1 space-y-1">
                <h4 className="text-cod-gray text-sm font-inter leading-4 font-medium text-ellipsis line-clamp-1">
                  {notification.title}
                </h4>
                <Link
                  to={`/notifications/${notification.id}`}
                  className="text-mountain-mist font-inter text-xs leading-4 underline underline-offset-2"
                >
                  Details
                </Link>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default Notification;
