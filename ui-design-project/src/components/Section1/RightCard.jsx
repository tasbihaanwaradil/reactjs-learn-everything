import RightCardContent from "./RightCardContent.jsx";
const RightCard = (props) => {
  return (
    <div className="h-full w-80 rounded-4xl overflow-hidden relative shrink-0">
      <img className="h-full w-full object-cover" src={props.img} alt="" />
      <RightCardContent intro={props.intro} tag={props.tag} />
    </div>
  );
};

export default RightCard;
