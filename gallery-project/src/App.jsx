import axios from "axios";
import { useEffect, useState } from "react";
const App = () => {
  const [data, setData] = useState([]);
  const [index, setIndex] = useState(1);
  const getData = async () => {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=21`,
    );
    setData(response.data);
  };

  useEffect(() => {
    getData();
  }, [index]);

  //loading state
  let printUserData = (
    <h3 className="text-gray-500 text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -translate-1/2">
      Loading....
    </h3>
  );

  if (data.length > 0) {
    printUserData = data.map((elem, idx) => {
      return (
        <div className="h-40 w-44">
          <img
            className="h-[90%] w-full object-cover"
            src={elem.download_url}
            alt=""
          />
          <h1>{elem.author}</h1>
        </div>
      );
    });
  }

  return (
    <div className="bg-black h-screen text-white overflow-auto">
      {/* <button
        onClick={getData}
        className="bg-white text-black px-5 py-2 m-2 active:scale-95"
      >
        Get Data
      </button> */}
      <div className="flex gap-5 flex-wrap">{printUserData}</div>
      <div className="flex justify-center gap-5 p-4">
        <button
          onClick={() => {
            if (index > 1) {
              setIndex(index - 1);
            }
          }}
          className="bg-amber-300 text-black px-4 py-2"
        >
          Prev
        </button>
        <button className="text-white px-4 py-2">Page {index}</button>
        <button
          onClick={() => {
            setData([]);
            setIndex(index + 1);
          }}
          className="bg-amber-300 text-black px-4 py-2"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default App;
