// ReactElement(Object)=>HTML(Browser Understands)

// <div>
//      <div>
//          <h1>h1111</h1>
//          <h2>h1111</h1>
//          <h3>h1111</h1>
//      </div>
// </div>

import React from "react";
import ReactDOM from "react-dom/client";
const parent = React.createElement("div", { id: "parent" }, 
    [React.createElement("div", { id: "child1", key:"div1" }, 
    [
        React.createElement("h1", { id: "grandchild1", key:"h1-1" }, "Heading 1"), 
        React.createElement("h2", { id: "grandchild2", key:"h2-1" }, "Headomg2"),
        React.createElement("h3", { id: "grandchild3", key:"h3-1" }, "H3")
    ]),
    React.createElement("div", { id: "child2", key:"div2" }, 
    [
        React.createElement("h1", { id: "grandchild11", key:"h1-2" }, "H1"), 
        React.createElement("h2", { id: "grandchild22" , key:"h2-2"}, "H2"),
        React.createElement("h3", { id: "grandchild33", key:"h3-2" }, "H3")
    ])]
);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);


// const heading=React.createElement("h1",{id: "heading"}, "Hello World");
// const root=ReactDOM.createRoot(document.getElementById("root"));
// root.render(heading);