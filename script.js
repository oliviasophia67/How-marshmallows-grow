const button = document.getElementById("greet-btn");
const message = document.getElementById("message");
const simulator = document.getElementById("growth-simulator");
const marshmallowInfo = document.getElementById("marshmallow-info");
const microwave = document.getElementById("Microwave");
const extraInfo = document.getElementById("extra-info");
const extraInfo2 = document.getElementById("extra-info2");
const quizChoices = document.querySelectorAll(".quiz-choice");
const quizSection = document.getElementById("quiz-section");
const quizSteps = document.querySelectorAll(".quiz-step");
const nextButtons = document.querySelectorAll(".next-btn");
const timelineMessage = document.getElementById("timeline-message");
button.addEventListener("click", () => {
  message.textContent = "To start off here is the basics: ";
  marshmallowInfo.textContent = "Marshmallows are composed of sugar, gelatin, and water, with air built into the structure. This structure with air within is what mostly allows it to expand. ";
  microwave.textContent = "Unlike an oven, a microwave sends electromagnetic waves into the food, instead of heating up the air. These waves are produced by a magnetron, and as they reach polar molecules within food—such as water and sugars—these molecules begin to flip back and forth and move quickly. They flip billions of times per second, which then produces heat from the friction of their fast movements. ";
  timelineMessage.textContent = "The below slider shows the progress of the marshmallow as it is in the microwave going up to one minute. There is some type of change roughly every 10 seconds, sometimes a bit more. The image to the right of it is a representation of the marshmallow's growth, and is not to scale.";
  simulator.style.display = "block";
  extraInfo.textContent = "So how does it realy work at a moleular level?";
  extraInfo2.textContent = "The expansion is caused by the rapid heating of the water molecules inside the marshmallow, which turns the water into steam and increases the pressure inside the trapped air pockets. These polar water molecules are heated by microwaves, which have a frequency of about 2.45 GHz and a wavelength of around 12 centimeters. As these waves bounce around the inside of the microwave and penetrate the food, their rapidly alternating electric field causes the polar molecules—which have positively and negatively charged ends—to constantly flip back and forth to align with it. As these polar molecules twist and bump against each other and surrounding nonpolar molecules, that molecular friction transfers energy into random motion, which produces heat.    ";
  simulator.style.display = "block";
  quizSection.style.display = "block";
});

const slider = document.getElementById("time-slider");
const timeValue = document.getElementById("time-value");
const visual = document.getElementById("marshmallow-visual");
const statusText = document.getElementById("growth-status");

function updateGrowth(seconds) {
  const t = Number(seconds);
  timeValue.textContent = t;

  const scale = 1 + t * 0.01;
  visual.style.transform = `scale(${scale.toFixed(2)})`;

  if (t === 0) {
    statusText.textContent =
      "0s: Normal sized marshamllow: air bubbles and water are at room temperature.";
  } else if (t <= 10) {
    statusText.textContent = `${t}s: The microwave sends particles that begin to excite the water within the structure of the marshmallow.`;
  } else if (t <= 20) {
    statusText.textContent = `${t}s: The heat begins to melt the gelatin and the sugar walls are softened that were holding together the air within the marshmallow.`;
  } else if (t <= 30) {
    statusText.textContent = `${t}s: The water is turned into steam within the marshmallow and pressure builds.`;
  } else if (t <= 45) {
    statusText.textContent = `${t}s: Within this time most of the air is released as it can't be held anymore. Bubbles pop and steam is released.`;
  } else {
    statusText.textContent = `${t}s: The marshmallow begins to shrink and caramelize in the center as the sugar is burned.`;
  }
}

slider.addEventListener("input", (event) => {
  updateGrowth(event.target.value);
});

quizChoices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const step = choice.closest(".quiz-step");
    const feedback = step.querySelector(".quiz-feedback");
    const nextBtn = step.querySelector(".next-btn");
    const isRight = choice.dataset.correct === "true";

    if (isRight) {
      feedback.textContent =
        step.dataset.explanation || "Correct! Nice work.";
    } else {
      feedback.textContent = "So close! try one of the other options";
    }

    if (nextBtn) {
      nextBtn.style.display = "inline-block";
    }
  });
});

nextButtons.forEach((btn, index) => {
  btn.addEventListener("click", () => {
    quizSteps[index].style.display = "none";

    if (quizSteps[index + 1]) {
      quizSteps[index + 1].style.display = "block";
    } else {
      const doneMsg = document.createElement("p");
      doneMsg.textContent = "Great work on the quiz!";
      quizSection.appendChild(doneMsg);
    }
  });
});

// Make sure to run once on page load
updateGrowth(slider.value);
