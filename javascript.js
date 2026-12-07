const lunaButton = document.getElementById("lunaBtn");

lunaButton.addEventListener("click", function () {
  const lunaTab = window.open("", "_blank");

  if (!lunaTab) {
    window.alert("Please allow pop-ups to open Luna in a new tab.");
    return;
  }

  lunaTab.document.open();
  lunaTab.document.write(`<!doctype html>
    <html lang="en">
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>Luna AI</title>
        <style>
          body {
            background-color: lightblue;
            margin: 20px;
          }
          main {
            text-align: center;
          }
          #learning-panel {
            max-width: 760px;
            margin: 24px auto 0;
            line-height: 1.5;
          }
          #learning-list {
            display: inline-block;
            max-width: 760px;
            text-align: left;
          }
        </style>
      </head>
      <body>
        <main>
          <h1>Luna AI</h1>
          <p>Learning the math behind thoughtful robot design.</p>
          <p id="status">Starting up.</p>
          <p id="countdown">7</p>
          <section id="learning-panel" hidden>
            <p>This is a scripted demo, not a trained AI. It does not build or control a real robot.</p>
            <h2>Math topics Luna is exploring</h2>
            <ol id="learning-list"></ol>
            <p id="learning-done" hidden>
              Real-world robotics requires careful testing, safety limits, and human supervision.
            </p>
          </section>
        </main>
      </body>
    </html>`);
  lunaTab.document.close();

  const status = lunaTab.document.getElementById("status");
  const countdown = lunaTab.document.getElementById("countdown");
  let secondsLeft = 7;

  const timer = window.setInterval(function () {
    secondsLeft -= 1;
    countdown.textContent = String(secondsLeft);

    if (secondsLeft === 0) {
      window.clearInterval(timer);
      countdown.hidden = true;
      status.textContent = "Luna AI is learning...";
      startLearningDemo(lunaTab.document, status);
    }
  }, 1000);
});

function startLearningDemo(tabDocument, status) {
  const panel = tabDocument.getElementById("learning-panel");
  const list = tabDocument.getElementById("learning-list");
  const completion = tabDocument.getElementById("learning-done");
  const topics = [
    "Linear algebra: represent position, orientation, and sensor values.",
    "Geometry and trigonometry: describe how parts move through space.",
    "Calculus and differential equations: model changing speed and motion.",
    "Probability and statistics: account for uncertainty in sensor readings.",
    "Optimization: compare possible movements and choose efficient ones.",
    "Control theory: keep movement stable and within safe limits.",
    "Numerical methods: calculate useful approximations efficiently."
  ];

  panel.hidden = false;

  function addTopic(index) {
    if (index >= topics.length) {
      status.textContent = "Luna's learning demo is complete.";
      completion.hidden = false;
      return;
    }

    const item = tabDocument.createElement("li");
    item.textContent = topics[index];
    list.appendChild(item);

    window.setTimeout(function () {
      addTopic(index + 1);
    }, 900);
  }

  addTopic(0);
}
