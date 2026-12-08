/* ==========================================================================
   AANGAN & OVEN — Interactive Script (script.js)
   Uses Module 6 & 7 concepts: const/let, arrays, objects, functions,
   DOM selection, createElement/appendChild, textContent, and addEventListener.
   ========================================================================== */

const SIGNATURE_PRODUCTS = [
    {
        id: "gulabi-garden",
        name: "GULABI GARDEN",
        shortType: "Rose and pistachio mini cake",
        price: 480,
        image: "images/product-gulabi-garden.jpg",
        alt: "Gulabi Garden rose and pistachio mini cake decorated with pink rose petals on a wooden stand",
        handwrittenNote: "Scented with Pushkar rosewater and crushed green pistachios.",
        description: "Soft almond-vanilla sponge brushed with gentle rose syrup, layered with whipped cream and scattered dried rose petals and roasted pistachios.",
        servingNote: "Best shared at an afternoon tea table for two to four."
    },
    {
        id: "chai-time-crumbles",
        name: "CHAI-TIME CRUMBLES",
        shortType: "Cardamom brown butter cookies",
        price: 360,
        image: "images/product-chai-crumbles.jpg",
        alt: "Chai-Time Crumbles cardamom brown butter cookies drizzled with caramel and flaky sea salt on a ceramic plate",
        handwrittenNote: "Made for slow 5 PM chai in the courtyard.",
        description: "Nutty browned butter cookies infused with freshly crushed green cardamom, finished with a whisper of warm caramel and sea salt flakes.",
        servingNote: "Packed as a keepsake set of six golden cookies."
    },
    {
        id: "the-sunday-brownie",
        name: "THE SUNDAY BROWNIE",
        shortType: "Rich chocolate hazelnut brownie",
        price: 290,
        image: "images/product-sunday-brownie.jpg",
        alt: "The Sunday Brownie stacked dark chocolate hazelnut brownies on a speckled stoneware plate",
        handwrittenNote: "Crackly top, fudgy center, toasted hazelnuts in every bite.",
        description: "Deep dark cocoa baked slow with roasted hazelnuts for a crackly crust and velvety center—our founder's favourite Sunday kitchen ritual.",
        servingNote: "Warm gently for ten seconds before serving with cold milk or coffee."
    },
    {
        id: "blueberry-daydream",
        name: "BLUEBERRY DAYDREAM",
        shortType: "Blueberry cake",
        price: 520,
        image: "images/product-blueberry-daydream.jpg",
        alt: "Blueberry Daydream two-tier rustic cake with whipped cream, blueberries, and tiny blue blossoms",
        handwrittenNote: "Light as courtyard sunlight through old wooden shutters.",
        description: "Tender buttermilk sponge folded with slow-simmered blueberry compote and crowned with clouds of light cream and fresh berries.",
        servingNote: "Ideal as a gentle centerpiece for birthdays and small gatherings."
    },
    {
        id: "little-noor",
        name: "LITTLE NOOR",
        shortType: "Saffron and almond milk cake",
        price: 450,
        image: "images/product-little-noor.jpg",
        alt: "Little Noor golden saffron and almond milk cake glazed with syrup, pistachios, and rose petals",
        handwrittenNote: "Warm saffron threads steeped in milk, just like festive evenings.",
        description: "Golden almond-semolina cake soaked in fragrant kesar-cardamom milk syrup and finished with toasted pistachios and rosebuds.",
        servingNote: "Served chilled or at room temperature with unsweetened black tea."
    },
    {
        id: "the-jamun-tart",
        name: "THE JAMUN TART",
        shortType: "Jamun and vanilla cream tart",
        price: 410,
        image: "images/product-jamun-tart.jpg",
        alt: "The Jamun Tart with dark crisp crust, purple jamun berry filling, and whipped vanilla cream",
        handwrittenNote: "Tart monsoon jamun meets soft vanilla bean cream.",
        description: "Crisp cocoa-butter pastry shell filled with tangy spiced jamun curd and topped with pillowy vanilla bean cream.",
        servingNote: "Best enjoyed chilled on the very day it leaves our kitchen."
    }
];

