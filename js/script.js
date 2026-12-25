
// ANIMATED NETWORK BACKGROUND
// ---------------------------

// Retrieve the canvas element from the HTML.
const canvas = document.getElementById("network-background");

// Check the visitor's reduced-motion preference.
const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);


// NETWORK ANIMATION SETTINGS
// --------------------------

// Number of network nodes.
const nodeCount = 65;

// Maximum distance between connected nodes.
const connectionDistance = 150;

// Maximum movement speed of each node.
const nodeSpeed = 0.5;

// Node and connection colors.
const nodeColor = "#65c6ff";
const connectionColor = "73, 191, 255";

// Store all network nodes.
let nodes = [];

// Store the dimensions of the canvas.
let canvasWidth = 0;
let canvasHeight = 0;

// Store the animation frame ID.
let animationFrame = null;


// INITIALIZE THE CANVAS
// ---------------------

if (canvas) {

    // Retrieve the 2D drawing context.
    const ctx = canvas.getContext("2d");

    if (ctx) {

        // RESIZE THE CANVAS
        // -----------------

        function resizeCanvas() {

            // Retrieve the current canvas dimensions.
            canvasWidth = canvas.clientWidth;
            canvasHeight = canvas.clientHeight;

            // Account for high-resolution displays.
            const pixelRatio = Math.min(
                window.devicePixelRatio || 1, 2
            );

            // Set the internal canvas resolution.
            canvas.width = canvasWidth * pixelRatio;
            canvas.height = canvasHeight * pixelRatio;

            // Keep drawing coordinates in CSS pixels.
            ctx.setTransform(
                pixelRatio, 0, 0, pixelRatio, 0, 0
            );

            // Recreate the nodes for the new dimensions.
            createNodes();

            // Render the updated network.
            renderNetwork();

        }


        // CREATE NETWORK NODES
        // --------------------

        function createNodes() {

            // Clear any existing nodes.
            nodes = [];

            // Create the specified number of nodes.
            for (let i = 0; i < nodeCount; i++) {

                nodes.push({

                    // Random starting position.
                    x: Math.random() * canvasWidth,
                    y: Math.random() * canvasHeight,

                    // Random horizontal and vertical movement.
                    vx: (Math.random() * 2 - 1) * nodeSpeed,
                    vy: (Math.random() * 2 - 1) * nodeSpeed,

                    // Random node size.
                    radius: Math.random() * 1.5 + 1

                });

            }

        }


        // UPDATE NODE POSITIONS
        // ---------------------

        function updateNodes() {

            for (const node of nodes) {

                // Update horizontal and vertical positions.
                node.x += node.vx;
                node.y += node.vy;


                // Reverse horizontal movement at the canvas edges.
                if (node.x < 0 || node.x > canvasWidth) {

                    node.vx *= -1;

                    node.x = Math.max(
                        0, Math.min(node.x, canvasWidth)
                    );

                }


                // Reverse vertical movement at the canvas edges.
                if (node.y < 0 || node.y > canvasHeight) {

                    node.vy *= -1;

                    node.y = Math.max(
                        0, Math.min(node.y, canvasHeight)
                    );

                }

            }

        }


        // DRAW NETWORK CONNECTIONS
        // ------------------------

        function drawConnections() {

            // Compare each node with the remaining nodes.
            for (let i = 0; i < nodes.length; i++) {

                for (let j = i + 1; j < nodes.length; j++) {

                    // Calculate the distance between two nodes.
                    const dx = nodes[i].x - nodes[j].x;
                    const dy = nodes[i].y - nodes[j].y;

                    const distance = Math.sqrt(
                        dx * dx + dy * dy
                    );


                    // Connect nodes within the maximum distance.
                    if (distance < connectionDistance) {

                        // Fade connections as nodes move apart.
                        const opacity =
                            (1 - distance / connectionDistance) * 0.35;

                        // Begin drawing the connection.
                        ctx.beginPath();

                        ctx.moveTo(
                            nodes[i].x,
                            nodes[i].y
                        );

                        ctx.lineTo(
                            nodes[j].x,
                            nodes[j].y
                        );

                        // Apply the connection color and opacity.
                        ctx.strokeStyle =
                            `rgba(${connectionColor}, ${opacity})`;

                        ctx.lineWidth = 0.7;

                        ctx.stroke();

                    }

                }

            }

        }


        // DRAW NETWORK NODES
        // ------------------

        function drawNodes() {

            for (const node of nodes) {

                // Begin drawing the node.
                ctx.beginPath();

                // Draw a circular node.
                ctx.arc(
                    node.x,
                    node.y,
                    node.radius,
                    0,
                    Math.PI * 2
                );

                // Apply the node color.
                ctx.fillStyle = nodeColor;

                // Add a subtle glow.
                ctx.shadowBlur = 8;
                ctx.shadowColor = nodeColor;

                ctx.fill();

                // Reset the shadow for subsequent drawing.
                ctx.shadowBlur = 0;

            }

        }


        // RENDER THE NETWORK
        // ------------------

        function renderNetwork() {

            // Clear the previous animation frame.
            ctx.clearRect(
                0,
                0,
                canvasWidth,
                canvasHeight
            );

            // Draw connections before drawing the nodes.
            drawConnections();

            drawNodes();

        }


        // ANIMATION LOOP
        // --------------

        function animate() {

            // Update the position of each node.
            updateNodes();

            // Render the updated network.
            renderNetwork();

            // Request the next animation frame.
            animationFrame = requestAnimationFrame(animate);

        }


        // START OR STOP THE ANIMATION
        // ---------------------------

        function updateAnimation() {

            // Stop any existing animation loop.
            if (animationFrame !== null) {

                cancelAnimationFrame(animationFrame);

                animationFrame = null;

            }


            // Respect reduced-motion preferences.
            if (reducedMotion.matches) {

                // Display a static network instead.
                renderNetwork();

            } else {

                // Start the animated network.
                animate();

            }

        }


        // INITIALIZE THE NETWORK
        // ----------------------

        resizeCanvas();

        updateAnimation();


        // HANDLE WINDOW RESIZING
        // ----------------------

        window.addEventListener(
            "resize",
            resizeCanvas
        );


        // HANDLE ACCESSIBILITY PREFERENCE CHANGES
        // ---------------------------------------

        reducedMotion.addEventListener(
            "change",
            updateAnimation
        );

    }

}
