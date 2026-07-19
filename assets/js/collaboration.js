// this script for captain collaboration

document.addEventListener("input", function (e) {
    if (e.target.classList.contains("task-textarea")) {
        const textarea = e.target;

        const counter = textarea
            .closest(".task-requirement")
            .querySelector(".char-count");

        counter.textContent = `${textarea.value.length}/300`;
    }
});
document.addEventListener("click", function (e) {
    if (!e.target.classList.contains("fileStep")) return;

    const btn = e.target;
    const no = btn.dataset.card;

    // jis requirement me click hua usi ka cardsArea lo
    const area = btn.closest(".task-wrapper").querySelector(".cardsArea");

    const old = area.querySelector('[data-card="' + no + '"]');

    if (old) {
        old.remove();
        btn.classList.remove("active");
    } else {
        area.insertAdjacentHTML(
            "beforeend",
            `
                <div class="col-md-4" data-card="${no}">
                <div class="collaboration-upload-card">

                    <div class="collaboration-upload-box">
                        <i class="fa fa-image fa-4x text-secondary"></i>
                    </div>

                    <div class="collaboration-upload-footer">

                        <div class="collaboration-note">
                            <strong>Note -</strong>
                            <p></p>
                        </div>

                        <div class="d-flex justify-content-between align-items-center">

                            <div class="collaboration-stats">
                                <div><img src="assets/images/like.png"> - 0</div>
                                <div><img src="assets/images/coin-c.png"> - 0</div>
                            </div>

                            <div class="collaboration-user"></div>

                        </div>

                    </div>

                </div>
                    </div>
            </div>
        `,
        );

        btn.classList.add("active");
    }
});
const addRequirementBtn = document.getElementById("addRequirementBtn");
const requirementsContainer = document.getElementById("requirementsContainer");

let totalRequirement = 1;

/* only present on the collaboration page */
if (addRequirementBtn && requirementsContainer)
addRequirementBtn.addEventListener("click", function () {
    if (totalRequirement >= 3) return;

    totalRequirement++;

    requirementsContainer.insertAdjacentHTML(
        "beforeend",
        `
                <div class="task-wrapper">
                            <div class="task-requirement mt-3">

                                <div class="d-flex justify-content-between">
                                    <label>Task Requirement ${totalRequirement}</label>
                                    <small class="char-count">0/300</small>
                                </div>

                                <textarea class="form-control task-textarea mt-2 mb-2"
                                          maxlength="300"
                                          rows="3"></textarea>

                            </div>
                          <div class="d-flex justify-content-end align-items-center mb-3">
                                <span class="file-setting-text">
                                    Participation File Settings
                                </span>
                                <div class="fileStep active" data-card="1">1</div>
                                <div class="fileStep" data-card="2">2</div>
                                <div class="fileStep" data-card="3">3</div>
                           </div>
                            <!-- Upload -->
                            <div class="row g-3 cardsArea">
                                <!-- Default Card -->
                                <div class="col-md-4" data-card="1">
                                    <div class="collaboration-timer">
                                        <div class="d-flex">
                                            <div class="collaboration-time-item">
                                                <span>25</span>
                                                <small>Hours</small>
                                            </div>
                                            <span class="colon">:</span>
                                            <div class="collaboration-time-item">
                                                <span>41</span>
                                                <small>Minutes</small>
                                            </div>
                                            <span class="colon-s">:</span>
                                            <div class="collaboration-time-item">
                                                <span>09</span>
                                                <small>Seconds</small>
                                            </div>
                                        </div>
                                        <div class="collaboration-clock">
                                            <i class="fa-solid fa-clock"></i>
                                        </div>
                                    </div>
                                    <div class="captain-collab-board-crad-img">
                                        <img src="assets/images/collab-board-card-img-a.png" class="collaboration-image">
                                        <div class="collaboration-action">
                                            <button class="collaboration-delete remove-card">
                                                <i class="fa-solid fa-trash-can"></i>
                                            </button>
                                            <button class="collaboration-accept">
                                                Accept
                                            </button>
                                        </div>
                                    </div>
                                    <div class="collaboration-note">
                                        <strong>Note -</strong>
                                        <p>Printing and typesetting industry of a...</p>
                                    </div>
                                    <div class="d-flex justify-content-between align-items-center">
                                        <div class="collaboration-stats">
                                            <div><img src="assets/images/like.png"> - 0</div>
                                            <div><img src="assets/images/coin-c.png"> - 10</div>
                                        </div>
                                        <div class="collaboration-user">
                                            <img src="https://i.pravatar.cc/100?img=8">
                                            <div class="d-flex flex-column gap-1 align-items-start">
                                                <h6>Nick Anton</h6>
                                                <span>13/04/26 at 04:32</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                </div>

    `,
    );

    if (totalRequirement == 3) {
        addRequirementBtn.innerHTML = " Edit";

        addRequirementBtn.classList.remove("add-btn");
        addRequirementBtn.classList.add("edit-btn");
    }
});

