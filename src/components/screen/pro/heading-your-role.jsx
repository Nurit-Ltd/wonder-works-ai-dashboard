import { useAddRole } from "../../../hooks/use-add-role";
import AddRoleModal from "../../shared/add-role-modal";

const HeadingYourRole = () => {
  const { openDialog } = useAddRole();
  return (
    <div className=" flex items-center justify-between gap-4">
      <h2 className="text-dark text-[28px] font-medium leading-[120%]">
        Your Role
      </h2>

      <div className="relative">
        <button
          onClick={openDialog}
          title="Action"
          className="bg-primary-gradient hover:bg-hover-primary-gradient text-white inline-flex gap-2.5 items-center px-6 py-3 rounded-lg border border-primary shadow-primary-shadow"
        >
          <span className="text-sm font-medium font-dm-sans leading-4">
            Add New Role
          </span>
        </button>
      </div>
      <AddRoleModal />
    </div>
  );
};

export default HeadingYourRole;
