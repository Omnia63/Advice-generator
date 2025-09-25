const adviceNumber = document.getElementById("advice-number");
const advice = document.getElementById("advice");
const btn = document.querySelector(button);

    async function getAdvice() {
      const response = await fetch('https://api.adviceslip.com/advice', { cache: "no-cache" });
      const data = await response.json();
      adviceNumber.innerText= 'ADVICE  #' + data.slip.id;
      advice.innerText = data.slip.advice; }
