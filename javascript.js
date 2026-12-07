console.log("do not paste information onto here or any script");
console.log("im watching you ")
console.log("©")

const lunaButton = document.getElementById("lunaBtn");


lunaButton.addEventListener("click", function() {
  const newTab = window.open("", "_blank");
  
  newTab.document.write("<h1> Luna v1 </h1>");
newTab.document.body.style.backgroundColor = "lightblue"; newTab.document.write(`
  <h2>Please wait <span id="countdown">7</span> seconds</h2>
  <script>
    let timeLeft = 7;
    const timerElement = document.getElementById('countdown');

    const countdown = setInterval(() => {
      timeLeft--;
      timerElement.textContent = timeLeft;

      if (timeLeft <= 0) {
        clearInterval(countdown);
        redirecting:
         window.location.href = "https://sparxmaths.com/";
      }
    }, 1000);
  </script>
`);

newTab.document.close();
});