const OCCASION_DATA = {
    "birthdays": {
        title: "Birthdays & Little Celebrations",
        note: "Festive centrepiece cakes and sweet boxes for candles, wishes, and unhurried laughter.",
        productIds: ["blueberry-daydream", "gulabi-garden", "the-sunday-brownie"]
    },
    "gifting": {
        title: "Thoughtful Gifting",
        note: "Curated ribbons, handwritten cards, and treats that travel safely to someone's doorstep.",
        productIds: ["chai-time-crumbles", "little-noor", "gulabi-garden"]
    },
    "gatherings": {
        title: "Afternoon Gatherings",
        note: "Made to sit beside steaming pots of cardamom chai when neighbours drop by unannounced.",
        productIds: ["chai-time-crumbles", "the-jamun-tart", "the-sunday-brownie"]
    },
    "anniversaries": {
        title: "Anniversaries & Special Days",
        note: "Romantic florals, warm saffron, and delicate berries for evenings worth remembering.",
        productIds: ["gulabi-garden", "little-noor", "the-jamun-tart"]
    },
    "just-because": {
        title: "Just Because",
        note: "Because Sunday afternoons and quiet mornings deserve something warm from the oven too.",
        productIds: ["the-sunday-brownie", "chai-time-crumbles", "blueberry-daydream"]
    }
};

const LOVE_LETTERS_DATA = [
    {
        id: "letter-1",
        tag: "From the Kitchen",
        stamp: "Ajmer Post • No. 01",
        title: "Why We Still Bake Slow",
        salutation: "Dear Friend at the Courtyard Gate,",
        paragraphs: [
            "Every morning before the street outside wakes up, the kitchen fills with toasted cardamom, browned butter, and warm vanilla. Nothing here is rushed out of an assembly line.",
            "When we first imagined Aangan & Oven, we wanted a bakery that felt like visiting an old family home—where someone opens the carved wooden door, puts the kettle on, and asks if you've eaten something sweet today."
        ],
        closing: "With flour on our hands, The Aangan & Oven Kitchen"
    },
    {
        id: "letter-2",
        tag: "Story Behind a Bake",
        stamp: "Pushkar Rose • No. 02",
        title: "The Afternoon Behind Gulabi Garden",
        salutation: "Notes on our rose & pistachio cake,",
        paragraphs: [
            "Pushkar is only a short drive over the hills from Ajmer. Whenever dried rose petals arrived at our grandmother's veranda, the whole house smelled faintly of garlands and monsoon rain.",
            "Gulabi Garden was born from that memory—not overly sweet, just gentle rosewater folded into a soft crumb with roasted green pistachios."
        ],
        closing: "For tender afternoons, Your Bakers in Ajmer"
    },
    {
        id: "letter-3",
        tag: "Monsoon Notebook",
        stamp: "5 PM Chai • No. 03",
        title: "Rain on Courtyard Stones",
        salutation: "To anyone waiting for the rain to clear,",
        paragraphs: [
            "July in Rajasthan turns the bougainvillea brighter against wet stone tiles. That is our favourite week to bake Chai-Time Crumbles and The Jamun Tart.",
            "One brings browned butter and cardamom warmth; the other captures the sharp purple sweetness of fresh monsoon jamun."
        ],
        closing: "Save a chair by the window, Aangan & Oven"
    },
    {
        id: "letter-4",
        tag: "Guest Postcard",
        stamp: "Ajmer Home • No. 04",
        title: "A Box for Amma's Sunday",
        salutation: "Hello Aangan & Oven,",
        paragraphs: [
            "We ordered a keepsake box with Little Noor and Chai-Time Crumbles for our grandmother's evening tea. Seeing her smile at the handwritten card tied with ribbon felt just like our childhood holidays."
        ],
        closing: "Warmly, Meera"
    },
    {
        id: "letter-5",
        tag: "Guest Postcard",
        stamp: "Sunday Table • No. 05",
        title: "Unannounced Guests & Chocolate",
        salutation: "Dear Kitchen Team,",
        paragraphs: [
            "Cousins showed up unannounced on a Sunday evening, and The Sunday Brownie saved the night. Rich, nutty, and never too sugary—everyone asked where the box came from."
        ],
        closing: "Gratefully, Kabir & Ananya"
    },
    {
        id: "letter-6",
        tag: "Seasonal Letter",
        stamp: "Winter Sun • No. 06",
        title: "Making Room for One More",
        salutation: "Dearest Neighbour,",
        paragraphs: [
            "In our founder's childhood courtyard, there was never a strict headcount at tea time. Another cushion was pulled onto the charpai, another cup rinsed, another slice cut.",
            "Whenever you step through our website or send a gift box across town, we hope you feel that same quiet welcome."
        ],
        closing: "Always yours, Aangan & Oven, Ajmer"
    }
];

