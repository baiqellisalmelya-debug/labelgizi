/* =========================================================
   GIZILABEL - APP.JS
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       ELEMENT
    ====================================================== */

    const nutritionForm = document.getElementById("nutrition-form");
    const printButton = document.getElementById("print-button");

    const quantityInput = document.getElementById("quantity");
    const deadlineInput = document.getElementById("deadline");

    const menuNameInput = document.getElementById("menu-name");
    const menuFoodsInput = document.getElementById("menu-foods");

    const energyInput = document.getElementById("energy");
    const proteinInput = document.getElementById("protein");
    const fatInput = document.getElementById("fat");
    const carbsInput = document.getElementById("carbs");
    const fiberInput = document.getElementById("fiber");

    const labelCount = document.getElementById("label-count");

    const labelMenuName = document.getElementById("label-menu-name");
    const labelFoods = document.getElementById("label-foods");

    const labelEnergy = document.getElementById("label-energy");
    const labelProtein = document.getElementById("label-protein");
    const labelFat = document.getElementById("label-fat");
    const labelCarbs = document.getElementById("label-carbs");
    const labelFiber = document.getElementById("label-fiber");

    const labelDeadline = document.getElementById("label-deadline");
    const labelPortion = document.getElementById("label-portion");

    const todayElement = document.getElementById("today");


    /* =====================================================
       TANGGAL HARI INI
    ====================================================== */

    function updateToday() {

        if (!todayElement) return;

        const now = new Date();

        const options = {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        };

        todayElement.textContent = now.toLocaleDateString(
            "id-ID",
            options
        );
    }

    updateToday();


    /* =====================================================
       DEFAULT BATAS WAKTU KONSUMSI
       
       Jika belum diisi, otomatis:
       waktu sekarang + 2 jam
    ====================================================== */

    function setDefaultDeadline() {

        if (!deadlineInput) return;

        if (deadlineInput.value !== "") return;

        const now = new Date();

        now.setHours(now.getHours() + 2);

        const year = now.getFullYear();

        const month = String(
            now.getMonth() + 1
        ).padStart(2, "0");

        const day = String(
            now.getDate()
        ).padStart(2, "0");

        const hours = String(
            now.getHours()
        ).padStart(2, "0");

        const minutes = String(
            now.getMinutes()
        ).padStart(2, "0");

        deadlineInput.value =
            `${year}-${month}-${day}T${hours}:${minutes}`;
    }

    setDefaultDeadline();


    /* =====================================================
       FORMAT TANGGAL
    ====================================================== */

    function formatDeadline(value) {

        if (!value) {
            return "—";
        }

        const date = new Date(value);

        if (Number.isNaN(date.getTime())) {
            return "—";
        }

        const datePart = date.toLocaleDateString(
            "id-ID",
            {
                day: "2-digit",
                month: "2-digit",
                year: "numeric"
            }
        );

        const timePart = date.toLocaleTimeString(
            "id-ID",
            {
                hour: "2-digit",
                minute: "2-digit",
                hour12: false
            }
        );

        return `${datePart} • ${timePart}`;
    }


    /* =====================================================
       FORMAT ANGKA
    ====================================================== */

    function cleanNumber(value) {

        if (value === "" || value === null || value === undefined) {
            return "0";
        }

        const number = Number(value);

        if (Number.isNaN(number)) {
            return "0";
        }

        return number.toString();
    }


    /* =====================================================
       UPDATE JUMLAH LABEL
    ====================================================== */

    function updateLabelCount() {

        let quantity = parseInt(
            quantityInput.value,
            10
        );

        if (Number.isNaN(quantity) || quantity < 1) {
            quantity = 1;
        }

        quantityInput.value = quantity;

        if (labelCount) {

            labelCount.textContent =
                quantity === 1
                    ? "1 label"
                    : `${quantity} label`;
        }
    }


    /* =====================================================
       UPDATE PREVIEW
    ====================================================== */

    function updatePreview() {

        /* -----------------------------
           MENU
        ----------------------------- */

        if (labelMenuName) {

            const menuName =
                menuNameInput.value.trim();

            labelMenuName.textContent =
                menuName || "Nama Menu";
        }


        /* -----------------------------
           ISI MENU
        ----------------------------- */

        if (labelFoods) {

            const foods =
                menuFoodsInput.value.trim();

            labelFoods.textContent =
                foods || "—";
        }


        /* -----------------------------
           NILAI GIZI
        ----------------------------- */

        if (labelEnergy) {

            labelEnergy.innerHTML =
                `${cleanNumber(energyInput.value)}
                <small>kkal</small>`;
        }


        if (labelProtein) {

            labelProtein.innerHTML =
                `${cleanNumber(proteinInput.value)}
                <small>g</small>`;
        }


        if (labelFat) {

            labelFat.innerHTML =
                `${cleanNumber(fatInput.value)}
                <small>g</small>`;
        }


        if (labelCarbs) {

            labelCarbs.innerHTML =
                `${cleanNumber(carbsInput.value)}
                <small>g</small>`;
        }


        if (labelFiber) {

            labelFiber.innerHTML =
                `${cleanNumber(fiberInput.value)}
                <small>g</small>`;
        }


        /* -----------------------------
           BATAS WAKTU KONSUMSI
        ----------------------------- */

        if (labelDeadline) {

            labelDeadline.textContent =
                formatDeadline(
                    deadlineInput.value
                );
        }


        /* -----------------------------
           JUMLAH LABEL
        ----------------------------- */

        updateLabelCount();


        /* -----------------------------
           UKURAN PORSI
        ----------------------------- */

        const selectedPortion =
            document.querySelector(
                'input[name="portion"]:checked'
            );

        if (
            selectedPortion &&
            labelPortion
        ) {

            labelPortion.textContent =
                selectedPortion.value;
        }
    }


    /* =====================================================
       SUBMIT FORM
    ====================================================== */

    if (nutritionForm) {

        nutritionForm.addEventListener(
            "submit",
            (event) => {

                event.preventDefault();

                updatePreview();
            }
        );
    }


    /* =====================================================
       JUMLAH LABEL
       
       Bisa langsung diubah tanpa harus klik
       "Perbarui Pratinjau".
    ====================================================== */

    if (quantityInput) {

        quantityInput.addEventListener(
            "input",
            updateLabelCount
        );

        quantityInput.addEventListener(
            "change",
            updateLabelCount
        );
    }


    /* =====================================================
       BATAS WAKTU KONSUMSI
       
       Preview langsung berubah ketika tanggal
       atau jam diganti.
    ====================================================== */

    if (deadlineInput) {

        deadlineInput.addEventListener(
            "input",
            updatePreview
        );

        deadlineInput.addEventListener(
            "change",
            updatePreview
        );
    }


    /* =====================================================
       INPUT LAIN
       
       Preview langsung diperbarui.
    ====================================================== */

    const liveInputs = [
        menuNameInput,
        menuFoodsInput,
        energyInput,
        proteinInput,
        fatInput,
        carbsInput,
        fiberInput
    ];

    liveInputs.forEach((input) => {

        if (!input) return;

        input.addEventListener(
            "input",
            updatePreview
        );
    });


    /* =====================================================
       PILIHAN PORSI
    ====================================================== */

    const portionInputs =
        document.querySelectorAll(
            'input[name="portion"]'
        );

    portionInputs.forEach((input) => {

        input.addEventListener(
            "change",
            updatePreview
        );
    });


    /* =====================================================
       CETAK LABEL
    ====================================================== */

    if (printButton) {

        printButton.addEventListener(
            "click",
            () => {

                let quantity =
                    parseInt(
                        quantityInput.value,
                        10
                    );

                if (
                    Number.isNaN(quantity) ||
                    quantity < 1
                ) {
                    quantity = 1;
                }

                quantityInput.value = quantity;

                updatePreview();

                /*
                 * Simpan jumlah label ke atribut.
                 * CSS print akan membuat label sesuai
                 * jumlah yang dipilih.
                 */

                const labelStage =
                    document.querySelector(
                        ".label-stage"
                    );

                if (!labelStage) {
                    window.print();
                    return;
                }

                /* Hapus salinan sebelumnya */
                const oldCopies =
                    labelStage.querySelectorAll(
                        ".print-copy"
                    );

                oldCopies.forEach(
                    (copy) => copy.remove()
                );


                /*
                 * Label asli dijadikan template.
                 */
                const originalLabel =
                    document.getElementById(
                        "label-preview"
                    );


                /*
                 * Buat salinan sesuai jumlah.
                 */
                for (
                    let i = 1;
                    i < quantity;
                    i++
                ) {

                    const copy =
                        originalLabel.cloneNode(true);

                    copy.removeAttribute("id");

                    copy.classList.add(
                        "print-copy"
                    );

                    labelStage.appendChild(copy);
                }


                /* Cetak */
                window.print();


                /*
                 * Setelah selesai cetak,
                 * hapus salinan.
                 */
                setTimeout(() => {

                    const copies =
                        labelStage.querySelectorAll(
                            ".print-copy"
                        );

                    copies.forEach(
                        (copy) => copy.remove()
                    );

                }, 1000);
            }
        );
    }


    /* =====================================================
       LOGIN DEMO
    ====================================================== */

    const loginForm =
        document.getElementById(
            "login-form"
        );

    const loginPage =
        document.getElementById(
            "login-page"
        );

    const appPage =
        document.getElementById(
            "app-page"
        );


    if (loginForm) {

        loginForm.addEventListener(
            "submit",
            (event) => {

                event.preventDefault();

                if (loginPage) {
                    loginPage.style.display =
                        "none";
                }

                if (appPage) {
                    appPage.style.display =
                        "flex";
                }
            }
        );
    }


    /* =====================================================
       TOGGLE PASSWORD
    ====================================================== */

    const togglePassword =
        document.getElementById(
            "toggle-password"
        );

    const password =
        document.getElementById(
            "password"
        );


    if (
        togglePassword &&
        password
    ) {

        togglePassword.addEventListener(
            "click",
            () => {

                if (
                    password.type ===
                    "password"
                ) {

                    password.type =
                        "text";

                    togglePassword.textContent =
                        "◉";

                } else {

                    password.type =
                        "password";

                    togglePassword.textContent =
                        "◉";
                }
            }
        );
    }


    /* =====================================================
       INITIAL PREVIEW
    ====================================================== */

    updatePreview();

});