// <!-- this script for open modal on modal -->

function openNotePopup() {
    document.getElementById("notePopup").classList.remove("d-none");
}

function closeNotePopup() {
    document.getElementById("notePopup").classList.add("d-none");
}

document
    .getElementById("noteFileInput")
    .addEventListener("change", function () {
        const file = this.files[0];

        if (!file) return;

        const reader = new FileReader();

        reader.onload = function (e) {
            document.getElementById("notePreviewImage").src = e.target.result;

            document.getElementById("notePreviewImage").style.display = "block";

            document.getElementById("noteChooseBtn").style.display = "none";
        };

        reader.readAsDataURL(file);
    });

// <!-- this script for list view -->

document.addEventListener("DOMContentLoaded", function () {
    // Basic Elements
    const listViewBtn = document.querySelector(".list-view-btn");
    const gridViewBtn = document.querySelector(".grid-view-btn");
    const storyContainer = document.querySelector(".content-main-box .row"); // Selector simple rakha hai
    const storyCards = document.querySelectorAll(".story-card");
    const storyHeaders = document.querySelectorAll(".story-card-header");

    // Slider Elements
    const sliderNavBtns = document.querySelector(".slider-nav-btns");
    const prevBtn = document.querySelector(".prev-btn");
    const nextBtn = document.querySelector(".next-btn");
    let currentSlideIndex = 0;

    if (listViewBtn && gridViewBtn && storyContainer) {
        // ==========================================
        // 1. VIEW TOGGLE LOGIC (LIST / GRID)
        // ==========================================
        listViewBtn.addEventListener("click", function () {
            listViewBtn.classList.add("active");
            gridViewBtn.classList.remove("active");

            storyContainer.classList.add("list-view-active");
            storyContainer.classList.remove("g-3");
            storyContainer.classList.add("g-2");

            // Reset Slider Agar on tha
            storyContainer.classList.remove("grid-slider-active");
            if (sliderNavBtns) sliderNavBtns.style.display = "none";
            storyContainer
                .querySelectorAll(".col-lg-4")
                .forEach((col) => col.classList.remove("active-slide"));

            // Saare cards accordion band rakhein
            storyCards.forEach((card) => card.classList.remove("expanded"));
        });

        gridViewBtn.addEventListener("click", function () {
            gridViewBtn.classList.add("active");
            listViewBtn.classList.remove("active");

            storyContainer.classList.remove("list-view-active");
            storyContainer.classList.remove("g-2");
            storyContainer.classList.add("g-3");

            // Reset Slider Agar on tha
            storyContainer.classList.remove("grid-slider-active");
            if (sliderNavBtns) sliderNavBtns.style.display = "none";
            storyContainer
                .querySelectorAll(".col-lg-4")
                .forEach((col) => col.classList.remove("active-slide"));

            storyCards.forEach((card) => card.classList.remove("expanded"));
        });

        // ==========================================
        // 2. ACCORDION CLICK LOGIC (ONLY FOR LIST VIEW)
        // ==========================================
        storyHeaders.forEach((header) => {
            header.addEventListener("click", function () {
                if (storyContainer.classList.contains("list-view-active")) {
                    const currentCard = this.closest(".story-card");

                    // Baaki sab cards band karein (Optional)
                    storyCards.forEach((card) => {
                        if (card !== currentCard)
                            card.classList.remove("expanded");
                    });

                    currentCard.classList.toggle("expanded");
                }
            });
        });

        // ==========================================
        // 3. INLINE SLIDER LOGIC (ONLY FOR GRID VIEW)
        // ==========================================
        const allColumns = storyContainer.querySelectorAll(".story-slider");
        const storyItems = document.querySelectorAll(".story-item");

        storyCards.forEach((card, index) => {
            card.addEventListener("click", function (e) {
                // Sirf Grid view mein click kaam karega slider ke liye
                if (
                    !storyContainer.classList.contains("list-view-active") &&
                    !storyContainer.classList.contains("grid-slider-active")
                ) {
                    storyContainer.classList.add("grid-slider-active");
                    if (sliderNavBtns) sliderNavBtns.style.display = "flex";
                    currentSlideIndex = index;
                    updateSliderView();
                }
            });
        });

        function updateSliderView() {
            // Show Active Card, Hide others
            allColumns.forEach((col, idx) => {
                if (idx === currentSlideIndex) {
                    col.classList.add("active-slide");
                } else {
                    col.classList.remove("active-slide");
                }
            });

            // Safe Disable/Enable Logic
            if (prevBtn && nextBtn) {
                if (currentSlideIndex === 0) {
                    prevBtn.setAttribute("disabled", "true");
                } else {
                    prevBtn.removeAttribute("disabled");
                }

                if (currentSlideIndex === allColumns.length - 1) {
                    nextBtn.setAttribute("disabled", "true");
                } else {
                    nextBtn.removeAttribute("disabled");
                }
            }
        }

        storyItems.forEach((item, index) => {
            item.querySelector(".list-title").addEventListener(
                "click",
                function (e) {
                    e.stopPropagation();

                    // LIST VIEW
                    if (storyContainer.classList.contains("list-view-active")) {
                        storyCards.forEach((card) =>
                            card.classList.remove("expanded"),
                        );

                        storyCards[index].classList.add("expanded");
                    }

                    // GRID VIEW
                    else {
                        storyContainer.classList.add("grid-slider-active");

                        if (sliderNavBtns) {
                            sliderNavBtns.style.display = "flex";
                        }

                        currentSlideIndex = index;

                        updateSliderView();
                    }
                },
            );
        });
        // ==========================================
        // 4. PREV / NEXT BUTTON CLICKS
        // ==========================================
        if (nextBtn && prevBtn) {
            nextBtn.addEventListener("click", function (e) {
                e.stopPropagation(); // Parent card ka click rokne ke liye
                if (currentSlideIndex < allColumns.length - 1) {
                    currentSlideIndex++;
                    updateSliderView();
                }
            });

            prevBtn.addEventListener("click", function (e) {
                e.stopPropagation(); // Parent card ka click rokne ke liye
                if (currentSlideIndex > 0) {
                    currentSlideIndex--;
                    updateSliderView();
                }
            });
        }
    } else {
        console.error(
            "Koi element miss ho gaya hai, class names check karein.",
        );
    }
});