const MAX_GIFT_BOX_ITEMS = 6;
const STORAGE_KEY_BOX = "aangan_gift_box_items";
const STORAGE_KEY_NOTE = "aangan_gift_box_note";
const STORAGE_KEY_ENTERED = "aangan_courtyard_entered";

/* --------------------------------------------------------------------------
   Helper Functions (Storage & Formatting)
   -------------------------------------------------------------------------- */
function getProductById(productId) {
    for (let i = 0; i < SIGNATURE_PRODUCTS.length; i++) {
        if (SIGNATURE_PRODUCTS[i].id === productId) {
            return SIGNATURE_PRODUCTS[i];
        }
    }
    return null;
}

function loadGiftBox() {
    try {
        const raw = sessionStorage.getItem(STORAGE_KEY_BOX);
        if (!raw) {
            return {};
        }
        const parsed = JSON.parse(raw);
        return parsed && typeof parsed === "object" ? parsed : {};
    } catch (err) {
        return {};
    }
}

function saveGiftBox(boxObj) {
    try {
        sessionStorage.setItem(STORAGE_KEY_BOX, JSON.stringify(boxObj));
    } catch (err) {
        /* Ignore storage restrictions gracefully */
    }
}

function getBoxTotalCount(boxObj) {
    let total = 0;
    const keys = Object.keys(boxObj);
    for (let i = 0; i < keys.length; i++) {
        total += boxObj[keys[i]];
    }
    return total;
}

function updateHeaderBoxBadge() {
    const badge = document.getElementById("header-box-count");
    if (!badge) {
        return;
    }
    const box = loadGiftBox();
    badge.textContent = String(getBoxTotalCount(box));
}

/* --------------------------------------------------------------------------
   1. Custom Illustrated Cursor (Desktop Only)
   -------------------------------------------------------------------------- */
function initCustomCursor() {
    const cursorEl = document.getElementById("custom-cursor");
    if (!cursorEl) {
        return;
    }

    const supportsFinePointer = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!supportsFinePointer) {
        return;
    }

    document.body.classList.add("has-custom-cursor");

    document.addEventListener("mousemove", function (e) {
        cursorEl.classList.add("is-visible");
        cursorEl.style.left = e.clientX + "px";
        cursorEl.style.top = e.clientY + "px";

        const target = e.target;
        const doorTarget = target.closest(".courtyard-door-trigger");
        const interactiveTarget = target.closest("a, button, label, .occasion-card, .envelope-card");

        if (doorTarget) {
            cursorEl.classList.add("cursor-door");
            cursorEl.classList.remove("cursor-hover");
        } else if (interactiveTarget) {
            cursorEl.classList.remove("cursor-door");
            cursorEl.classList.add("cursor-hover");
        } else {
            cursorEl.classList.remove("cursor-door");
            cursorEl.classList.remove("cursor-hover");
        }
    });

    document.addEventListener("mouseleave", function () {
        cursorEl.classList.remove("is-visible");
    });
}

/* --------------------------------------------------------------------------
   2. Mobile Navigation Toggle
   -------------------------------------------------------------------------- */
