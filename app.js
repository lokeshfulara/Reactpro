// CDN link kai throught react ka code likhna 
const element=React.createElement("h1",{id:"rahul", className:"first", style:{fontSize:"30px", color:"black",backgroundColor:"orange"}},"Hello Coder Army");
const element1=React.createElement("h3",{id:"mohan", className:"second", style:{fontSize:"35px", color:"white",backgroundColor:"blue"}},"Kese ho aap sab log");

const div1=React.createElement("div",{},[element,element1]);


// ReactDOM.render(element,document.getElementById("root"));  // 
const Reactroot=ReactDOM.createRoot(document.getElementById("root"));
Reactroot.render(div1);