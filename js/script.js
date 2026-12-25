
// ANIMATED NETWORK BACKGROUND
// ---------------------------

// Retrieve the canvas element from index.html.
const canvas = document.getElementById("network-background");

// Retrieve the 2D drawing context.
const ctx = canvas.getContext("2d");


// ANIMATION SETTINGS
// ------------------

const nodeCount = 65;
const connectionDistance = 150;
const nodeSpeed = 0.5;
const nodeColor = "#65c6ff";
const connectionColor = "73, 191, 255";

// Store the network nodes.
let nodes = [];

// Store the canvas dimensions.
let canvasWidth;
let canvasHeight;

// Check the user's accessibility preferences.
const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);


// RESIZE THE CANVAS
// -----------------

function resizeCanvas() {

    // Retrieve the displayed canvas dimensions.
    canvasWidth = canvas.clientWidth;
    canvasHeight = canvas.clientHeight;

    // Improve rendering on high-resolution displays.
    const pixelRatio = Math.min(
        window.devicePixelRatio || 1, 2
    );

    canvas.width = canvasWidth * pixelRatio;
    canvas.height = canvasHeight * pixelRatio;

    ctx.setTransform(
        pixelRatio, 0, 0, pixelRatio, 0, 0
    );

}


// CREATE NETWORK NODES
// --------------------

function createNodes() {

    // Clear existing nodes.
    nodes = [];

    // Reduce the number of nodes on smaller screens.
    const totalNodes = canvasWidth < 768
        ? Math.floor(nodeCount / 2)
        : nodeCount;

    for (let i = 0; i < totalNodes; i++) {

        nodes.push({

            // Random starting position.
            x: Math.random() * canvasWidth,
            y: Math.random() * canvasHeight,

            // Random horizontal and vertical movement.
            vx: (Math.random() - 0.5) * nodeSpeed,
            vy: (Math.random() - 0.5) * nodeSpeed,

            // Random node radius.
            radius: Math.random() * 2 + 1

        });

    }

}


// UPDATE NODE POSITIONS
// ---------------------

function updateNodes() {

    for (const node of nodes) {

        // Move the node.
        node.x += node.vx;
        node.y += node.vy;

        // Reverse direction at horizontal boundaries.
        if (node.x <= 0 || node.x >= canvasWidth) {

            node.vx *= -1;

            node.x = Math.max(
                0, Math.min(canvasWidth, node.x)
            );

        }

        // Reverse direction at vertical boundaries.
        if (node.y <= 0 || node.y >= canvasHeight) {

            node.vy *= -1;

            node.y = Math.max(
                0, Math.min(canvasHeight, node.y)
            );

        }

    }

}


// DRAW NETWORK CONNECTIONS
// ------------------------

function drawConnections() {

    for (let i = 0; i < nodes.length; i++) {

        for (let j = i + 1; j < nodes.length; j++) {

            const nodeA = nodes[i];
            const nodeB = nodes[j];

            // Calculate the distance between two nodes.
            const dx = nodeA.x - nodeB.x;
            const dy = nodeA.y - nodeB.y;

            const distance = Math.hypot(dx, dy);

            // Connect nearby nodes.
            if (distance < connectionDistance) {

                // Fade connections as distance increases.
                const opacity =
                    (1 - distance / connectionDistance) * 0.45;

                ctx.beginPath();

                ctx.strokeStyle =
                    `rgba(${connectionColor}, ${opacity})`;

                ctx.lineWidth = 1;

                ctx.moveTo(nodeA.x, nodeA.y);
                ctx.lineTo(nodeB.x, nodeB.y);

                ctx.stroke();

            }

        }

    }

}


// DRAW NETWORK NODES
// ------------------

function drawNodes() {

    for (const node of nodes) {

        ctx.beginPath();

        // Draw the circular node.
        ctx.arc(
            node.x,
            node.y,
            node.radius,
            0,
            Math.PI * 2
        );

        // Apply the node color and glow.
        ctx.fillStyle = nodeColor;
        ctx.shadowColor = nodeColor;
        ctx.shadowBlur = 8;

        ctx.fill();

        // Reset the glow effect.
        ctx.shadowBlur = 0;

    }

}


// RENDER THE NETWORK
// ------------------

function renderNetwork() {

    // Clear the previous frame.
    ctx.clearRect(0, 0, canvasWidth, canvasHeight);

    // Disable movement when reduced motion is requested.
    if (!reducedMotion.matches) {

        updateNodes();

    }

    // Draw the network.
    drawConnections();
    drawNodes();

}


// ANIMATION LOOP
// --------------

function animate() {

    renderNetwork();

    // Request the next animation frame.
    requestAnimationFrame(animate);

}


// HANDLE WINDOW RESIZING
// ----------------------

window.addEventListener("resize", () => {

    resizeCanvas();
    createNodes();
    renderNetwork();

});


// INITIALIZE THE NETWORK
// ----------------------

resizeCanvas();
createNodes();
animate();