document.addEventListener("DOMContentLoaded", function () {
    const fullScreenModal = document.getElementById("fullScreenCardModal");

    // Page ka main container
    const storyContainer = document.querySelector(".content-main-box .row");

    if (fullScreenModal) {
        fullScreenModal.addEventListener("show.bs.modal", function (event) {
            // Seedha check: Kya page par List View active hai?
            if (
                storyContainer &&
                storyContainer.classList.contains("list-view-active")
            ) {
                // HAAN: Modal par bhi wahi class laga do (Aapki sari CSS apply ho jayegi)
                fullScreenModal.classList.add("list-view-active");
            } else {
                // NAHI: Modal se wo class hata do (Block wapas display:none ho jayega)
                fullScreenModal.classList.remove("list-view-active");
            }
        });
    }
});

// <!-- this js for upload info btn -->

let selectedImage = "";
let currentGalleryContainer = null;

function openUploadPopup(btn) {
    currentGalleryContainer = btn.closest(".card-body-content");

    document.getElementById("uploadAttachmentPopup").style.display = "flex";
}

function closeUploadPopup() {
    document.getElementById("uploadAttachmentPopup").style.display = "none";

    selectedImage = "";

    document.getElementById("popupImagePreview").style.display = "none";

    document.getElementById("attachmentFile").value = "";
}