function initMobileMenu() {
    const toggleBtn = document.getElementById("menu-toggle-btn");
    const navLinks = document.getElementById("nav-links");
    if (!toggleBtn || !navLinks) {
        return;
    }

    toggleBtn.addEventListener("click", function () {
        const isOpen = navLinks.classList.toggle("is-open");
        toggleBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
}

/* --------------------------------------------------------------------------
   3. Cinematic Courtyard Entrance (index.html)
   -------------------------------------------------------------------------- */
function initCourtyardEntrance() {
    const entrance = document.getElementById("courtyard-entrance");
    const enterBtn = document.getElementById("enter-courtyard-btn");
    const skipBtn = document.getElementById("skip-courtyard-btn");
    const replayBtn = document.getElementById("replay-door-btn");
    const welcomeTarget = document.getElementById("welcome-section");

    if (!entrance) {
        return;
    }

    const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function completeEntrance(shouldScroll) {
        entrance.classList.add("is-entered");
        entrance.classList.remove("is-opening");
        try {
            sessionStorage.setItem(STORAGE_KEY_ENTERED, "yes");
        } catch (err) {
            /* Ignore storage errors */
        }
        if (shouldScroll && welcomeTarget) {
            welcomeTarget.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
        }
    }

    function playDoorSequence() {
        if (reducedMotion) {
            completeEntrance(true);
            return;
        }
        entrance.classList.add("is-opening");
        setTimeout(function () {
            completeEntrance(true);
        }, 900);
    }

    try {
        if (sessionStorage.getItem(STORAGE_KEY_ENTERED) === "yes") {
            entrance.classList.add("is-entered");
        }
    } catch (err) {
        /* Keep entrance visible if storage unavailable */
    }

    if (enterBtn) {
        enterBtn.addEventListener("click", function () {
            playDoorSequence();
        });
    }

    if (skipBtn) {
        skipBtn.addEventListener("click", function () {
            completeEntrance(true);
        });
    }

    if (replayBtn) {
        replayBtn.addEventListener("click", function () {
            try {
                sessionStorage.removeItem(STORAGE_KEY_ENTERED);
            } catch (err) {
                /* Ignore */
            }
            entrance.classList.remove("is-entered");
            entrance.classList.remove("is-opening");
            window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
        });
    }
}

/* --------------------------------------------------------------------------
   4. Gentle Scroll Reveal (Module 7 Scroll Event)
   -------------------------------------------------------------------------- */
function initScrollReveal() {
    const items = document.querySelectorAll(".reveal-item");
    if (items.length === 0) {
        return;
    }

    function checkVisibleItems() {
        const triggerHeight = window.innerHeight * 0.92;
        for (let i = 0; i < items.length; i++) {
            const rect = items[i].getBoundingClientRect();
            if (rect.top < triggerHeight) {
                items[i].classList.add("is-revealed");
            }
        }
    }

    checkVisibleItems();
    window.addEventListener("scroll", checkVisibleItems);
}

/* --------------------------------------------------------------------------
   5. Menu Product Modal & Interactive Gift-Box Builder (menu.html)
   -------------------------------------------------------------------------- */
function initMenuAndGiftBox() {
    const boxVisualSlots = document.getElementById("giftbox-slots-grid");
    const boxListEl = document.getElementById("giftbox-selected-list");
    const boxEmptyMsg = document.getElementById("giftbox-empty-msg");
    const boxCountLabel = document.getElementById("giftbox-count-label");
    const boxPriceLabel = document.getElementById("giftbox-total-price");
    const boxStatusMsg = document.getElementById("giftbox-status-msg");
    const noteInput = document.getElementById("gift-note-input");
    const notePreview = document.getElementById("gift-note-preview");
    const clearBoxBtn = document.getElementById("clear-giftbox-btn");
    const boxForm = document.getElementById("giftbox-enquiry-form");
    const boxFeedback = document.getElementById("giftbox-form-feedback");

    /* Mobile hover note tap support on any page with product cards */
    const noteToggleBtns = document.querySelectorAll("[data-toggle-note]");
    for (let i = 0; i < noteToggleBtns.length; i++) {
        noteToggleBtns[i].addEventListener("click", function (e) {
            const card = e.currentTarget.closest(".product-card");
            if (card) {
                card.classList.toggle("is-note-open");
            }
        });
    }

    /* Product Detail Modal */
    const modal = document.getElementById("product-modal");
    const modalClose = document.getElementById("modal-close-btn");
    const modalImg = document.getElementById("modal-product-img");
    const modalTitle = document.getElementById("modal-product-title");
    const modalType = document.getElementById("modal-product-type");
    const modalPrice = document.getElementById("modal-product-price");
    const modalDesc = document.getElementById("modal-product-desc");
    const modalNote = document.getElementById("modal-product-note");
    const modalServe = document.getElementById("modal-product-serve");
    const modalAddBtn = document.getElementById("modal-add-box-btn");
    let currentModalProductId = null;

    function openProductModal(productId) {
        const product = getProductById(productId);
        if (!product || !modal) {
            return;
        }
        currentModalProductId = product.id;
        modalImg.setAttribute("src", product.image);
        modalImg.setAttribute("alt", product.alt);
        modalTitle.textContent = product.name;
        modalType.textContent = product.shortType;
        modalPrice.textContent = "Rs. " + product.price;
        modalDesc.textContent = product.description;
        modalNote.textContent = "\"" + product.handwrittenNote + "\"";
        modalServe.textContent = product.servingNote;
        modal.classList.add("is-open");
    }

    function closeProductModal() {
        if (modal) {
            modal.classList.remove("is-open");
        }
    }

    const detailButtons = document.querySelectorAll("[data-view-product]");
    for (let i = 0; i < detailButtons.length; i++) {
        detailButtons[i].addEventListener("click", function (e) {
            const pid = e.currentTarget.getAttribute("data-view-product");
            openProductModal(pid);
        });
    }

    if (modalClose) {
        modalClose.addEventListener("click", closeProductModal);
    }

    if (modal) {
        modal.addEventListener("click", function (e) {
            if (e.target === modal) {
                closeProductModal();
            }
        });
    }

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") {
            closeProductModal();
        }
    });

    function showBoxMessage(text, isWarning) {
        if (!boxStatusMsg) {
            return;
        }
        boxStatusMsg.textContent = text;
        boxStatusMsg.classList.remove("is-hidden");
        if (isWarning) {
            boxStatusMsg.classList.add("is-error");
        } else {
            boxStatusMsg.classList.remove("is-error");
        }
    }

    function renderGiftBox() {
        updateHeaderBoxBadge();
        if (!boxVisualSlots || !boxListEl) {
            return;
        }

        const box = loadGiftBox();
        const totalCount = getBoxTotalCount(box);
        let totalPrice = 0;

        /* Clear previous DOM nodes safely */
        while (boxVisualSlots.firstChild) {
            boxVisualSlots.removeChild(boxVisualSlots.firstChild);
        }
        while (boxListEl.firstChild) {
            boxListEl.removeChild(boxListEl.firstChild);
        }

        const flatSlots = [];
        const keys = Object.keys(box);
        for (let i = 0; i < keys.length; i++) {
            const product = getProductById(keys[i]);
            const qty = box[keys[i]];
            if (product && qty > 0) {
                totalPrice += product.price * qty;

                /* Build list row */
                const li = document.createElement("li");
                li.className = "giftbox-selected-item";

                const infoWrap = document.createElement("div");
                const titleStrong = document.createElement("strong");
                titleStrong.textContent = product.name;
                const priceSpan = document.createElement("div");
                priceSpan.className = "muted-note";
                priceSpan.textContent = "Rs. " + product.price + " each";
                infoWrap.appendChild(titleStrong);
                infoWrap.appendChild(priceSpan);

                const controls = document.createElement("div");
                controls.className = "qty-controls";

                const minusBtn = document.createElement("button");
                minusBtn.type = "button";
                minusBtn.className = "qty-btn";
                minusBtn.textContent = "-";
                minusBtn.setAttribute("aria-label", "Decrease quantity of " + product.name);
                minusBtn.addEventListener("click", function () {
                    changeProductQty(product.id, -1);
                });

                const qtyText = document.createElement("span");
                qtyText.textContent = String(qty);

                const plusBtn = document.createElement("button");
                plusBtn.type = "button";
                plusBtn.className = "qty-btn";
                plusBtn.textContent = "+";
                plusBtn.setAttribute("aria-label", "Increase quantity of " + product.name);
                plusBtn.addEventListener("click", function () {
                    changeProductQty(product.id, 1);
                });

                controls.appendChild(minusBtn);
                controls.appendChild(qtyText);
                controls.appendChild(plusBtn);

                li.appendChild(infoWrap);
                li.appendChild(controls);
                boxListEl.appendChild(li);

                for (let q = 0; q < qty; q++) {
                    flatSlots.push(product);
                }
            }
        }

        /* Render 6 visual slots inside the gift box preview */
        for (let slotIndex = 0; slotIndex < MAX_GIFT_BOX_ITEMS; slotIndex++) {
            const slotDiv = document.createElement("div");
            if (slotIndex < flatSlots.length) {
                const chosen = flatSlots[slotIndex];
                slotDiv.className = "box-slot is-filled";
                const thumb = document.createElement("img");
                thumb.setAttribute("src", chosen.image);
                thumb.setAttribute("alt", chosen.name);
                const label = document.createElement("span");
                label.textContent = chosen.name;
                slotDiv.appendChild(thumb);
                slotDiv.appendChild(label);
            } else {
                slotDiv.className = "box-slot";
                const emptyLabel = document.createElement("span");
                emptyLabel.textContent = "Empty slot " + (slotIndex + 1);
                slotDiv.appendChild(emptyLabel);
            }
            boxVisualSlots.appendChild(slotDiv);
        }

        if (boxEmptyMsg) {
            if (totalCount === 0) {
                boxEmptyMsg.classList.remove("is-hidden");
            } else {
                boxEmptyMsg.classList.add("is-hidden");
            }
        }

        if (boxCountLabel) {
            boxCountLabel.textContent = totalCount + " of " + MAX_GIFT_BOX_ITEMS + " treats selected";
        }

        if (boxPriceLabel) {
            boxPriceLabel.textContent = "Rs. " + totalPrice;
        }
    }

    function changeProductQty(productId, delta) {
        const box = loadGiftBox();
        const currentTotal = getBoxTotalCount(box);
        const currentQty = box[productId] ? box[productId] : 0;

        if (delta > 0 && currentTotal >= MAX_GIFT_BOX_ITEMS) {
            showBoxMessage("Your keepsake gift box holds up to 6 treats. Remove one to swap in another.", true);
            return;
        }

        const nextQty = currentQty + delta;
        if (nextQty <= 0) {
            delete box[productId];
        } else {
            box[productId] = nextQty;
        }

        saveGiftBox(box);
        const product = getProductById(productId);
        if (delta > 0 && product) {
            showBoxMessage("Added " + product.name + " to your gift box.", false);
        } else if (boxStatusMsg) {
            boxStatusMsg.classList.add("is-hidden");
        }
        renderGiftBox();
    }

    const addButtons = document.querySelectorAll("[data-add-to-box]");
    for (let i = 0; i < addButtons.length; i++) {
        addButtons[i].addEventListener("click", function (e) {
            const pid = e.currentTarget.getAttribute("data-add-to-box");
            changeProductQty(pid, 1);
        });
    }

    if (modalAddBtn) {
        modalAddBtn.addEventListener("click", function () {
            if (currentModalProductId) {
                changeProductQty(currentModalProductId, 1);
                closeProductModal();
            }
        });
    }

    if (clearBoxBtn) {
        clearBoxBtn.addEventListener("click", function () {
            saveGiftBox({});
            if (noteInput) {
                noteInput.value = "";
            }
            if (notePreview) {
                notePreview.textContent = "Your handwritten gift note will appear here...";
            }
            showBoxMessage("Your gift box has been cleared.", false);
            renderGiftBox();
        });
    }

    if (noteInput && notePreview) {
        try {
            const savedNote = sessionStorage.getItem(STORAGE_KEY_NOTE);
            if (savedNote) {
                noteInput.value = savedNote;
                notePreview.textContent = savedNote;
            }
        } catch (err) {
            /* Ignore */
        }

        noteInput.addEventListener("input", function () {
            const val = noteInput.value.trim();
            notePreview.textContent = val.length > 0 ? val : "Your handwritten gift note will appear here...";
            try {
                sessionStorage.setItem(STORAGE_KEY_NOTE, val);
            } catch (err) {
                /* Ignore */
            }
        });
    }

    if (boxForm && boxFeedback) {
        boxForm.addEventListener("submit", function (e) {
            e.preventDefault();
            const box = loadGiftBox();
            const count = getBoxTotalCount(box);
            const senderName = document.getElementById("box-sender-name").value.trim();
            const senderContact = document.getElementById("box-sender-contact").value.trim();

            boxFeedback.classList.remove("is-hidden");
            if (count === 0) {
                boxFeedback.classList.add("is-error");
                boxFeedback.textContent = "Please add at least 1 treat to your gift box before sending an enquiry.";
                return;
            }
            if (senderName.length < 2 || senderContact.length < 4) {
                boxFeedback.classList.add("is-error");
                boxFeedback.textContent = "Please enter your name and phone/email so our Ajmer kitchen can reply.";
                return;
            }

            const summaryParts = [];
            const keys = Object.keys(box);
            for (let i = 0; i < keys.length; i++) {
                const p = getProductById(keys[i]);
                if (p) {
                    summaryParts.push(box[keys[i]] + "x " + p.name);
                }
            }

            boxFeedback.classList.remove("is-error");
            boxFeedback.textContent = "Thank you, " + senderName + "! Your keepsake box (" + summaryParts.join(", ") + ") is ready—call or WhatsApp us on 8107668695 to confirm pickup opposite Railway Station, Ajmer.";
        });
    }

    renderGiftBox();
}

