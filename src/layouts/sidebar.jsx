import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import {
  CrownIcon,
  DownArrow,
  HomeIcon,
  UserIcon,
} from "../components/ui/svgs";
import { routes } from "../constants/pathnames.constant";
import { subscription_plan_names } from "../constants/subscription.constant";
import { useSubscription } from "../context/subscriptions-context";
import { profileItems, sidebarItems } from "../data/sidebar.data";
import { useSubscriptionModal } from "../hooks/use-subscription-modal";

const SidebarItem = ({ to, icon: Icon, label, badge, disabled }) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  const { openDialog } = useSubscriptionModal();

  const handleSubscriptionPlan = () => {
    openDialog(); // Trigger the subscription modal
  };

  return (
    <li>
      {!disabled ? (
        <Link
          to={to}
          className={`inline-flex gap-1 items-center justify-between p-3 border rounded-lg w-full ${
            isActive ? "bg-secondary-gradient text-white" : "bg-transparent"
          }`}
        >
          <div className="inline-flex gap-2.5 items-center">
            {Icon && (
              <Icon
                className={`w-4 h-4 ${isActive ? "text-white" : "text-black"}`}
              />
            )}
            <span
              className={`text-xs font-medium ${
                isActive ? "text-white" : "text-dark"
              }`}
            >
              {label}
            </span>
          </div>
          {badge && (
            <img
              src={badge}
              alt="badge"
            />
          )}
        </Link>
      ) : (
        <button
          onClick={handleSubscriptionPlan}
          className="inline-flex gap-1 items-center justify-between p-3 border rounded-lg w-full bg-transparent hover:bg-gray-200"
        >
          <div className="inline-flex gap-2.5 items-center">
            {Icon && <Icon className="w-4 h-4 text-black" />}
            <span className="text-xs font-medium text-dark">{label}</span>
          </div>
          {badge && (
            <img
              src={badge}
              alt="badge"
            />
          )}
        </button>
      )}
    </li>
  );
};

const DropdownMenu = ({ isOpen, items }) => (
  <ul
    className={`space-y-3 px-3 pb-3 transition-all duration-300 overflow-hidden ${
      isOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
    }`}
  >
    {items.map((item, index) => (
      <SidebarItem
        key={index}
        {...item}
      />
    ))}
  </ul>
);

const Sidebar = () => {
  const [openDropdown, setOpenDropdown] = useState(false);
  const { openDialog } = useSubscriptionModal();
  const location = useLocation();
  const pathname = location.pathname;
  const navigate = useNavigate();
  const { selectedPlan } = useSubscription();

  const enhancedSidebarItems = sidebarItems.map((item) => {
    const isMeetingAssistant = item.to === routes.meetingAssistant;
    const isInterviewHelper = item.to === routes.interviewHelper;

    // Check subscription conditions
    const isMeetingSubscribed =
      selectedPlan === subscription_plan_names.aiMeetingSupport ||
      selectedPlan === subscription_plan_names.bothPlan;
    const isInterviewSubscribed =
      selectedPlan === subscription_plan_names.smartInterviewHelper ||
      selectedPlan === subscription_plan_names.bothPlan;

    if (isMeetingAssistant) {
      return {
        ...item,
        badge: isMeetingSubscribed ? null : item.badge,
        disabled: !isMeetingSubscribed,
      };
    }

    if (isInterviewHelper) {
      return {
        ...item,
        badge: isInterviewSubscribed ? null : item.badge,
        disabled: !isInterviewSubscribed,
      };
    }

    return item;
  });

  const handleDropdownToggle = () => setOpenDropdown((prev) => !prev);

  return (
    <aside className="fixed top-0 w-[236px] px-6 pb-6 pt-24 border-r h-screen overflow-hidden hidden xl:block font-dm-sans">
      <ul className="space-y-3 h-[62%] 2xl:h-[37%] 3xl:h-[55%] overflow-y-scroll scrollbar-hide">
        {pathname === "/pro" && (
          <li>
            <Link
              to="/"
              className={`inline-flex gap-1 items-center justify-between p-3 border rounded-lg w-full bg-secondary-gradient text-white
            }`}
            >
              <div className="inline-flex gap-2.5 items-center">
                <HomeIcon className={`w-4 h-4 text-white`} />
                <span
                  className={`text-xs font-medium text-white
                }`}
                >
                  Home
                </span>
              </div>
            </Link>
          </li>
        )}
        {enhancedSidebarItems
          .slice(pathname === "/pro" ? 1 : 0, 3)
          .map((item, index) => (
            <SidebarItem
              key={index}
              {...item}
            />
          ))}

        <li className="border rounded-lg w-full flex flex-col gap-1.5">
          <Button
            onClick={handleDropdownToggle}
            variant="outline"
            className="inline-flex gap-1 border-none p-3 h-auto w-full items-center hover:bg-transparent justify-between"
          >
            <div className="inline-flex gap-2.5 items-center">
              <UserIcon className="text-black" />
              <span className="text-xs font-medium text-dark">Profile</span>
            </div>
            <DownArrow
              className={`transform transition-transform duration-300 ${
                openDropdown ? "rotate-180" : "rotate-0"
              }`}
            />
          </Button>
          {openDropdown && (
            <DropdownMenu
              isOpen={openDropdown}
              items={profileItems}
            />
          )}
        </li>

        {enhancedSidebarItems.slice(3).map((item, index) => (
          <SidebarItem
            key={index}
            {...item}
          />
        ))}
      </ul>

      <div className="absolute bottom-6 right-6 left-6">
        <div className="max-w-[188px] max-h-[341px] h-full space-y-4 flex flex-col justify-between">
          <div className="hidden xxl:block p-4 border rounded-xl bg-white space-y-3 h-[210px]">
            <div className="flex items-center justify-between gap-1">
              <div className="p-2 rounded-full border border-border-bon-jour inline-block">
                <UserIcon className="text-black" />
              </div>
              <p className="text-xs font-medium leading-3 text-cod-gray">
                Setup profile
              </p>
              <p className="text-[10px] text-mountain-mist leading-3 font-medium">
                2/4
              </p>
            </div>
            <div className="relative bg-seashell h-2 w-full">
              <div className="absolute top-0 left-0 w-1/2 h-full bg-primary-linear rounded-full" />
            </div>
            <p className="text-xs font-normal leading-none text-boulder">
              At WonderWorksAI, we provide simple and effective AI services to
              help you in your professional journey.
            </p>
            <Button
              onClick={() => navigate(routes.settings)}
              variant="outline"
              className="w-full text-cod-gray text-xs leading-3 !px-8 !py-2 rounded-lg border border-border-shark shadow-primary-shadow"
            >
              Setup Now
            </Button>
          </div>
          <div className="p-4 rounded-xl gradient-bg bg-white h-[115px] space-y-5">
            <div className="flex items-center gap-2">
              <div className="bg-white border-primary p-2 rounded border inline-block">
                <CrownIcon />
              </div>
              <div className="space-y-0.5">
                <p className="text-cod-gray text-sm font-semibold leading-4">
                  Pro Plan
                </p>
                <p className="text-[10px] leading-3 text-[#717171]">
                  Renew on Nov, 19, 2024
                </p>
              </div>
            </div>
            <Button
              onClick={openDialog}
              className="w-full text-white text-xs leading-3 !px-8 !py-2 rounded-lg border border-border-shark shadow-primary-shadow bg-secondary-gradient hover:bg-hover-secondary-gradient"
            >
              Upgrade Plan
            </Button>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
