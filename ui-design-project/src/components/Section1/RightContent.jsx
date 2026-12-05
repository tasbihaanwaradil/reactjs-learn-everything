import RightCard from "./RightCard.jsx";

const RightContent = (props) => {
  return (
    <div id="right" className="h-full p-6 w-2/3 flex flex-nowrap gap-10 overflow-x-auto">
      {props.users.map((users) => {
        return (
          <RightCard img={users.img} tag={users.tag} intro={users.intro} />
        );
      })}
    </div>
  );
};

export default RightContent;
