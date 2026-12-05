import Card from "./components/Card";

const App = () => {
  const userName = "Tasbiha";
  return (
    <>
      <div>
        <div className="card">
          <h1>Card Heading</h1>
          <p>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Aliquam,
            voluptatum iusto! Velit qui porro rem molestias repellendus suscipit
            commodi nulla eius esse ipsam, autem neque. Impedit reprehenderit
            provident similique ea?
          </p>
        </div>
      </div>

      <Card />
    </>
  );
};

export default App;
