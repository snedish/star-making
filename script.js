const sky = document.getElementById('sky');
const modal = document.getElementById('event-modal');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-description');
const closeBtn = document.getElementById('close-btn');

const christmasEvents = [
    {
        title: "St. Nicholas Day",
        description: "Observed on December 6th in many European countries, this day honors St. Nicholas, the inspiration for Santa Claus. Children often leave shoes out to be filled with treats."
    },
    {
        title: "The Christmas Tree",
        description: "The tradition of decorating trees dates back to Germany in the 16th century. It became popular in England after Queen Victoria and Prince Albert were pictured with one in 1848."
    },
    {
        title: "Mistletoe",
        description: "Mistletoe was held sacred by the Druids. The custom of kissing under it is thought to come from English servants in the 18th century."
    },
    {
        title: "Christmas Carols",
        description: "Carols were originally pagan songs sung at the Winter Solstice celebrations. Early Christians took over the pagan solstice celebrations for Christmas and gave people Christian songs to sing instead."
    },
    {
        title: "The Yule Log",
        description: "Originally a Nordic tradition, the Yule log was an entire tree burned to celebrate the solstice. Today, it's often represented by a delicious chocolate sponge cake."
    },
    {
        title: "Advent",
        description: "Advent creates anticipation for Christmas, starting four Sundays before. Advent calendars, wreaths, and candles are common ways to mark the passing days."
    },
    {
        title: "Candy Canes",
        description: "Legend has it that a choirmaster in Cologne, Germany, bent sugar sticks into shepherds' crooks in 1670 to keep children quiet during services."
    },
    {
        title: "Stockings",
        description: "The tradition of hanging stockings comes from a legend of St. Nicholas throwing bags of gold down a chimney, which landed in stockings drying by the fire."
    },
    {
        title: "Christmas Cards",
        description: "The first Christmas card was sent in 1843 by Sir Henry Cole in England. He wanted a way to encourage common people to use the new Public Record Office (now the Post Office)."
    },
    {
        title: "Boxing Day",
        description: "Celebrated on December 26th in the UK and Commonwealth countries. Historically, it was when tradespeople received 'Christmas boxes' with money or gifts."
    },
    {
        title: "Epiphany",
        description: "Celebrated on January 6th, marking the visit of the Magi (Three Wise Men) to the Christ Child. In some cultures, this is the main day for gift-giving."
    },
    {
        title: "Rudolph",
        description: "Rudolph the Red-Nosed Reindeer was created in 1939 by Robert L. May as a marketing gimmick for the Montgomery Ward department store."
    }
];

const starColors = ['#fbbf24', '#4ade80', '#f87171', '#60a5fa', '#ffffff']; // Yellow, Green, Red, Blue, White

/**
 * Generates a CSS polygon clip-path for a star.
 * @param {number} points Number of points on the star.
 * @param {number} innerRadiusRatio Ratio of inner radius to outer radius (0 to 1).
 * @returns {string} CSS polygon string.
 */
function getStarClipPath(points, innerRadiusRatio = 0.4) {
    const path = [];
    const angleStep = (Math.PI * 2) / (points * 2);

    for (let i = 0; i < points * 2; i++) {
        const radius = i % 2 === 0 ? 50 : 50 * innerRadiusRatio; // Output is percentage (0-100 based on 50% center)
        const angle = i * angleStep - Math.PI / 2; // Start at top (-90deg)

        const x = 50 + radius * Math.cos(angle);
        const y = 50 + radius * Math.sin(angle);

        path.push(`${x}% ${y}%`);
    }

    return `polygon(${path.join(', ')})`;
}

function createStars(count) {
    for (let i = 0; i < count; i++) {
        const star = document.createElement('div');
        star.classList.add('star');

        // Random position
        const x = Math.random() * 100;
        const y = Math.random() * 100;

        // Random size (Bigger for shapes: 10px to 25px)
        const size = Math.random() * 15 + 10;

        // Random Color
        const color = starColors[Math.floor(Math.random() * starColors.length)];
        star.style.setProperty('--star-color', color);

        // Random Shape (5 to 8 points)
        const points = Math.floor(Math.random() * 4) + 5; // 5, 6, 7, 8
        const clipPath = getStarClipPath(points, 0.4);
        star.style.clipPath = clipPath;

        // Random animation delay
        const duration = Math.random() * 3 + 2;
        const delay = Math.random() * 5;

        star.style.left = `${x}%`;
        star.style.top = `${y}%`;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.animation = `twinkle ${duration}s infinite alternate ${delay}s`;

        // Add click event
        star.addEventListener('click', () => {
            const randomEvent = christmasEvents[Math.floor(Math.random() * christmasEvents.length)];
            showModal(randomEvent);
        });

        sky.appendChild(star);
    }
}

