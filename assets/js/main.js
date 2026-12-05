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

/* =========================================
   LANDING PAGE

   - Stationary avatar
   - Wrist-only waving animation
   - Flowing navy background
   - Static white background texture
   - Landing shrinks during scrolling
   - Navigation appears after landing
========================================= */

(() => {
    const scene =
        document.getElementById("landing-scene");

    const intro =
        document.getElementById("intro");

    const canvas =
        document.getElementById("landing-canvas");

    if (!scene || !intro || !canvas) {
        return;
    }

    /*
       Stop an existing copy of this animation
       before initializing another one.
    */
    window.albertLandingMotion?.destroy();

    const character =
        intro.querySelector(".pixel-albert");

    const hand =
        document.getElementById("pixel-albert-hand");

    const arrow =
        intro.querySelector(".landing-scroll-arrow");

    const header =
        document.querySelector(".site-header");

    const reducedMotion =
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

    const events =
        new AbortController();

    const signal =
        events.signal;

    const CYCLE_DURATION = 12000;

    const startedAt =
        performance.now();

    let animationFrame = null;
    let scrollFrame = null;
    let resizeTimer = null;

    let isVisible = true;
    let destroyed = false;

    let sceneTop = 0;
    let sceneHeight = 1;
    let headerThreshold = 80;

    let lastBackgroundDraw = -Infinity;
    let lastScrollTime = -Infinity;

    let previousWidth = 0;
    let previousHeight = 0;

    document.body.classList.add("has-landing-motion");

    header?.classList.remove("over-landing");

    /*
       Remove movement left over from earlier versions.
       The entire landing still scales during scrolling.
    */
    if (character) {
        character.style.setProperty(
            "transform",
            "none",
            "important"
        );

        character.style.setProperty(
            "animation",
            "none",
            "important"
        );
    }


    /* =====================================
       SHARED ANIMATION CLOCK
    ===================================== */

    function getPhase(now) {
        if (reducedMotion.matches) {
            return 0;
        }

        const elapsed =
            (now - startedAt) % CYCLE_DURATION;

        return (
            elapsed / CYCLE_DURATION
        ) * Math.PI * 2;
    }


    /* =====================================
       SCROLL EFFECT

       Uses cached measurements instead of
       measuring layout during every scroll.
    ===================================== */

    function updateScroll() {
        scrollFrame = null;

        const progress = Math.max(
            0,
            Math.min(
                1,
                (window.scrollY - sceneTop) / sceneHeight
            )
        );

        const scale = reducedMotion.matches
            ? 1
            : 1 - progress * 0.18;

        intro.style.transform =
            `translateZ(0) scale(${scale.toFixed(5)})`;

        if (header) {
            const remainingHeight =
                sceneTop
                + sceneHeight
                - window.scrollY;

            header.classList.toggle(
                "is-past-intro",
                remainingHeight <= headerThreshold
            );
        }
    }

    function onScroll() {
        lastScrollTime =
            performance.now();

        if (scrollFrame === null) {
            scrollFrame =
                requestAnimationFrame(updateScroll);
        }
    }

    function measureLayout() {
        sceneTop =
            scene.getBoundingClientRect().top
            + window.scrollY;

        sceneHeight =
            Math.max(1, scene.offsetHeight);

        headerThreshold = Math.max(
            80,
            header?.offsetHeight || 0
        );

        updateScroll();
    }


    /* =====================================
       WEBGL BACKGROUND
    ===================================== */

    function createRenderer() {
        const gl = canvas.getContext("webgl", {
            alpha: false,
            antialias: false,
            depth: false,
            stencil: false,
            powerPreference: "low-power"
        });

        if (!gl) {
            return null;
        }

        const vertexSource = `
            attribute vec2 a_position;

            void main() {
                gl_Position = vec4(
                    a_position,
                    0.0,
                    1.0
                );
            }
        `;

        const fragmentSource = `
            precision mediump float;

            uniform vec2 u_resolution;
            uniform float u_phase;
            uniform float u_paper;

            float folds(vec2 p, float phase) {
                float breath = sin(phase);
                float drift = cos(phase);

                float bend =
                    0.58 * sin(
                        p.y * 0.85
                        + breath * 0.65
                    )
                    + 0.24 * sin(
                        p.y * 1.65
                        - drift * 0.45
                    );

                return
                    sin(
                        p.x * 1.45
                        + p.y * 0.45
                        + bend
                        + breath * 0.5
                    )
                    + 0.32 * sin(
                        p.x * 2.65
                        - p.y * 0.55
                        - drift * 0.4
                    )
                    + 0.12 * sin(
                        p.x * 0.7
                        + p.y * 1.9
                        + breath * 0.3
                    );
            }

            void main() {
                vec2 uv =
                    gl_FragCoord.xy / u_resolution;

                vec2 p =
                    (uv - 0.5)
                    * vec2(
                        u_resolution.x / u_resolution.y,
                        1.0
                    )
                    * 2.5;

                float height =
                    folds(p, u_phase);

                float epsilon = 0.025;

                float dx = (
                    folds(
                        p + vec2(epsilon, 0.0),
                        u_phase
                    ) - height
                ) / epsilon;

                float dy = (
                    folds(
                        p + vec2(0.0, epsilon),
                        u_phase
                    ) - height
                ) / epsilon;

                vec3 normal = normalize(
                    vec3(
                        -dx * 1.15,
                        -dy * 1.15,
                        1.0
                    )
                );

                vec3 light = normalize(
                    vec3(-0.45, 0.6, 1.0)
                );

                vec3 halfLight = normalize(
                    light + vec3(0.0, 0.0, 1.0)
                );

                float diffuse = max(
                    dot(normal, light),
                    0.0
                );

                float sheen = pow(
                    max(
                        dot(normal, halfLight),
                        0.0
                    ),
                    8.0
                );

                float illumination =
                    diffuse * 0.68
                    + (height * 0.35 + 0.5) * 0.32;

                /*
                   White version of the same surface.
                   Captured once as a static texture.
                */
                if (u_paper > 0.5) {
                    float shade = (
                        1.0
                        - smoothstep(
                            0.12,
                            0.92,
                            illumination
                        )
                    ) * 0.026;

                    gl_FragColor = vec4(
                        vec3(1.0 - shade),
                        1.0
                    );

                    return;
                }

                /*
                   Deep navy with subtle highlights.
                */
                vec3 ink =
                    vec3(0.009, 0.018, 0.032);

                vec3 blue =
                    vec3(0.06, 0.18, 0.28);

                vec3 color = mix(
                    ink,
                    blue,
                    smoothstep(
                        0.12,
                        0.92,
                        illumination
                    )
                );

                color +=
                    vec3(0.035, 0.065, 0.075)
                    * sheen
                    * 0.65;

                float vignette =
                    1.0 - smoothstep(
                        0.22,
                        0.8,
                        length(
                            (uv - 0.5)
                            * vec2(1.1, 0.95)
                        )
                    );

                color *=
                    0.4 + vignette * 0.6;

                gl_FragColor =
                    vec4(color, 1.0);
            }
        `;

        function compileShader(type, source) {
            const shader =
                gl.createShader(type);

            if (!shader) {
                throw new Error(
                    "Could not create landing shader."
                );
            }

            gl.shaderSource(shader, source);
            gl.compileShader(shader);

            if (
                !gl.getShaderParameter(
                    shader,
                    gl.COMPILE_STATUS
                )
            ) {
                const message =
                    gl.getShaderInfoLog(shader);

                gl.deleteShader(shader);

                throw new Error(message);
            }

            return shader;
        }

        const vertexShader =
            compileShader(
                gl.VERTEX_SHADER,
                vertexSource
            );

        const fragmentShader =
            compileShader(
                gl.FRAGMENT_SHADER,
                fragmentSource
            );

        const program =
            gl.createProgram();

        if (!program) {
            throw new Error(
                "Could not create landing program."
            );
        }

        gl.attachShader(program, vertexShader);
        gl.attachShader(program, fragmentShader);

        gl.linkProgram(program);

        gl.deleteShader(vertexShader);
        gl.deleteShader(fragmentShader);

        if (
            !gl.getProgramParameter(
                program,
                gl.LINK_STATUS
            )
        ) {
            const message =
                gl.getProgramInfoLog(program);

            gl.deleteProgram(program);

            throw new Error(message);
        }

        gl.useProgram(program);

        const buffer =
            gl.createBuffer();

        gl.bindBuffer(
            gl.ARRAY_BUFFER,
            buffer
        );

        gl.bufferData(
            gl.ARRAY_BUFFER,
            new Float32Array([
                -1, -1,
                 1, -1,
                -1,  1,

                -1,  1,
                 1, -1,
                 1,  1
            ]),
            gl.STATIC_DRAW
        );

        const position =
            gl.getAttribLocation(
                program,
                "a_position"
            );

        gl.enableVertexAttribArray(position);

        gl.vertexAttribPointer(
            position,
            2,
            gl.FLOAT,
            false,
            0,
            0
        );

        const resolutionUniform =
            gl.getUniformLocation(
                program,
                "u_resolution"
            );

        const phaseUniform =
            gl.getUniformLocation(
                program,
                "u_phase"
            );

        const paperUniform =
            gl.getUniformLocation(
                program,
                "u_paper"
            );

        return {
            draw(phase, whitePaper = false) {
                gl.viewport(
                    0,
                    0,
                    canvas.width,
                    canvas.height
                );

                gl.uniform2f(
                    resolutionUniform,
                    canvas.width,
                    canvas.height
                );

                gl.uniform1f(
                    phaseUniform,
                    phase
                );

                gl.uniform1f(
                    paperUniform,
                    whitePaper ? 1 : 0
                );

                gl.drawArrays(
                    gl.TRIANGLES,
                    0,
                    6
                );
            },

            destroy() {
                gl.deleteBuffer(buffer);
                gl.deleteProgram(program);
            }
        };
    }

    let renderer = null;

    try {
        renderer =
            createRenderer();
    } catch (error) {
        console.warn(
            "Using the landing background fallback:",
            error
        );
    }

    canvas.hidden =
        !renderer;


    /* =====================================
       BACKGROUND RESOLUTION
       AND STATIC WHITE TEXTURE
    ===================================== */

    function resizeBackground() {
        if (!renderer) {
            return;
        }

        const width =
            Math.max(1, intro.clientWidth);

        const height =
            Math.max(1, intro.clientHeight);

        /*
           A soft background does not need
           a full device-resolution canvas.
        */
        const resolutionScale = Math.min(
            1,
            900 / width,
            900 / height
        );

        const nextWidth = Math.max(
            1,
            Math.round(width * resolutionScale)
        );

        const nextHeight = Math.max(
            1,
            Math.round(height * resolutionScale)
        );

        if (
            canvas.width === nextWidth &&
            canvas.height === nextHeight &&
            intro.classList.contains("is-rendering")
        ) {
            return;
        }

        canvas.width =
            nextWidth;

        canvas.height =
            nextHeight;

        /*
           Capture the white version at a fixed phase.
           It does not update during normal scrolling.
        */
        renderer.draw(0, true);

        try {
            const texture =
                canvas.toDataURL("image/png");

            document.body.style.setProperty(
                "--page-texture",
                `url("${texture}")`
            );
        } catch {
            /*
               Keep the static white CSS fallback
               if texture capture is unavailable.
            */
        }

        /*
           Restore navy immediately,
           before the browser paints.
        */
        renderer.draw(
            getPhase(performance.now())
        );

        intro.classList.add("is-rendering");
    }


    /* =====================================
       WRIST-ONLY WAVE

       Fixed pivot:
       x = 775
       y = 710

       No avatar bobbing.
       No hand translation.
    ===================================== */

    const handPoses = [
         0,
         5,
        10,
         5,
         0,
        -5,
       -10,
        -5
    ];

    function animate(now) {
        animationFrame = null;

        if (
            destroyed ||
            !isVisible ||
            document.hidden
        ) {
            return;
        }

        const phase =
            getPhase(now);

        /*
           Ten waves per 12-second background cycle:
           one wave every 1.2 seconds.
        */
        const waveProgress =
            (
                phase / (Math.PI * 2) * 10
            ) % 1;

        const poseIndex = reducedMotion.matches
            ? 0
            : Math.floor(
                waveProgress * handPoses.length
            );

        const angle =
            handPoses[poseIndex];

        if (hand) {
            hand.setAttribute(
                "transform",
                `rotate(${angle} 775 710)`
            );
        }

        /*
           Only the scroll arrow gently drifts.
           The character's body remains stationary.
        */
        if (arrow) {
            const drift = reducedMotion.matches
                ? 0
                : Math.sin(phase) * 3;

            arrow.style.transform =
                `translate3d(
                    0,
                    ${drift.toFixed(2)}px,
                    0
                )`;
        }

        /*
           Draw the background less frequently
           while the user is actively scrolling.
        */
        const fps =
            now - lastScrollTime < 160
                ? 15
                : 24;

        if (
            renderer &&
            (
                reducedMotion.matches ||
                now - lastBackgroundDraw >= 1000 / fps
            )
        ) {
            renderer.draw(phase);

            lastBackgroundDraw = now;
        }

        if (!reducedMotion.matches) {
            animationFrame =
                requestAnimationFrame(animate);
        }
    }

    function startAnimation() {
        if (
            animationFrame !== null ||
            !isVisible ||
            document.hidden ||
            destroyed
        ) {
            return;
        }

        lastBackgroundDraw =
            -Infinity;

        animationFrame =
            requestAnimationFrame(animate);
    }

    function stopAnimation() {
        if (animationFrame !== null) {
            cancelAnimationFrame(animationFrame);
        }

        animationFrame = null;
    }


    /* =====================================
       PAUSE WHEN OFFSCREEN
    ===================================== */

    const visibilityObserver =
        new IntersectionObserver(([entry]) => {
            isVisible =
                entry.isIntersecting;

            intro.classList.toggle(
                "is-offscreen",
                !isVisible
            );

            if (isVisible) {
                startAnimation();
            } else {
                stopAnimation();
            }
        });

    visibilityObserver.observe(scene);


    /* =====================================
       VIEWPORT RESIZING
    ===================================== */

    function onResize() {
        clearTimeout(resizeTimer);

        resizeTimer = setTimeout(() => {
            const width =
                window.innerWidth;

            const height =
                window.innerHeight;

            /*
               Ignore mobile address-bar height changes.
               These frequently occur during scrolling.
            */
            if (
                width <= 760 &&
                width === previousWidth
            ) {
                return;
            }

            if (
                width === previousWidth &&
                height === previousHeight
            ) {
                return;
            }

            previousWidth =
                width;

            previousHeight =
                height;

            measureLayout();
            resizeBackground();

        }, 250);
    }


    /* =====================================
       EVENT LISTENERS
    ===================================== */

    window.addEventListener(
        "scroll",
        onScroll,
        {
            passive: true,
            signal
        }
    );

    window.addEventListener(
        "resize",
        onResize,
        { signal }
    );

    document.addEventListener(
        "visibilitychange",
        () => {
            if (document.hidden) {
                stopAnimation();
            } else {
                startAnimation();
            }
        },
        { signal }
    );

    reducedMotion.addEventListener(
        "change",
        () => {
            stopAnimation();
            updateScroll();
            startAnimation();
        },
        { signal }
    );

    canvas.addEventListener(
        "webglcontextlost",
        (event) => {
            event.preventDefault();

            renderer = null;

            canvas.hidden = true;

            intro.classList.remove("is-rendering");
        },
        { signal }
    );


    /* =====================================
       CLEANUP
    ===================================== */

    window.albertLandingMotion = {
        getPhase,

        destroy() {
            destroyed = true;

            stopAnimation();

            if (scrollFrame !== null) {
                cancelAnimationFrame(scrollFrame);
            }

            clearTimeout(resizeTimer);

            visibilityObserver.disconnect();
            events.abort();

            renderer?.destroy();
        }
    };


    /* =====================================
       INITIALIZE
    ===================================== */

    previousWidth =
        window.innerWidth;

    previousHeight =
        window.innerHeight;

    measureLayout();
    resizeBackground();
    startAnimation();

})();