document
    .getElementById("attachmentFile")
    .addEventListener("change", function () {
        const file = this.files[0];

        if (!file) return;

        const reader = new FileReader();

        reader.onload = function (e) {
            selectedImage = e.target.result;

            const preview = document.getElementById("popupImagePreview");

            if (preview) {
                preview.src = selectedImage;
                preview.style.display = "block";
            }
        };

        reader.readAsDataURL(file);
    });

function saveSelectedImage() {
    if (!selectedImage) {
        alert("Please select image");
        return;
    }

    const images = currentGalleryContainer.querySelectorAll(
        ".gallery-img-box img",
    );

    let emptyBox = null;

    images.forEach((img) => {
        if (!emptyBox && (img.src === "" || img.style.display === "none")) {
            emptyBox = img;
        }
    });

    if (!emptyBox) {
        alert("Maximum 3 images allowed");
        return;
    }

    emptyBox.src = selectedImage;
    emptyBox.style.display = "block";

    closeUploadPopup();
}

document.addEventListener("click", function (e) {
    if (e.target.closest(".del-icon")) {
        const box = e.target.closest(".gallery-img-box");

        const img = box.querySelector("img");

        img.src = "";
        img.style.display = "none";
    }
});

// <!-- this script for delete image  -->

document.addEventListener("click", function (e) {
    if (e.target.closest(".del-icon")) {
        const box = e.target.closest(".gallery-img-box");

        const img = box.querySelector("img");

        img.src = "";
        img.style.display = "none";
    }
});

// <!-- this cript for add new collaboration card -->

let selectedCollabImage = "";

document
    .getElementById("noteFileInput")
    .addEventListener("change", function () {
        const file = this.files[0];

        if (!file) return;

        const reader = new FileReader();

        reader.onload = function (e) {
            selectedCollabImage = e.target.result;

            document.getElementById("notePreviewImage").src =
                selectedCollabImage;

            document.getElementById("notePreviewImage").style.display = "block";

            document.getElementById("noteChooseBtn").style.display = "none";
        };

        reader.readAsDataURL(file);
    });

function saveCollaborationCard() {
    const note = document.getElementById("noteText").value;

    if (selectedCollabImage === "") {
        alert("Please select image");

        return;
    }

    const newCard = `
        <div class="col-lg-4 added-card">

            <div class="collaboration-card">

                <div class="collaboration-timer">
                    <div class="d-flex">
                        <div class="collaboration-time-item">
                            <span>25</span>
                            <small>Hours</small>
                        </div>
                        <span class="colon">:</span>
                        <div class="collaboration-time-item">
                            <span>41</span>
                            <small>Minutes</small>
                        </div>
                        <span class="colon-s">:</span>
                        <div class="collaboration-time-item">
                            <span>09</span>
                            <small>Seconds</small>
                        </div>
                    </div>

                    <div class="collaboration-clock">
                        <i class="fa-solid fa-clock"></i>
                    </div>
                </div>

                <img src="${selectedCollabImage}"
                     class="collaboration-image">

                <div class="collaboration-action">

                    <button class="collaboration-delete remove-card">
                        <i class="fa-solid fa-trash-can"></i>
                    </button>

                    <button class="collaboration-accept">
                        Accept
                    </button>

                </div>

                <div class="collaboration-note">
                    <strong>Note -</strong>
                    <p>${note}</p>
                </div>

            <div class="d-flex justify-content-between align-items-center">

    <div class="collaboration-stats">
        <div>
            <img src="assets/images/like.png"> - 0
        </div>

        <div>
            <img src="assets/images/coin-c.png"> - 0
        </div>
    </div>

    <div class="collaboration-user">

        <img src="https://i.pravatar.cc/100?img=8">

        <div class="d-flex flex-column gap-1 align-items-start">
            <h6>Nick Anton</h6>
            <span>13/04/26 at 04:32</span>
        </div>

    </div>

</div>

            </div>

        </div>
    `;

    const uploadCard = document
        .querySelector("#collaborationCardsRow .collaboration-upload-card")
        .closest(".col-lg-4");

    uploadCard.insertAdjacentHTML("beforebegin", newCard);
    closeNotePopup();
}

