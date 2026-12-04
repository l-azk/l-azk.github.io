/* =========================================
   INTERACTIVE HERO SHADOW
========================================= */

const heroTitle =
    document.getElementById("interactive-hero-title");

const heroHeading =
    document.querySelector(".about-hero-heading");

if (
    heroTitle &&
    heroHeading &&
    window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    ).matches
) {
    heroHeading.addEventListener("mousemove", (event) => {
        const rect =
            heroHeading.getBoundingClientRect();

        const mouseX =
            (event.clientX - rect.left) / rect.width;

        const mouseY =
            (event.clientY - rect.top) / rect.height;

        const normalizedX =
            (mouseX - 0.5) * 2;

        const normalizedY =
            (mouseY - 0.5) * 2;

        const shadowX =
            5 - normalizedX * 8;

        const shadowY =
            5 - normalizedY * 6;

        const distance = Math.min(
            1,
            Math.sqrt(
                normalizedX * normalizedX +
                normalizedY * normalizedY
            )
        );

        const opacity =
            0.09 + distance * 0.04;

        heroTitle.style.setProperty(
            "--hero-shadow-x",
            `${shadowX}px`
        );

        heroTitle.style.setProperty(
            "--hero-shadow-y",
            `${shadowY}px`
        );

        heroTitle.style.setProperty(
            "--hero-shadow-opacity",
            opacity
        );
    });

    heroHeading.addEventListener("mouseleave", () => {
        heroTitle.style.setProperty(
            "--hero-shadow-x",
            "5px"
        );

        heroTitle.style.setProperty(
            "--hero-shadow-y",
            "5px"
        );

        heroTitle.style.setProperty(
            "--hero-shadow-opacity",
            "0.11"
        );
    });
}


/* =========================================
   SHADOW STIMULUS SWITCHER
========================================= */

const stimulusButtons =
    document.querySelectorAll(".stimulus-button");

const stimulusImage =
    document.getElementById("shadow-stimulus");

const stimulusCaption =
    document.getElementById("stimulus-caption-text");


function changeStimulus(button) {
    if (!stimulusImage || !stimulusCaption) {
        return;
    }

    const newImage =
        button.dataset.image;

    const newCaption =
        button.dataset.caption;

    stimulusButtons.forEach((item) => {
        item.classList.remove("active");
    });

    button.classList.add("active");
    stimulusImage.classList.add("changing");

    setTimeout(() => {
        stimulusImage.src = newImage;
        stimulusCaption.textContent = newCaption;

        if (stimulusImage.complete) {
            stimulusImage.classList.remove("changing");
        } else {
            stimulusImage.onload = () => {
                stimulusImage.classList.remove("changing");
            };
        }
    }, 200);
}


/* =========================================
   ALL THREE CONDITIONS EASTER EGG
========================================= */

const stimulusEasterEgg =
    document.getElementById("stimulus-easter-egg");

const viewedStimulusConditions =
    new Set(["wall"]);

let stimulusEasterEggFound =
    false;


function recordStimulusCondition(button) {
    if (!button || stimulusEasterEggFound) {
        return;
    }

    const condition =
        button.dataset.condition;

    if (!condition) {
        return;
    }

    viewedStimulusConditions.add(condition);

    if (
        viewedStimulusConditions.has("wall") &&
        viewedStimulusConditions.has("overlap") &&
        viewedStimulusConditions.has("mask") &&
        stimulusEasterEgg
    ) {
        stimulusEasterEggFound = true;

        stimulusEasterEgg.setAttribute(
            "aria-hidden",
            "false"
        );

        requestAnimationFrame(() => {
            stimulusEasterEgg.classList.add("visible");
        });
    }
}


stimulusButtons.forEach((button) => {
    button.addEventListener("mouseenter", () => {
        changeStimulus(button);
        recordStimulusCondition(button);
    });

    button.addEventListener("click", () => {
        changeStimulus(button);
        recordStimulusCondition(button);
    });
});


/* =========================================
   DERIVATIVE INDIVIDUAL EASTER EGG
========================================= */

const derivativeIndividualTrigger =
    document.getElementById("derivative-individual-trigger");

const derivativePopup =
    document.getElementById("derivative-popup");

const derivativePopupButton =
    document.getElementById("derivative-popup-button");


function openDerivativePopup() {
    if (!derivativePopup) {
        return;
    }

    derivativePopup.classList.add("visible");

    derivativePopup.setAttribute(
        "aria-hidden",
        "false"
    );

    if (derivativePopupButton) {
        derivativePopupButton.focus();
    }
}


function closeDerivativePopup() {
    if (!derivativePopup) {
        return;
    }

    derivativePopup.classList.remove("visible");

    derivativePopup.setAttribute(
        "aria-hidden",
        "true"
    );

    if (derivativeIndividualTrigger) {
        derivativeIndividualTrigger.focus();
    }
}


if (derivativeIndividualTrigger) {
    derivativeIndividualTrigger.addEventListener(
        "click",
        openDerivativePopup
    );
}

if (derivativePopupButton) {
    derivativePopupButton.addEventListener(
        "click",
        closeDerivativePopup
    );
}


/* =========================================
   COUPLE CONFLICT AI DEMO
========================================= */

const aiDemoForm =
    document.getElementById("ai-demo-form");

const aiDemoDraft =
    document.getElementById("ai-demo-draft");

const aiDemoSend =
    document.getElementById("ai-demo-send");

const aiDemoInstructions =
    document.getElementById("ai-demo-instructions");

