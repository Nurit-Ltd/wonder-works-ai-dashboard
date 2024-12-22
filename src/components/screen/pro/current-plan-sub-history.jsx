import { useSubscriptionModal } from "../../../hooks/use-subscription-modal";
import SubscriptionModal from "../../shared/subscription-modal";
import { CrownPinkIcon } from "../../ui/svgs";
import SubHistoryTable from "./sub-history-table";

const CurrentPlanSubHistory = () => {
  const { openDialog } = useSubscriptionModal();
  return (
    <div className="w-full p-6 bg-white border rounded-2xl space-y-6">
      <div className="space-y-6">
        <h4 className="text-base font-semibold text-cod-gray font-dm-sans">
          Current Plan
        </h4>
        <div className="py-3 pl-3 pr-6 bg-white border rounded-xl flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-[60px] h-[60px] rounded-full bg-alabaster border border-alto flex items-center justify-center">
              <CrownPinkIcon />
            </div>
            <div className="space-y-1">
              <p className="text-sm font-medium font-dm-sans text-cod-gray">
                Pro Plan
              </p>
              <p className="text-xs font-medium font-dm-sans text-[#8F8F8F]">
                Renew on Nov, 19, 2024
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="w-[99px] h-[30px] bg-[#FEF3F2] rounded-lg border border-[#F04438] flex items-center justify-center cancel-shadow text-xs text-[#D92D20] font-dm-sans pt-0.5">
              Cancel Plan
            </button>
            <button
              onClick={openDialog}
              className="bg-secondary-gradient hover:bg-hover-secondary-gradient font-dm-sans text-white h-[30px] w-[109px] rounded-lg text-xs flex items-center justify-center pt-0.5"
            >
              Upgrade Plan
            </button>
          </div>
        </div>
      </div>
      <SubHistoryTable />
      <SubscriptionModal />
    </div>
  );
};

export default CurrentPlanSubHistory;
