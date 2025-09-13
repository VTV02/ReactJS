import "./styles.css";

const SecondComponent = () => {
  return <>Hello ReactJS</>;
};

const MyComponent = () => {
  const vInReact = 23;
  const rArray = {
    name: "Lucifer",
    age: 9999,
  };

  return <h1 className="child">Hello ReactJS {rArray.name}</h1>;
};

export { MyComponent, SecondComponent };