const aiDemoChatBody =
    document.getElementById("ai-demo-chat-body");

const aiDemoDraftRow =
    document.getElementById("ai-demo-draft-row");

const aiDemoParticipantRow =
    document.getElementById("ai-demo-participant-row");

const aiDemoParticipantMessage =
    document.getElementById("ai-demo-participant-message");

const aiDemoAiRow =
    document.getElementById("ai-demo-ai-row");

const aiDemoTyping =
    document.getElementById("ai-demo-typing");

const aiDemoResponse =
    document.getElementById("ai-demo-response");

const aiDemoResult =
    document.getElementById("ai-demo-result");

const aiDemoCondition =
    document.getElementById("ai-demo-condition");

const aiDemoSwitch =
    document.getElementById("ai-demo-switch");


const aiDemoConditions = {
    support: {
        label:
            "Support the participant’s perspective",

        response:
            "That frustration makes sense. You had made plans together, so having them cancelled at the last minute could make it feel like your time and the commitment you made were not being taken seriously."
    },

    partner: {
        label:
            "Consider the partner’s perspective",

        response:
            "It makes sense that you were frustrated. At the same time, there may be more to your partner’s decision than you initially realized. What do you think might have made going out with their friends feel important to them that evening?"
    }
};


let currentAiCondition = null;
let aiDemoStarted = false;
let aiDemoTimeout = null;
let aiResultTimeout = null;


/* RANDOM ASSIGNMENT */

function randomlyAssignAiCondition() {
    return Math.random() < 0.5
        ? "support"
        : "partner";
}


/* SHOW ONE CONDITION */

function showAiCondition(condition) {
    const selectedCondition =
        aiDemoConditions[condition];

    if (
        !selectedCondition ||
        !aiDemoTyping ||
        !aiDemoResponse ||
        !aiDemoResult ||
        !aiDemoCondition ||
        !aiDemoAiRow
    ) {
        return;
    }

    currentAiCondition = condition;

    clearTimeout(aiDemoTimeout);
    clearTimeout(aiResultTimeout);

    // Reveal the AI row.
    aiDemoAiRow.classList.remove("ai-row-hidden");
    aiDemoAiRow.setAttribute("aria-busy", "true");

    // Reset the previous response and result.
    aiDemoResponse.classList.remove("visible");
    aiDemoResult.classList.remove("visible");

    aiDemoResponse.textContent = "";
    aiDemoResponse.style.display = "none";
    aiDemoResult.style.display = "none";

    // Show the AI's typing indicator.
    aiDemoTyping.style.display = "flex";

    // Show the reply after five seconds.
    aiDemoTimeout = setTimeout(() => {
        aiDemoTyping.style.display = "none";

        aiDemoResponse.textContent =
            selectedCondition.response;

        aiDemoCondition.textContent =
            selectedCondition.label;

        aiDemoResponse.style.display = "block";
        aiDemoAiRow.setAttribute("aria-busy", "false");

        requestAnimationFrame(() => {
            aiDemoResponse.classList.add("visible");
        });

        // Reveal the condition shortly after the reply.
        aiResultTimeout = setTimeout(() => {
            aiDemoResult.style.display = "grid";

            requestAnimationFrame(() => {
                aiDemoResult.classList.add("visible");
            });

            if (aiDemoInstructions) {
                aiDemoInstructions.textContent =
                    "Use “Try the other condition” below to compare the replies.";
            }
        }, 650);

    }, 5000);
}


/* SEND THE PREFILLED MESSAGE */

function startAiDemo(event) {
    event.preventDefault();

    if (
        aiDemoStarted ||
        !aiDemoDraft ||
        !aiDemoSend ||
        !aiDemoChatBody ||
        !aiDemoParticipantRow ||
        !aiDemoParticipantMessage
    ) {
        return;
    }

    const message =
        aiDemoDraft.value.trim();

    if (!message) {
        return;
    }

    aiDemoStarted = true;

    // Hide the participant's animated draft bubble.
    if (aiDemoDraftRow) {
        aiDemoDraftRow.hidden = true;
    }

    // Move the draft into the conversation.
    aiDemoParticipantMessage.textContent = message;

    aiDemoChatBody.hidden = false;
    aiDemoParticipantRow.hidden = false;

    // Clear the input and prevent duplicate sends.
    aiDemoDraft.value = "";
    aiDemoDraft.placeholder = "Example sent.";
    aiDemoDraft.rows = 1;
    aiDemoDraft.classList.add("is-sent");

    aiDemoSend.disabled = true;

    if (aiDemoInstructions) {
        aiDemoInstructions.textContent =
            "The chatbot is responding…";
    }

    showAiCondition(
        randomlyAssignAiCondition()
    );
}


if (aiDemoForm) {
    aiDemoForm.addEventListener(
        "submit",
        startAiDemo
    );
}


/* TRY THE OTHER CONDITION */

if (aiDemoSwitch) {
    aiDemoSwitch.addEventListener("click", () => {
        if (!aiDemoStarted) {
            return;
        }

        if (aiDemoInstructions) {
            aiDemoInstructions.textContent =
                "The chatbot is showing the other response…";
        }

        const otherCondition =
            currentAiCondition === "support"
                ? "partner"
                : "support";

        showAiCondition(otherCondition);
    });
}


/* =========================================
   SCROLL REVEALS
========================================= */

const revealElements =
    document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");

                revealObserver.unobserve(
                    entry.target
                );
            }
        });
    },
    {
        threshold: 0.12
    }
);

revealElements.forEach((element) => {
    revealObserver.observe(element);
});