// <!-- this js for delete collaboration card -->

document.addEventListener("click", function (e) {
    if (e.target.closest(".remove-card")) {
        e.target.closest(".col-lg-4").remove();
    }
});

// this is for suggest story btn

$(document).ready(function () {
    // ==========================
    // OPEN SUGGEST STORY
    // ==========================
    $(".suggest-btn").on("click", function (e) {
        e.preventDefault();

        $("#storyCardsWrapper").hide();
        $("#suggestStoryWrapper").show();
        $("#textStoryWrapper").hide();
        $("#videoStoryWrapper").hide();

        $(".suggest-btn").addClass("active");
    });

    // ==========================
    // TEXT STORY
    // ==========================
    $("#textStoryBtn").on("click", function (e) {
        e.preventDefault();

        $("#suggestStoryWrapper").hide();
        $("#textStoryWrapper").show();
        $("#videoStoryWrapper").hide();
    });

    // ==========================
    // VIDEO STORY
    // ==========================
    $("#videoStoryBtn").on("click", function (e) {
        e.preventDefault();

        $("#suggestStoryWrapper").hide();
        $("#textStoryWrapper").hide();
        $("#videoStoryWrapper").show();
    });

    // ==========================
    // CLOSE
    // ==========================
    $(".ts-close-btn,.closeVideoStory").on("click", function (e) {
        e.preventDefault();

        $("#textStoryWrapper").hide();
        $("#videoStoryWrapper").hide();
        $("#suggestStoryWrapper").show();
    });

    // ==========================
    // TOOLBAR
    // ==========================
    $(".ts-toolbar button[data-command]").on("click", function (e) {
        e.preventDefault();

        let command = $(this).data("command");

        document.execCommand(command, false, null);

        updateToolbar();

        $(this).closest(".ts-editor").find(".ts-editor-area").focus();
    });

    // ==========================
    // ACTIVE BUTTON
    // ==========================
    $(".ts-editor-area").on("keyup mouseup focus", function () {
        updateToolbar();
    });

    function updateToolbar() {
        $(".ts-toolbar button[data-command]").each(function () {
            let cmd = $(this).data("command");

            if (document.queryCommandState(cmd)) {
                $(this).addClass("active-btn");
            } else {
                $(this).removeClass("active-btn");
            }
        });
    }

    // ==========================
    // CLEAR EDITOR
    // ==========================
    $("#clearEditor, #clearVideoEditor").on("click", function (e) {
        e.preventDefault();

        // Check karein button kahan click hua hai
        if ($(this).attr("id") === "clearEditor") {
            // Text Story Editor
            $("#storyEditor").html("").focus();
        } else {
            // Video Story Editor (Make sure your ID is "videoStoryEditor" with NO space)
            $("#videoStoryEditor").html("").focus();
        }

        updateToolbar(); // Toolbar state update karein
    });

    // ==========================
    // FILE NAME
    // ==========================
    $("#videoUpload").on("change", function () {
        if (this.files.length) {
            $("#videoFileName").text(this.files[0].name);
        } else {
            $("#videoFileName").text("No file chosen");
        }
    });

    // ==========================
    // SAVE TEXT STORY
    // ==========================
    $(".ts-save-btn").on("click", function (e) {
        e.preventDefault();

        let title = $(".ts-input").val();

        let description = $("#storyEditor").html();

        console.log(title);
        console.log(description);

        alert("Text Story Saved");
    });

    // ==========================
    // SAVE VIDEO STORY
    // ==========================
    $(".vs-save-btn").on("click", function (e) {
        e.preventDefault();

        let title = $(".vs-input").val();

        let description = $("#videoStoryEditor").html();

        console.log(title);
        console.log(description);

        alert("Video Story Saved");
    });
    // ==========================
    // OUTSIDE CLICK -> CLOSE ALL STORY WRAPPERS
    // ==========================
    $(document).on("click", function (e) {
        // Agar Suggest button ya wrappers ke andar click hua to kuch mat karo
        if (
            $(e.target).closest(".suggest-btn").length ||
            $(e.target).closest("#suggestStoryWrapper").length ||
            $(e.target).closest("#textStoryWrapper").length ||
            $(e.target).closest("#videoStoryWrapper").length
        ) {
            return;
        }

        // Agar koi bhi wrapper open hai to sab hide karo
        if (
            $("#suggestStoryWrapper").is(":visible") ||
            $("#textStoryWrapper").is(":visible") ||
            $("#videoStoryWrapper").is(":visible")
        ) {
            $("#suggestStoryWrapper").hide();
            $("#textStoryWrapper").hide();
            $("#videoStoryWrapper").hide();

            // Story cards wapas show
            $("#storyCardsWrapper").css("display", "flex");

            // Suggest button active remove
            $(".suggest-btn").removeClass("active");
        }
    });
    // Fullscreen icon change
    $("#fullScreenCardModal").on("shown.bs.modal", function () {
        $(".expand-content-icon")
            .removeClass("bi-arrows-fullscreen")
            .addClass("bi-fullscreen-exit");
    });

    $("#fullScreenCardModal").on("hidden.bs.modal", function () {
        $(".expand-content-icon")
            .removeClass("bi-fullscreen-exit")
            .addClass("bi-arrows-fullscreen");
    });

    // peer to peer
    $(document).on("click", ".peer-image,#hide_peer_request", function () {
        $("#peer-request-section").toggle();
    });
    $(document).on("click", ".peer-image-contest", function () {
        $("#peer-request-section-contest").toggle();
    });
    $(document).on("click", "#hide_peer_request", function () {
        $("#peer-request-section-contest").hide();
    });
});

