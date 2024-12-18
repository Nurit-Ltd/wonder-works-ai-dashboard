import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function TableTabs() {
  return (
    <Tabs defaultValue="completed">
      <TabsList className="w-[195px] h-[39px] bg-wild-sand border border-[#F3F3F3] rounded-xl items-center justify-center grid grid-cols-2">
        <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
        <TabsTrigger value="completed">Completed</TabsTrigger>
      </TabsList>
      <TabsContent value="upcoming"></TabsContent>
      <TabsContent value="completed"></TabsContent>
    </Tabs>
  );
}
