import { useState } from "react";
import { useInterviewSessionSettings } from "../../hooks/use-interview-session-settings";
import { Button } from "../ui/button";
import Select from "../ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";

const languages = [
  { id: 1, name: "English" },
  { id: 2, name: "French" },
  { id: 3, name: "Spanish" },
  { id: 4, name: "German" },
];
const GeneralSettings = () => {
  const { closeDialog } = useInterviewSessionSettings();
  const [selectedOption, setSelectedOption] = useState("");
  return (
    <div className="mt-8 space-y-8">
      <div className="space-y-3">
        <div className="space-y-2">
          <h4 className="text-cod-gray text-base font-medium leading-[120%] font-dm-sans">
            Copilot Settings
          </h4>
          <p className="text-[#878787] font-dm-sans text-xs leading-[140%]">
            Try to smiley face
          </p>
        </div>
        <Tabs
          defaultValue="low"
          className="w-full"
        >
          <TabsList className="w-full">
            <TabsTrigger
              className="w-full"
              value="low"
            >
              Low
            </TabsTrigger>
            <TabsTrigger
              className="w-full"
              value="high"
            >
              High
            </TabsTrigger>
          </TabsList>
          <TabsContent value="low">
            <p className="sr-only">Low</p>
          </TabsContent>
          <TabsContent value="high">
            <p className="sr-only">High</p>
          </TabsContent>
        </Tabs>
      </div>
      <div className="space-y-3">
        <h4 className="text-cod-gray text-base font-medium leading-[120%] font-dm-sans">
          Language Response
        </h4>
        <Select
          options={languages}
          value={selectedOption}
          placeholder="Select Language"
          onChange={setSelectedOption}
        />
      </div>
      <div className="space-y-3">
        <h4 className="text-cod-gray text-base font-medium leading-[120%] font-dm-sans">
          Copilot Settings
        </h4>

        <Tabs
          defaultValue="low"
          className="w-full"
        >
          <TabsList className="w-full">
            <TabsTrigger
              className="w-full"
              value="low"
            >
              Low
            </TabsTrigger>
            <TabsTrigger
              className="w-full"
              value="default"
            >
              Default
            </TabsTrigger>
            <TabsTrigger
              className="w-full"
              value="high"
            >
              High
            </TabsTrigger>
          </TabsList>
          <TabsContent value="low">
            <p className="sr-only">Low</p>
          </TabsContent>
          <TabsContent value="default">
            <p className="sr-only">Default</p>
          </TabsContent>
          <TabsContent value="high">
            <p className="sr-only">High</p>
          </TabsContent>
        </Tabs>
      </div>
      <div className="flex items-center gap-4 w-full">
        <Button
          onClick={closeDialog}
          variant="outline"
          className="border  font-dm-sans h-full rounded-lg !px-8 !py-3 text-dark w-full bg-transparent"
        >
          Cancel
        </Button>
        <Button
          onClick={closeDialog}
          className="border font-dm-sans h-full rounded-lg  !px-8 !py-3 text-white w-full bg-secondary-gradient hover:bg-hover-secondary-gradient"
        >
          Confirm
        </Button>
      </div>
    </div>
  );
};

export default GeneralSettings;
