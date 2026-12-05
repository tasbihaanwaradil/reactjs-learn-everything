import { ArrowRight } from "lucide-react";
const RightCardContent = (props) => {
  return (
    <div className="absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between">
      <h2 className="bg-white rounded-full h-12 w-12 flex justify-center items-center">
        1
      </h2>
      <div className="flex flex-col">
        <p className="text-lg mb-10 text-white">{props.intro}</p>
        <div className="flex flex-row justify-between">
          <button className="bg-blue-600 text-white font-semibold px-8 py-3 rounded-full">
            {props.tag}
          </button>
          <button className="bg-blue-600 text-white font-semibold px-5 py-3 rounded-full">
            <ArrowRight />
          </button>
        </div>
      </div>
    </div>
  );
};

export default RightCardContent;
