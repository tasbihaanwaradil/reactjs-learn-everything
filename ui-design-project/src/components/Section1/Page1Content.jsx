import LeftContent from "./LeftContent";
import RightContent from "./RightContent";

const Page1Content = (props) => {
  return (
    <div className="py-10 px-18 h-[90vh] bg-amber-50 flex gap-10 items-center">
      <LeftContent />
      <RightContent users={props.users} />
    </div>
  );
};

export default Page1Content;
