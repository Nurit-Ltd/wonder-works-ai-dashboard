import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../../components/ui/alert-dialog";
import { routes } from "../../config/pathnames.config";
import { subscriptions } from "../../data/subscriptions.data";
import { useSubscriptionModal } from "../../hooks/use-subscription-modal";
import { CheckIcon } from "../ui/svgs";
import { Switch } from "../ui/switch";
import Modal from "./modal";

const SubscriptionModal = () => {
  const { isDialogOpen, closeDialog } = useSubscriptionModal();
  const [isYearly, setIsYearly] = useState(false);
  const navigate = useNavigate();

  const handleSubscribe = () => {
    closeDialog();
    navigate(routes.subscriptions);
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
                    checked={isYearly}
                    onCheckedChange={setIsYearly}
                  />
                  <p className="text-dark text-base leading-none">Yearly</p>
                </div>
              </div>
              {/* pricing cards */}
              <div className="grid grid-cols-3 gap-6">
                {subscriptions.map((plan, index) => (
                  <div
                    key={index}
                    className={`group rounded-lg border border-[#d7d7d7] transition-all duration-300 ease-in-out p-4 space-y-6 flex flex-col justify-between ${
                      plan.name === "Pro"
                        ? "bg-primary-light hover:border-primary"
                        : "bg-white hover:bg-primary-light hover:border-primary"
                    }`}
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-1">
                        <h3 className="text-dark text-2xl font-bold leading-[120%]">
                          {plan.name}
                        </h3>
                        {plan.label && (
                          <div
                            className={`text-xs ${plan.labelColor} text-white rounded-[33px] py-1.5 px-6 text-center font-inter border border-[#f2f2f2]`}
                          >
                            {plan.label}
                          </div>
                        )}
                      </div>
                      <p className="text-boulder text-base leading-none">
                        {plan.description}
                      </p>
                    </div>
                    <div>
                      <h5 className="text-dark text-[40px] font-bold leading-[120%]">
                        {isYearly
                          ? plan.price * 12 * (1 - (plan?.discount ?? 0) / 100)
                          : plan.price}{" "}
                        <sub className="text-boulder text-base leading-none">
                          / {isYearly ? "year" : plan.frequency}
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
                          <p className="text-cod-gray text-xs font-inter font-medium leading-[120%] flex-1">
                            {feature}
                          </p>
                        </div>
                      ))}
                    </div>
                    <div className="h-[1px] bg-[#e6e6e6] w-full" />
                    <button
                      onClick={handleSubscribe}
                      className={`w-full text-sm font-inter leading-[120%] !px-8 !py-3 shadow-primary-shadow border border-[#cdcdcd] rounded-lg group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all duration-300 ease-in-out ${
                        plan.name === "Pro"
                          ? "bg-primary text-white"
                          : "text-[#6B6B6B]"
                      }`}
                    >
                      {plan.name === "Pro" ? "Upgrade Now" : "Your Plan"}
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
