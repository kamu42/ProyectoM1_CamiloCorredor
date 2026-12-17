/* ==============================
   DOM ELEMENTS
   ============================== */

const grid = document.getElementById("grid");
const gridSize = document.getElementById("gridSize");
const colorFormat = document.getElementById("colorFormat");
const generateBtn = document.getElementById("generateBtn");

/* ==============================
   APPLICATION STATE
   ============================== */

let paletteColors = [];

/* ==============================
   COLOR GENERATORS
   ============================== */

function generateRGBA() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);

    return `rgba(${r}, ${g}, ${b}, 1)`;
}

/* ==============================
   PALETTE MANAGEMENT
   ============================== */

function createNewPalette(totalColors) {

    paletteColors = [];

    for (let i = 0; i < totalColors; i++) {
        paletteColors.push(generateRGBA());
    }
}

function updatePaletteSize(newSize) {

    while (paletteColors.length < newSize) {
        paletteColors.push(generateRGBA());
    }
}

/* ==============================
   COLOR CONVERSIONS
   ============================== */

function rgbaToRgbValues(rgba) {

    const values = rgba.match(/\d+/g);

    return {
        r: Number(values[0]),
        g: Number(values[1]),
        b: Number(values[2])
    };
}

function rgbaToHex(rgba) {

    const { r, g, b } = rgbaToRgbValues(rgba);

    return (
        "#" +
        [r, g, b]
            .map(value => value.toString(16).padStart(2, "0"))
            .join("")
            .toUpperCase()
    );
}

function rgbaToHSL(rgba) {

    let { r, g, b } = rgbaToRgbValues(rgba);

    r /= 255;
    g /= 255;
    b /= 255;

    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);

    let h;
    let s;
    const l = (max + min) / 2;

    if (max === min) {

        h = 0;
        s = 0;

    } else {

        const d = max - min;

        s = l > 0.5
            ? d / (2 - max - min)
            : d / (max + min);

        switch (max) {

            case r:
                h = (g - b) / d + (g < b ? 6 : 0);
                break;

            case g:
                h = (b - r) / d + 2;
                break;

            default:
                h = (r - g) / d + 4;
        }

        h /= 6;
    }

    return `hsl(${Math.round(h * 360)}, ${Math.round(
        s * 100
    )}%, ${Math.round(l * 100)}%)`;
}

function formatColor(rgbaColor) {

    switch (colorFormat.value) {

        case "hex":
            return rgbaToHex(rgbaColor);

        case "hsl":
            return rgbaToHSL(rgbaColor);

        default:
            return rgbaColor;
    }
}

/* ==============================
   TEXT CONTRAST
   ============================== */

function getContrastColor(backgroundColor) {

    const { r, g, b } = rgbaToRgbValues(backgroundColor);

    const brightness =
        (r * 299 + g * 587 + b * 114) / 1000;

    return brightness > 128
        ? "#000000"
        : "#FFFFFF";
}

/* ==============================
   RENDER PALETTE
   ============================== */

function renderPalette() {

    const totalColors = Number(gridSize.value);

    updatePaletteSize(totalColors);

    grid.innerHTML = "";

    paletteColors
        .slice(0, totalColors)
        .forEach((color) => {

            const card = document.createElement("div");

            card.classList.add("item");

            card.style.backgroundColor = color;

            // Create lock icon
            const lock = document.createElement("img");

            lock.src = "../Html/Assets/Icons/unlock.png";
            lock.classList.add("unlock-icon");
            lock.alt = "Unlock color";

            card.appendChild(lock);

            const label = document.createElement("span");

            label.textContent = formatColor(color);

            label.style.color =
                getContrastColor(color);

            card.appendChild(label);

            card.addEventListener("click", async () => {

                const valueToCopy =
                    formatColor(color);

                try {

                    await navigator.clipboard.writeText(
                        valueToCopy
                    );

                    label.textContent = "Copied!";

                    setTimeout(() => {

                        label.textContent =
                            formatColor(color);

                    }, 1000);

                } catch (error) {

                    console.error(
                        "Copy failed:",
                        error
                    );
                }
            });

            grid.appendChild(card);
        });
}

/* ==============================
   EVENTS
   ============================== */

generateBtn.addEventListener("click", () => {

    createNewPalette(
        Number(gridSize.value)
    );

    renderPalette();
});

gridSize.addEventListener("change", () => {

    renderPalette();
});

colorFormat.addEventListener("change", () => {

    renderPalette();
});

/* ==============================
   INITIAL LOAD
   ============================== */

createNewPalette(
    Number(gridSize.value)
);

renderPalette();