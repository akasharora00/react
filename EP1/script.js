// ReactElement(Object)=>HTML(Browser Understands)

// <div>
//      <div>
//          <h1>h1111</h1>
//          <h2>h1111</h1>
//          <h3>h1111</h1>
//      </div>
// </div>


const parent = React.createElement("div", { id: "parent" }, 
    [React.createElement("div", { id: "child" }, 
    [
        React.createElement("h1", { id: "grandchild1" }, "H1"), 
        React.createElement("h2", { id: "grandchild2" }, "H2"),
        React.createElement("h3", { id: "grandchild3" }, "H3")
    ]),
    React.createElement("div", { id: "child" }, 
    [
        React.createElement("h1", { id: "grandchild1" }, "H1"), 
        React.createElement("h2", { id: "grandchild2" }, "H2"),
        React.createElement("h3", { id: "grandchild3" }, "H3")
    ])]
);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);

// const heading=React.createElement("h1",{id: "heading"}, "Hello World");
// const root=ReactDOM.createRoot(document.getElementById("root"));
// root.render(heading);