/* --------------------------------------------------------------------------
   6. Made for Moments Page (moments.html)
   -------------------------------------------------------------------------- */
function initMomentsPage() {
    const occasionButtons = document.querySelectorAll("[data-occasion]");
    const resultsTitle = document.getElementById("occasion-results-title");
    const resultsNote = document.getElementById("occasion-results-note");
    const picksGrid = document.getElementById("occasion-picks-grid");
    const momentsForm = document.getElementById("moments-enquiry-form");
    const momentsFeedback = document.getElementById("moments-form-feedback");

    if (occasionButtons.length > 0 && picksGrid) {
        function renderOccasion(occasionKey) {
            const info = OCCASION_DATA[occasionKey];
            if (!info) {
                return;
            }

            for (let i = 0; i < occasionButtons.length; i++) {
                if (occasionButtons[i].getAttribute("data-occasion") === occasionKey) {
                    occasionButtons[i].classList.add("is-active");
                } else {
                    occasionButtons[i].classList.remove("is-active");
                }
            }

            resultsTitle.textContent = info.title;
            resultsNote.textContent = info.note;

            while (picksGrid.firstChild) {
                picksGrid.removeChild(picksGrid.firstChild);
            }

            for (let j = 0; j < info.productIds.length; j++) {
                const product = getProductById(info.productIds[j]);
                if (product) {
                    const card = document.createElement("article");
                    card.className = "product-card";

                    const media = document.createElement("div");
                    media.className = "product-media";
                    const img = document.createElement("img");
                    img.setAttribute("src", product.image);
                    img.setAttribute("alt", product.alt);
                    media.appendChild(img);

                    const body = document.createElement("div");
                    body.className = "product-body";
                    const title = document.createElement("h4");
                    title.textContent = product.name;
                    const desc = document.createElement("p");
                    desc.textContent = product.shortType + " — " + product.handwrittenNote;
                    const link = document.createElement("a");
                    link.className = "btn-secondary btn-small";
                    link.setAttribute("href", "menu.html#gift-box-builder");
                    link.textContent = "Add in Gift Box";

                    body.appendChild(title);
                    body.appendChild(desc);
                    body.appendChild(link);
                    card.appendChild(media);
                    card.appendChild(body);
                    picksGrid.appendChild(card);
                }
            }
        }

        for (let i = 0; i < occasionButtons.length; i++) {
            occasionButtons[i].addEventListener("click", function (e) {
                const key = e.currentTarget.getAttribute("data-occasion");
                renderOccasion(key);
            });
        }

        renderOccasion("birthdays");
    }

    if (momentsForm && momentsFeedback) {
        momentsForm.addEventListener("submit", function (e) {
            e.preventDefault();
            const guestName = document.getElementById("moment-name").value.trim();
            const guestContact = document.getElementById("moment-contact").value.trim();
            const guestDate = document.getElementById("moment-date").value.trim();

            momentsFeedback.classList.remove("is-hidden");
            if (guestName.length < 2 || guestContact.length < 4) {
                momentsFeedback.classList.add("is-error");
                momentsFeedback.textContent = "Please fill in your name and contact details so we can reply.";
                return;
            }

            momentsFeedback.classList.remove("is-error");
            const dateText = guestDate.length > 0 ? " for " + guestDate : "";
            momentsFeedback.textContent = "Thank you, " + guestName + "! Your celebration enquiry" + dateText + " has been noted. You can also call or WhatsApp us directly on 8107668695.";
        });
    }
}

