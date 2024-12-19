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

import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import GeneralSettings from "./general-settings";
import Permission from "./Permission";

const SessionSettingsModal = () => {
  const { isDialogOpen, closeDialog } = useInterviewSessionSettings();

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
              <Tabs defaultValue="general-settings">
                <TabsList>
                  <TabsTrigger value="general-settings">
                    General Settings
                  </TabsTrigger>
                  <TabsTrigger value="Permission">Permission</TabsTrigger>
                </TabsList>
                <TabsContent value="general-settings">
                  <GeneralSettings />
                </TabsContent>
                <TabsContent value="Permission">
                  <Permission />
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
