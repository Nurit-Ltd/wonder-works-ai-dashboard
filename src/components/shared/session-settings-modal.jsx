import {
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../../components/ui/alert-dialog";
import { useInterviewSessionSettings } from "../../hooks/use-interview-session-settings";
import Modal from "./modal";

import { subscription_plan_names } from "../../constants/subscription.constant";
import { useSubscription } from "../../context/subscriptions-context";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import GeneralSettings from "./general-settings";
import Permissions from "./permissions";

const SessionSettingsModal = () => {
  const { isDialogOpen, closeDialog } = useInterviewSessionSettings();
  const { selectedPlan } = useSubscription();

  return (
    <Modal
      isDialogOpen={isDialogOpen}
      closeDialog={closeDialog}
    >
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="text-dark text-2xl font-medium leading-[120%]">
            Settings
          </AlertDialogTitle>
          <AlertDialogDescription>
            <div className="space-y-8">
              <Tabs
                defaultValue={
                  selectedPlan === subscription_plan_names.aiMeetingSupport ||
                  selectedPlan === subscription_plan_names.bothPlan
                    ? "general-settings"
                    : "permission"
                }
              >
                {selectedPlan === subscription_plan_names.aiMeetingSupport ||
                selectedPlan === subscription_plan_names.bothPlan ? (
                  <TabsList className="w-full">
                    <TabsTrigger
                      className="w-full"
                      value="general-settings"
                    >
                      General Settings
                    </TabsTrigger>
                    <TabsTrigger
                      className="w-full"
                      value="permission"
                    >
                      Permission
                    </TabsTrigger>
                  </TabsList>
                ) : null}
                {selectedPlan === subscription_plan_names.aiMeetingSupport ||
                selectedPlan === subscription_plan_names.bothPlan ? (
                  <TabsContent value="general-settings">
                    <GeneralSettings />
                  </TabsContent>
                ) : null}
                <TabsContent value="permission">
                  <Permissions />
                </TabsContent>{" "}
              </Tabs>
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

export default SessionSettingsModal;