/* --------------------------------------------------------------------------
   7. Love Letters Page (love-letters.html)
   -------------------------------------------------------------------------- */
function initLoveLettersPage() {
    const envelopeBtns = document.querySelectorAll("[data-letter-id]");
    const sheetStamp = document.getElementById("letter-sheet-stamp");
    const sheetTag = document.getElementById("letter-sheet-tag");
    const sheetTitle = document.getElementById("letter-sheet-title");
    const sheetSalutation = document.getElementById("letter-sheet-salutation");
    const sheetBody = document.getElementById("letter-sheet-body");
    const sheetClosing = document.getElementById("letter-sheet-closing");
    const prevBtn = document.getElementById("prev-letter-btn");
    const nextBtn = document.getElementById("next-letter-btn");

    if (envelopeBtns.length === 0 || !sheetBody) {
        return;
    }

    let currentLetterIndex = 0;

    function openLetterByIndex(index) {
        const safeIndex = ((index % LOVE_LETTERS_DATA.length) + LOVE_LETTERS_DATA.length) % LOVE_LETTERS_DATA.length;
        currentLetterIndex = safeIndex;
        const letter = LOVE_LETTERS_DATA[safeIndex];

        for (let i = 0; i < envelopeBtns.length; i++) {
            if (envelopeBtns[i].getAttribute("data-letter-id") === letter.id) {
                envelopeBtns[i].classList.add("is-active");
            } else {
                envelopeBtns[i].classList.remove("is-active");
            }
        }

        sheetStamp.textContent = letter.stamp;
        sheetTag.textContent = letter.tag;
        sheetTitle.textContent = letter.title;
        sheetSalutation.textContent = letter.salutation;
        sheetClosing.textContent = letter.closing;

        while (sheetBody.firstChild) {
            sheetBody.removeChild(sheetBody.firstChild);
        }
        for (let p = 0; p < letter.paragraphs.length; p++) {
            const para = document.createElement("p");
            para.textContent = letter.paragraphs[p];
            sheetBody.appendChild(para);
        }
    }

    for (let i = 0; i < envelopeBtns.length; i++) {
        envelopeBtns[i].addEventListener("click", function (e) {
            const targetId = e.currentTarget.getAttribute("data-letter-id");
            for (let j = 0; j < LOVE_LETTERS_DATA.length; j++) {
                if (LOVE_LETTERS_DATA[j].id === targetId) {
                    openLetterByIndex(j);
                    break;
                }
            }
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener("click", function () {
            openLetterByIndex(currentLetterIndex - 1);
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener("click", function () {
            openLetterByIndex(currentLetterIndex + 1);
        });
    }

    openLetterByIndex(0);
}

/* --------------------------------------------------------------------------
   8. Contact Form (contact.html)
   -------------------------------------------------------------------------- */
function initContactForm() {
    const contactForm = document.getElementById("contact-form");
    const feedback = document.getElementById("contact-form-feedback");
    if (!contactForm || !feedback) {
        return;
    }

    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const visitorName = document.getElementById("contact-name").value.trim();
        const visitorEmail = document.getElementById("contact-email").value.trim();
        const visitorMessage = document.getElementById("contact-message").value.trim();

        feedback.classList.remove("is-hidden");
        if (visitorName.length < 2 || visitorEmail.indexOf("@") === -1 || visitorMessage.length < 5) {
            feedback.classList.add("is-error");
            feedback.textContent = "Please enter your name, a valid email address, and a short message.";
            return;
        }

        feedback.classList.remove("is-error");
        feedback.textContent = "Thank you, " + visitorName + "! Your message has been received. For quick replies, reach us on 8107668695 or visit Opposite Railway Station, Ajmer.";
        contactForm.reset();
    });
}

/* --------------------------------------------------------------------------
   Initialise Everything on DOMContentLoaded (Module 7.4)
   -------------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", function () {
    initCustomCursor();
    initMobileMenu();
    initCourtyardEntrance();
    initScrollReveal();
    initMenuAndGiftBox();
    initMomentsPage();
    initLoveLettersPage();
    initContactForm();
});
