import HeadingYourRole from "../../../components/screen/pro/heading-your-role";
import YourRoleTable from "../../../components/screen/pro/your-role-table";

const YourRolePage = () => {
  return (
    <>
      <HeadingYourRole />
      <div className="bg-white rounded-2xl border my-8">
        <YourRoleTable />
      </div>
    </>
  );
};

export default YourRolePage;
