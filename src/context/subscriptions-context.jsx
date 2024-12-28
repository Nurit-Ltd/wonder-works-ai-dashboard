/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from "react";
import { billingCycles } from "../constants/subscription.constant";

// Create the context
const SubscriptionContext = createContext();

// Context Provider
export const SubscriptionProvider = ({ children }) => {
  const [selectedPlan, setSelectedPlan] = useState("");
  const [billingCycle, setBillingCycle] = useState(billingCycles.monthly);

  // Function to handle plan selection
  const selectPlan = (plan) => {
    setSelectedPlan(plan);
  };

  // Function to toggle billing cycle
  const toggleBillingCycle = () => {
    setBillingCycle((prev) =>
      prev === billingCycles.monthly
        ? billingCycles.quarterly
        : billingCycles.monthly
    );
  };

  return (
    <SubscriptionContext.Provider
      value={{
        selectedPlan,
        setSelectedPlan,
        billingCycle,
        selectPlan,
        toggleBillingCycle,
      }}
    >
      {children}
    </SubscriptionContext.Provider>
  );
};

// Custom Hook
export const useSubscription = () => useContext(SubscriptionContext);
