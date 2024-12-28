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
import { useSubscription } from "../../context/subscriptions-context";
import { subscriptions } from "../../data/subscriptions.data";
import { useSubscriptionModal } from "../../hooks/use-subscription-modal";
import { CheckIcon } from "../ui/svgs";
import { Switch } from "../ui/switch";
import Modal from "./modal";

const SubscriptionModal = () => {
  const { isDialogOpen, closeDialog } = useSubscriptionModal(); // Assuming this manages the modal state
  const { selectedPlan, billingCycle, selectPlan, toggleBillingCycle } =
    useSubscription();
  const navigate = useNavigate();

  const handleSubscribe = (planName) => {
    selectPlan(planName); // Update the selected plan in context
    closeDialog();
    navigate(routes.home);
  };

  return (
    <Modal
      isDialogOpen={isDialogOpen}
      closeDialog={closeDialog}
    >
      <AlertDialogContent className="max-w-[912px]">
        <AlertDialogHeader>
          <AlertDialogTitle className="text-dark text-2xl font-medium leading-[120%] !text-center">
            Subscription plan
          </AlertDialogTitle>
          <AlertDialogDescription>
            <div>
              <div className="mb-6">
                <div className="max-w-[192px] mx-auto flex items-center gap-6">
                  <p className="text-dark text-base leading-none">Monthly</p>
                  <Switch
                    checked={billingCycle === "Quarterly"}
                    onCheckedChange={toggleBillingCycle}
                  />
                  <p className="text-dark text-base leading-none">Quarterly</p>
                </div>
              </div>
              {/* Pricing Cards */}
              <div className="grid grid-cols-3 gap-6">
                {subscriptions.map((plan, index) => (
                  <div
                    key={index}
                    className={`group rounded-lg border border-[#d7d7d7] transition-all duration-300 ease-in-out p-4 space-y-6 flex flex-col justify-between ${
                      selectedPlan === plan.name
                        ? "bg-secondary-linear border-primary"
                        : "bg-white hover:bg-secondary-linear hover:border-primary"
                    }`}
                  >
                    <div className="space-y-4">
                      <div className="inline-flex flex-col gap-3">
                        {plan.label && (
                          <div
                            className={`text-xs ${plan.labelColor} text-white rounded-[33px] py-1.5 px-6 text-center font-dm-sans border border-[#f2f2f2]`}
                          >
                            {plan.label}
                          </div>
                        )}
                        <h3 className="text-dark text-2xl font-bold leading-[120%]">
                          {plan.name}
                        </h3>
                      </div>
                      <p className="text-boulder text-base leading-none">
                        {plan.description}
                      </p>
                    </div>
                    <div>
                      <h5 className="text-dark text-[40px] font-bold leading-[120%]">
                        $
                        {billingCycle === "Quarterly"
                          ? plan.price.quarterly
                          : plan.price.monthly}
                        <sub className="text-boulder text-base leading-none">
                          /{" "}
                          {billingCycle === "Quarterly"
                            ? "quarterly"
                            : plan.frequency}
                        </sub>
                      </h5>
                    </div>
                    <div className="h-[1px] bg-[#e6e6e6] group-hover:bg-white w-full" />
                    <div className="space-y-4">
                      {plan.features.map((feature, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-center gap-3"
                        >
                          <div className="w-9 h-9 border border-[#D7D7D7] bg-alabaster rounded-complete flex items-center justify-center">
                            <CheckIcon />
                          </div>
                          <p className="text-cod-gray text-xs font-dm-sans font-medium leading-[120%] flex-1">
                            {feature}
                          </p>
                        </div>
                      ))}
                    </div>
                    <div className="h-[1px] bg-[#e6e6e6] w-full" />
                    <button
                      onClick={() => handleSubscribe(plan.name)}
                      className={`w-full text-sm font-dm-sans leading-[120%] !px-8 !py-3 shadow-primary-shadow border border-[#cdcdcd] rounded-lg group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all duration-300 ease-in-out ${
                        selectedPlan === plan.name
                          ? "bg-primary text-white border-primary"
                          : "text-[#6B6B6B]"
                      }`}
                    >
                      {selectedPlan === plan.name
                        ? "Your Plan"
                        : "Upgrade Plan"}
                    </button>
                  </div>
                ))}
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

export default SubscriptionModal;