/* =========================================
   ROUNDED LANDING + ANIMATED MENU TEXTURE
========================================= */

(() => {
    const scene =
        document.getElementById("landing-scene");

    const intro =
        document.getElementById("intro");

    const header =
        document.querySelector(".site-header");

    if (!scene || !intro || !header) {
        return;
    }

    window.albertNavbarTexture?.destroy();

    const canvas =
        document.createElement("canvas");

    canvas.className = "nav-texture";
    canvas.setAttribute("aria-hidden", "true");

    header.prepend(canvas);

    const reducedMotion =
        matchMedia("(prefers-reduced-motion: reduce)");

    const events =
        new AbortController();

    const signal =
        events.signal;

    let animationFrame = null;
    let cornerFrame = null;
    let measureFrame = null;

    let sceneTop = 0;
    let sceneHeight = 1;

    let surfaceAspect = 1;
    let stripHeight = 0.07;

    let lastDraw = -Infinity;
    let lastScroll = -Infinity;
    let lastCorner = "";

    let destroyed = false;

    const fallbackStart =
        performance.now();


    /* =====================================
       ROUNDED LANDING CORNERS
    ===================================== */

    function updateCorners() {
        cornerFrame = null;

        const progress = Math.max(
            0,
            Math.min(
                1,
                (window.scrollY - sceneTop) / sceneHeight
            )
        );

        /*
           Reach a 32px radius halfway through
           scrolling past the landing.
        */
        const radius = reducedMotion.matches
            ? 0
            : Math.min(32, progress * 64);

        const value =
            `${radius.toFixed(2)}px`;

        if (value !== lastCorner) {
            intro.style.setProperty(
                "--scroll-rounding",
                value
            );

            lastCorner = value;
        }
    }

    function onScroll() {
        lastScroll =
            performance.now();

        if (cornerFrame === null) {
            cornerFrame =
                requestAnimationFrame(updateCorners);
        }
    }


    /* =====================================
       MENU TEXTURE RENDERER

       Samples a thin central strip of the same
       folded surface used by the landing.
    ===================================== */

    function createRenderer() {
        const gl = canvas.getContext("webgl", {
            alpha: false,
            antialias: false,
            depth: false,
            stencil: false,
            powerPreference: "low-power"
        });

        if (!gl) {
            return null;
        }

        const vertexSource = `
            attribute vec2 a_position;

            void main() {
                gl_Position = vec4(
                    a_position,
                    0.0,
                    1.0
                );
            }
        `;

        const fragmentSource = `
            precision mediump float;

            uniform vec2 u_resolution;
            uniform vec2 u_surface;
            uniform float u_phase;

            float folds(vec2 p, float phase) {
                float breath = sin(phase);
                float drift = cos(phase);

                float bend =
                    0.58 * sin(
                        p.y * 0.85
                        + breath * 0.65
                    )
                    + 0.24 * sin(
                        p.y * 1.65
                        - drift * 0.45
                    );

                return
                    sin(
                        p.x * 1.45
                        + p.y * 0.45
                        + bend
                        + breath * 0.5
                    )
                    + 0.32 * sin(
                        p.x * 2.65
                        - p.y * 0.55
                        - drift * 0.4
                    )
                    + 0.12 * sin(
                        p.x * 0.7
                        + p.y * 1.9
                        + breath * 0.3
                    );
            }

            void main() {
                vec2 screen =
                    gl_FragCoord.xy / u_resolution;

                /*
                   A horizontal strip through the
                   centre of the landing's surface.
                */
                vec2 uv = vec2(
                    screen.x,
                    0.5 + (screen.y - 0.5) * u_surface.y
                );

                vec2 p =
                    (uv - 0.5)
                    * vec2(u_surface.x, 1.0)
                    * 2.5;

                float height =
                    folds(p, u_phase);

                float epsilon = 0.025;

                float dx = (
                    folds(
                        p + vec2(epsilon, 0.0),
                        u_phase
                    ) - height
                ) / epsilon;

                float dy = (
                    folds(
                        p + vec2(0.0, epsilon),
                        u_phase
                    ) - height
                ) / epsilon;

                vec3 normal = normalize(
                    vec3(
                        -dx * 1.15,
                        -dy * 1.15,
                        1.0
                    )
                );

                vec3 light = normalize(
                    vec3(-0.45, 0.6, 1.0)
                );

                vec3 halfLight = normalize(
                    light + vec3(0.0, 0.0, 1.0)
                );

                float diffuse = max(
                    dot(normal, light),
                    0.0
                );

                float sheen = pow(
                    max(
                        dot(normal, halfLight),
                        0.0
                    ),
                    8.0
                );

                float illumination =
                    diffuse * 0.68
                    + (height * 0.35 + 0.5) * 0.32;

                vec3 color = mix(
                    vec3(0.009, 0.018, 0.032),
                    vec3(0.06, 0.18, 0.28),
                    smoothstep(
                        0.12,
                        0.92,
                        illumination
                    )
                );

                color +=
                    vec3(0.035, 0.065, 0.075)
                    * sheen
                    * 0.65;

                float vignette =
                    1.0 - smoothstep(
                        0.22,
                        0.8,
                        length(
                            (uv - 0.5)
                            * vec2(1.1, 0.95)
                        )
                    );

                gl_FragColor = vec4(
                    color * (0.4 + vignette * 0.6),
                    1.0
                );
            }
        `;

        function compile(type, source) {
            const shader =
                gl.createShader(type);

            if (!shader) {
                throw new Error(
                    "Could not create menu shader."
                );
            }

            gl.shaderSource(shader, source);
            gl.compileShader(shader);

            if (
                !gl.getShaderParameter(
                    shader,
                    gl.COMPILE_STATUS
                )
            ) {
                const message =
                    gl.getShaderInfoLog(shader);

                gl.deleteShader(shader);

                throw new Error(message);
            }

            return shader;
        }

        const vertex =
            compile(gl.VERTEX_SHADER, vertexSource);

        const fragment =
            compile(gl.FRAGMENT_SHADER, fragmentSource);

        const program =
            gl.createProgram();

        if (!program) {
            throw new Error(
                "Could not create menu program."
            );
        }

        gl.attachShader(program, vertex);
        gl.attachShader(program, fragment);

        gl.linkProgram(program);

        gl.deleteShader(vertex);
        gl.deleteShader(fragment);

        if (
            !gl.getProgramParameter(
                program,
                gl.LINK_STATUS
            )
        ) {
            const message =
                gl.getProgramInfoLog(program);

            gl.deleteProgram(program);

            throw new Error(message);
        }

        gl.useProgram(program);

        const buffer =
            gl.createBuffer();

        gl.bindBuffer(
            gl.ARRAY_BUFFER,
            buffer
        );

        gl.bufferData(
            gl.ARRAY_BUFFER,
            new Float32Array([
                -1, -1,
                 1, -1,
                -1,  1,

                -1,  1,
                 1, -1,
                 1,  1
            ]),
            gl.STATIC_DRAW
        );

        const position =
            gl.getAttribLocation(
                program,
                "a_position"
            );

        gl.enableVertexAttribArray(position);

        gl.vertexAttribPointer(
            position,
            2,
            gl.FLOAT,
            false,
            0,
            0
        );

        const resolution =
            gl.getUniformLocation(
                program,
                "u_resolution"
            );

        const surface =
            gl.getUniformLocation(
                program,
                "u_surface"
            );

        const phase =
            gl.getUniformLocation(
                program,
                "u_phase"
            );

        return {
            draw(time) {
                gl.viewport(
                    0,
                    0,
                    canvas.width,
                    canvas.height
                );

                gl.uniform2f(
                    resolution,
                    canvas.width,
                    canvas.height
                );

                gl.uniform2f(
                    surface,
                    surfaceAspect,
                    stripHeight
                );

                gl.uniform1f(
                    phase,
                    time
                );

                gl.drawArrays(
                    gl.TRIANGLES,
                    0,
                    6
                );

                canvas.classList.add("is-ready");
            },

            destroy() {
                gl.deleteBuffer(buffer);
                gl.deleteProgram(program);
            }
        };
    }

    let renderer = null;

    try {
        renderer =
            createRenderer();
    } catch (error) {
        console.warn(
            "Using the solid navy menu background:",
            error
        );
    }


    /* =====================================
       MEASURE ONLY WHEN SIZES CHANGE
    ===================================== */

    function measure() {
        measureFrame = null;

        sceneTop =
            scene.getBoundingClientRect().top
            + window.scrollY;

        sceneHeight =
            Math.max(1, scene.offsetHeight);

        const width =
            Math.max(1, header.clientWidth);

        const height =
            Math.max(1, header.clientHeight);

        surfaceAspect =
            Math.max(1, intro.clientWidth)
            / sceneHeight;

        stripHeight =
            height / sceneHeight;

        const scale =
            Math.min(1, 900 / width);

        const nextWidth =
            Math.max(1, Math.round(width * scale));

        const nextHeight =
            Math.max(1, Math.round(height * scale));

        if (
            canvas.width !== nextWidth ||
            canvas.height !== nextHeight
        ) {
            canvas.width = nextWidth;
            canvas.height = nextHeight;

            lastDraw = -Infinity;
        }

        updateCorners();
        syncAnimation();
    }

    function requestMeasure() {
        if (measureFrame === null) {
            measureFrame =
                requestAnimationFrame(measure);
        }
    }


    /* =====================================
       SHARED CLOCK AND VISIBILITY
    ===================================== */

    function getSharedPhase(now) {
        const sharedClock =
            window.albertLandingMotion?.getPhase;

        if (sharedClock) {
            return sharedClock(now);
        }

        if (reducedMotion.matches) {
            return 0;
        }

        return (
            ((now - fallbackStart) % 12000) / 12000
        ) * Math.PI * 2;
    }

    function menuIsVisible() {
        return header.classList.contains(
            "is-past-intro"
        );
    }

    function animate(now) {
        animationFrame = null;

        if (
            destroyed ||
            !renderer ||
            document.hidden ||
            !menuIsVisible()
        ) {
            return;
        }

        const fps =
            now - lastScroll < 160 ? 15 : 24;

        if (
            reducedMotion.matches ||
            now - lastDraw >= 1000 / fps
        ) {
            renderer.draw(
                getSharedPhase(now)
            );

            lastDraw = now;
        }

        if (!reducedMotion.matches) {
            animationFrame =
                requestAnimationFrame(animate);
        }
    }

    function stopAnimation() {
        if (animationFrame !== null) {
            cancelAnimationFrame(animationFrame);
        }

        animationFrame = null;
    }

    function syncAnimation() {
        if (
            destroyed ||
            !renderer ||
            document.hidden ||
            !menuIsVisible()
        ) {
            stopAnimation();
            return;
        }

        if (animationFrame === null) {
            lastDraw = -Infinity;

            animationFrame =
                requestAnimationFrame(animate);
        }
    }


    /* =====================================
       LISTENERS
    ===================================== */

    const sizeObserver =
        new ResizeObserver(requestMeasure);

    sizeObserver.observe(scene);
    sizeObserver.observe(header);

    const classObserver =
        new MutationObserver(syncAnimation);

    classObserver.observe(header, {
        attributes: true,
        attributeFilter: ["class"]
    });

    window.addEventListener(
        "scroll",
        onScroll,
        {
            passive: true,
            signal
        }
    );

    window.addEventListener(
        "resize",
        requestMeasure,
        { signal }
    );

    document.addEventListener(
        "visibilitychange",
        syncAnimation,
        { signal }
    );

    reducedMotion.addEventListener(
        "change",
        () => {
            stopAnimation();
            updateCorners();
            syncAnimation();
        },
        { signal }
    );

    canvas.addEventListener(
        "webglcontextlost",
        (event) => {
            event.preventDefault();

            stopAnimation();

            renderer = null;

            canvas.classList.remove("is-ready");
        },
        { signal }
    );


    /* =====================================
       CLEANUP
    ===================================== */

    window.albertNavbarTexture = {
        destroy() {
            destroyed = true;

            stopAnimation();

            if (cornerFrame !== null) {
                cancelAnimationFrame(cornerFrame);
            }

            if (measureFrame !== null) {
                cancelAnimationFrame(measureFrame);
            }

            sizeObserver.disconnect();
            classObserver.disconnect();

            events.abort();

            renderer?.destroy();

            canvas.remove();

            intro.style.removeProperty(
                "--scroll-rounding"
            );
        }
    };

    measure();

})();