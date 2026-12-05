import React from "react";
import Section1 from "./components/Section1/Section1";
import Section2 from "./components/Section2/Section2";

const App = () => {
  const users = [
    {
      img: "https://images.pexels.com/photos/5439443/pexels-photo-5439443.jpeg",
      intro: "Happy with services that meet their everyday needs.",
      tag: "Satisfied",
    },
    {
      img: "https://images.pexels.com/photos/6801865/pexels-photo-6801865.jpeg",
      intro: "Struggling to access services that truly serve them.",
      tag: "Underserved",
    },
    {
      img: "https://images.pexels.com/photos/33100452/pexels-photo-33100452.jpeg",
      intro: "Have limited access to traditional banking services.",
      tag: "Underbanked",
    },
  ];
  return (
    <div>
      <Section1 users={users} />
      <Section2 />
    </div>
  );
};

export default App;