function showModal(eventData) {
    modalTitle.textContent = eventData.title;
    modalDesc.textContent = eventData.description;
    modal.classList.remove('hidden');
    sky.classList.add('star-flow'); // Start moving stars
}

function closeModal() {
    modal.classList.add('hidden');
    sky.classList.remove('star-flow'); // Return stars
}

closeBtn.addEventListener('click', closeModal);

// Close on outside click
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

// Create 100 random stars
createStars(100);

// Initialize North Star
// Initialize Moon
const moon = document.getElementById('moon');
if (moon) {
    // No clip-path needed for moon, it's CSS border-radius

    moon.addEventListener('click', () => {
        const specialEvent = {
            title: "The North Star",
            description: "Also known as the Star of Bethlehem, this bright star revealed the birth of Jesus and led the Magi to him."
        };
        showModal(specialEvent);
    });
}

/**
 * Creates a specific star at x,y with color and optional click event.
 */
function createStaticStar(x, y, color, size, duration, delay) {
    const star = document.createElement('div');
    star.classList.add('star');

    star.style.setProperty('--star-color', color);

    // Give them a shape too
    const points = Math.floor(Math.random() * 2) + 5; // 5 or 6 points usually
    const clipPath = getStarClipPath(points, 0.4);
    star.style.clipPath = clipPath;

    star.style.left = `${x}%`;
    star.style.top = `${y}%`;
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.animation = `twinkle ${duration}s infinite alternate ${delay}s`; // Slower twinkle for constellation

    // Click event for Santa stars
    star.addEventListener('click', () => {
        showModal({
            title: "Santa Constellation",
            description: "Ho Ho Ho! It's Santa Claus formed by the stars watching over the night."
        });
    });

    sky.appendChild(star);
}

function createSantaConstellation() {
    // Offset to put Santa roughly in the top right quadrant
    const offsetX = 70;
    const offsetY = 20;

    const santaPoints = [
        // Hat (Red)
        { x: 5, y: -5, color: '#f87171' }, // Tip
        { x: 3, y: 0, color: '#f87171' },
        { x: 4, y: 0, color: '#f87171' },
        { x: 5, y: 0, color: '#f87171' },

        // Hat Trim (White)
        { x: 6, y: -2, color: '#ffffff' }, // Ball
        { x: 1, y: 1, color: '#ffffff' },
        { x: 2, y: 1, color: '#ffffff' },
        { x: 3, y: 1, color: '#ffffff' },
        { x: 4, y: 1, color: '#ffffff' },
        { x: 5, y: 1, color: '#ffffff' },

        // Face (White/Peach - using Light Yellow for difference)
        { x: 2, y: 3, color: '#fde68a' }, // Eye
        { x: 4, y: 3, color: '#fde68a' }, // Eye

        // Beard (White)
        { x: 0, y: 4, color: '#ffffff' },
        { x: 6, y: 4, color: '#ffffff' },
        { x: 0.5, y: 6, color: '#ffffff' },
        { x: 5.5, y: 6, color: '#ffffff' },
        { x: 1.5, y: 7.5, color: '#ffffff' },
        { x: 4.5, y: 7.5, color: '#ffffff' },
        { x: 3, y: 8, color: '#ffffff' }, // Tip of beard

        // Body (Red)
        { x: 3, y: 10, color: '#f87171' },
        { x: 3, y: 12, color: '#f87171' },
        { x: 3, y: 14, color: '#f87171' }, // Buttons
        { x: 1, y: 10, color: '#f87171' }, // Shoulder
        { x: 5, y: 10, color: '#f87171' }, // Shoulder
        { x: 0, y: 12, color: '#f87171' }, // Arm
        { x: 6, y: 12, color: '#f87171' }, // Arm
    ];

    santaPoints.forEach(p => {
        // Randomize slight wiggle for natural look
        const wiggleX = (Math.random() - 0.5) * 0.5;
        const wiggleY = (Math.random() - 0.5) * 0.5;

        createStaticStar(
            offsetX + p.x * 1.5 + wiggleX, // Scale spacing by 1.5
            offsetY + p.y * 1.2 + wiggleY, // Scale spacing
            p.color,
            Math.random() * 5 + 8, // Size
            Math.random() * 2 + 3, // Duration
            Math.random() * 5 // Delay
        );
    });
}

createSantaConstellation();
