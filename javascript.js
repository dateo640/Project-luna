console.log("from script file");
console.log("do not paste information onto here or any script");


const lunaButton = document.getElementById("lunaBtn");


lunaButton.addEventListener("click", function() {
  const newTab = window.open("", "_blank");
  
  newTab.document.write("<h1>Hello World</h1>");
  newTab.document.close(); 
});