// <!-- this script for story list  -->

$(document).ready(function () {
    $(".arrow-icon").click(function (e) {
        e.stopPropagation();

        const parent = $(this).closest(".story-item");

        parent.toggleClass("open");

        parent.find(".story-submenu").stop(true, true).slideToggle(250);
    });
});

/* ===========================================
   Conference Countdown Timer
=========================================== */

// Meeting End Date & Time
const targetDate = new Date("2026-03-19T18:25:00").getTime();

const day = document.getElementById("day");
const hour = document.getElementById("hour");
const minute = document.getElementById("minute");
const second = document.getElementById("second");

/* The countdown only exists on pages that render it. Without this guard
   updateTimer() threw on every other page and stopped the rest of this
   file from running. */
const hasTimer = day && hour && minute && second;

function updateTimer() {
    if (!hasTimer) return;

    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance <= 0) {
        day.innerHTML = "00";
        hour.innerHTML = "00";
        minute.innerHTML = "00";
        second.innerHTML = "00";

        clearInterval(timer);

        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
    );

    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    day.innerHTML = String(days).padStart(2, "0");
    hour.innerHTML = String(hours).padStart(2, "0");
    minute.innerHTML = String(minutes).padStart(2, "0");
    second.innerHTML = String(seconds).padStart(2, "0");
}

updateTimer();

// only tick when the countdown is actually on the page
const timer = hasTimer ? setInterval(updateTimer, 1000) : null;
