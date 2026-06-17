document.addEventListener("DOMContentLoaded", () => {
    
   // ======================================================================
    // 📂 CUSTOM DATABASE CONFIGURATION
    // ======================================================================
   const myDatabase = {
    "Cyber Security": [
        {
            moduleName: "Modules 1 to 3",
            items: [
                { title: "Modules 1-3: Fundamentals", url: "https://drive.google.com/file/d/1pOrJYchrfzvXnpIohBlU6ngPpX-DwbMA/preview" },
                { title: "Modules 1-2: Advanced Basics", url: "https://drive.google.com/file/d/158aRceSMFE4hddfi7IzQszRZQXBfPaN9/preview" }
            ]
        },
        {
            moduleName: "Modules 3 & 4 | Security Models",
            items: [
                { title: "Modules 3 & 4: Core Concepts", url: "https://drive.google.com/file/d/1K1PmRh_UjC5yc9lxiUMfD9WzESisI_Zo/preview" },
                { title: "Classic Security Models", url: "https://drive.google.com/file/d/1TdMOaqRlIHfTB3P_ksDh3f2bMrMcS566/preview" }
            ]
        },
        {
            moduleName: "Module 6 | 9 ",
            items: [
                { title: "Module 6: Information Security", url: "https://drive.google.com/file/d/1vLadCwxMzDKFmhWAcGvefVJjarABNDE5/preview" },
                { title: "Module 9: Cyber Crime", url: "https://drive.google.com/file/d/1CecLryUeNWAgDZg6eIckbtxWTQ8QtKG3/preview" }
            ]
        },
        {
            moduleName: "Modules 8 | 10 | 11 ",
            items: [
                { title: "Module 8: Virtual Currency", url: "https://drive.google.com/file/d/1nNzTdk5zIyDlswmQOLgw85QCAoQ_-bnW/preview" },
                { title: "Module 10: Digital Forensics", url: "https://drive.google.com/file/d/1IJ3Rv6MQUPKpn4vqqQbgx3dfbzvRYvk3/preview" },
                { title: "Module 11: Cyber Law", url: "https://drive.google.com/file/d/1MXT0zB3KUyWJkJicaQ84FsG8G4zW64wU/preview" }
            ]
        }
    ],
    "Operating System": [
        {
            moduleName: "Modules 1 & 2: Intro & Processes",
            items: [
                { title: "Module 1: Introduction", url: "https://drive.google.com/file/d/17jrqBEFf7BKvoLRywVzRar_gBB9pRcXx/preview" },
                { title: "Module 2: Deadlock", url: "https://drive.google.com/file/d/1WOMpnAK-iIoDdi_kcIWkq5KvNrJo7-0O/preview" },
                { title: "Module 2: OS Process", url: "https://drive.google.com/file/d/1dxVCaEW-6kPQ1-vDdpQbctmpCU0m4PPl/preview" }
            ]
        },
        {
            moduleName: "Module 3: Memory Management",
            items: [
                { title: "Memory Management Concepts", url: "https://drive.google.com/file/d/1cSJXKNoCQtLBF4yA9MpbkUSBkarOZzUE/preview" },
                { title: "MMU (Memory Management Unit)", url: "https://drive.google.com/file/d/1mYbQye_BoifI6Mlbm34xBB3XUlDq5IxY/preview" }
            ]
        },
        {
            moduleName: "Modules 4 & 5: Files, I/O & Security",
            items: [
                { title: "Module 4: File Management", url: "https://drive.google.com/file/d/1BE3Xe1SXNXJU-YsnzOTUAa9hyJsP41_g/preview" },
                { title: "Module 4: Input Output Management", url: "https://drive.google.com/file/d/1eev3Z8YHBjsQSHZHcJ2YsmUVX5Xvn3Qx/preview" },
                { title: "Module 5: Security and Protection", url: "https://drive.google.com/file/d/1_dNdTvPyRox_bXMT_sElxXUvHa0wuNaI/preview" }
            ]
        }
    ],
    "Java ": [
        {
            moduleName: "Core Java Materials",
            items: [
                { title: "All Java Modules", url: "https://drive.google.com/file/d/1qb6WD5tntMwTFfUPnSAsU32kBMiWPKyR/preview" },
                { title: "AWT Links & Concepts", url: "https://drive.google.com/file/d/1Z95T91d86ZoSXEeICWbEE-0ljLUk1xjI/preview" }
            ]
        },
        {
            moduleName: "Modules 4 & 5: OOPs, Memory & Arrays",
            items: [
                { title: "Module 4: Finalize & Garbage Collection", url: "https://drive.google.com/file/d/1JpWiVnmGpYRNBI0pjsls44KCt-wu0zfh/preview" },
                { title: "Module 5: Inheritance", url: "https://drive.google.com/file/d/1PT0vo_bAmaj3rcxjX45LXW9Nag9BY5yn/preview" },
                { title: "Interfaces & Abstract Classes", url: "https://drive.google.com/file/d/16CS52HxA4-ibqSKFCM3XcwS9v6cHeetF/preview" },
                { title: "Java Arrays", url: "https://drive.google.com/file/d/1O5btsNESmJfcHeGxK9CvzDH88QLYc7vn/preview" }
            ]
        }
    ],
    "Data Structure": [
        {
            moduleName: "Reference Books & Exam Prep",
            items: [
                { title: "Introduction to DSA in Python", url: "https://drive.google.com/file/d/1_JA_vJgz6JW7HzCF_YQN-nY04Paaxacv/preview" },
                { title: "Data Structures Book 1", url: "https://drive.google.com/file/d/1ugIbEUzE8TPed6n_szSPVAuzffqyUUwq/preview" },
                { title: "Data Structures Book 2", url: "https://drive.google.com/file/d/18m5VSnuP6iIxAfdsf94zTq13C3dxeV_P/preview" },
                { title: "CA3 Exam Suggestions", url: "https://drive.google.com/file/d/1CaOb2jJT-uUgHi0mzF5sFe1MBQkKPkLF/preview" }
            ]
        },
        {
            moduleName: "Linked Lists",
            items: [
                { title: "Linked List - Part 1", url: "https://drive.google.com/file/d/1NT42MJQ0T5FCfXPJtXXuo2ShFyxPYJxQ/preview" },
                { title: "Linked List - Part 2", url: "https://drive.google.com/file/d/1a0nhvJj-cUoe2nOqeJwm2G8fMYoBHWmJ/preview" },
                { title: "Circular Linked List", url: "https://drive.google.com/file/d/1B8zcrrxO8BUtO5FBeRMCxaJnxuGSTJ1S/preview" },
                { title: "Double Linked List", url: "https://drive.google.com/file/d/1pcee5IROmRhSPQdMtNlpi_dd2KhqTdlO/preview" }
            ]
        },
        {
            moduleName: "Stacks & Queues",
            items: [
                { title: "Stack Basics", url: "https://drive.google.com/file/d/1c63XtXkJsfVg-GSwE2vsuFBCjVXhLork/preview" },
                { title: "Stack In-Depth Details", url: "https://drive.google.com/file/d/18gpvammpstc1AMP5r9Dg7feCE3gdxPdu/preview" },
                { title: "Stack Applications", url: "https://drive.google.com/file/d/1kd7yef7rqWFIgAqMrK-xg18v8hpjPLo_/preview" },
                { title: "Queue Basics", url: "https://drive.google.com/file/d/1FN1zbHa03rTcbjEtgNwBOaqF24-yUbyW/preview" },
                { title: "Circular Queue", url: "https://drive.google.com/file/d/1nCO0IE9bNSCwYJRnNW-NpEtb4Qs4vwPI/preview" },
                { title: "Priority Queue", url: "https://drive.google.com/file/d/13K-5xndVPzv4K-jwOooyhYrAC569wuCd/preview" }
            ]
        },
        {
            moduleName: "Algorithms, Sorting & Searching",
            items: [
                { title: "Introduction to Algorithms", url: "https://drive.google.com/file/d/12IvfcE1WkPiJGJjyY6qHx7O6uioj4E4U/preview" },
                { title: "Searching Algorithms", url: "https://drive.google.com/file/d/13Lx0bwmLZxlSyNpybite1Qa9uykSu3s4/preview" },
                { title: "Merge Sort", url: "https://drive.google.com/file/d/12fDmJM_tuv715UMREv6P_jD13l5IQj9L/preview" },
                { title: "Quick Sort", url: "https://drive.google.com/file/d/1UbsOj0ylrs7QJ99dKVICWP8H_lsyc42j/preview" },
                { title: "Hashing Concepts", url: "https://drive.google.com/file/d/1we1OB-HW6eh4d2GX7XuPv7Ays8Ps8Kax/preview" }
            ]
        },
        {
            moduleName: "Trees, Graphs & Heaps",
            items: [
                { title: "Tree Architecture - Part 1", url: "https://drive.google.com/file/d/1zx3YsjLPD-iZkMJvRonETYf-VmghWn6F/preview" },
                { title: "Tree Architecture - Part 2", url: "https://drive.google.com/file/d/1dLycLqi2EUmUxFDQnrgGH2Ivb9BULLjT/preview" },
                { title: "Graph & Tree Combinations", url: "https://drive.google.com/file/d/1cGq8O1l1Ep3_yb_P_bB8Y4q7sPybaQ2n/preview" },
                { title: "Heap Data Structure", url: "https://drive.google.com/file/d/1LrGCcgKY1semJJ7PGbzKKmBnuM549EAd/preview" }
            ]
        }
    ],
    "Networking ": [
        {
            moduleName: "Physical Layer & Media",
            items: [
                { title: "Transmission Media", url: "https://drive.google.com/file/d/1Nh9vADxrmBvAsIFa2JNfuEfUn4PCil5B/preview" }
            ]
        }
    ]
};
    let currentSubject = Object.keys(myDatabase)[0];
    let allCurrentNotes = [];
    let currentActivePdfLink = "";

    // --- CRASH-PROOF INITIALIZATION ---
    function init() {
        try {
            safeInitVisitorCounter();
            safeSetupThemeEngine();
            renderSubjectsNav();
            loadSubject(currentSubject);
            setupUIEventHandlers();
        } catch (error) {
            console.error("Critical Boot Error:", error);
            const titleEl = document.getElementById("mainContentTitle");
            if (titleEl) {
                titleEl.innerHTML = `<span class="text-danger">Error Loading Notes. Refresh the page.</span>`;
            }
        }
    }

    // --- SAFELY ACCESS LOCAL STORAGE ---
    function safeInitVisitorCounter() {
        const countDisplay = document.getElementById("visitorCount");
        if (!countDisplay) return;

        try {
            let count = localStorage.getItem("nms_visits");
            if (!count) count = 1450 + Math.floor(Math.random() * 50);
            count = parseInt(count) + 1;
            localStorage.setItem("nms_visits", count);
            countDisplay.innerText = count.toLocaleString();
        } catch (e) {
            // Fails gracefully if running from a local file folder
            countDisplay.innerText = "1,452"; 
        }
    }

    function safeSetupThemeEngine() {
        const themeToggle = document.getElementById("themeToggle");
        const body = document.body;
        
        try {
            if (localStorage.getItem('nms_theme') === 'dark') body.setAttribute('data-theme', 'dark');
        } catch (e) {
            // Ignore if local storage is blocked
        }
        
        if (themeToggle) {
            themeToggle.addEventListener("click", () => {
                const isDark = body.getAttribute('data-theme') === 'dark';
                if (isDark) {
                    body.removeAttribute('data-theme');
                    try { localStorage.setItem('nms_theme', 'light'); } catch(e){}
                } else {
                    body.setAttribute('data-theme', 'dark');
                    try { localStorage.setItem('nms_theme', 'dark'); } catch(e){}
                }
            });
        }
    }

    // --- RENDER HORIZONTAL NAV ---
    function renderSubjectsNav() {
        const navList = document.getElementById("subjectNavList");
        if (!navList) return;
        
        navList.innerHTML = "";
        Object.keys(myDatabase).forEach(subject => {
            const li = document.createElement("li");
            li.className = "nav-item";
            li.innerHTML = `<a class="nav-link ${subject === currentSubject ? 'active' : ''}" href="#">${subject}</a>`;
            li.addEventListener("click", (e) => {
                e.preventDefault();
                document.querySelectorAll('.scroller-viewport .nav-link').forEach(el => el.classList.remove('active'));
                e.target.classList.add('active');
                loadSubject(subject);
            });
            navList.appendChild(li);
        });
    }

    // --- LOAD SIDEBAR ACCORDION ---
    function loadSubject(subject) {
        currentSubject = subject;
        
        const titleEl = document.getElementById("mainContentTitle");
        if (titleEl) titleEl.innerText = `${subject} Curriculum`;
        
        const moduleAccordion = document.getElementById("moduleAccordion");
        if (!moduleAccordion) return;
        
        moduleAccordion.innerHTML = "";
        allCurrentNotes = [];

        myDatabase[subject].forEach((mod, index) => {
            allCurrentNotes.push(...mod.items);
            let itemsHtml = mod.items.map(item => `
                <div class="submodule-link" onclick="launchPdfWorkspace('${item.url}', '${item.title}')">
                    <i class="bi bi-filetype-pdf text-danger fs-5"></i> <span>${item.title}</span>
                </div>
            `).join('');

            moduleAccordion.innerHTML += `
                <div class="accordion-item">
                    <h2 class="accordion-header">
                        <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapse${index}">
                            ${mod.moduleName}
                        </button>
                    </h2>
                    <div id="collapse${index}" class="accordion-collapse collapse show">
                        <div class="accordion-body p-2">${itemsHtml}</div>
                    </div>
                </div>`;
        });
        renderGrid(allCurrentNotes);
    }

    // --- RENDER MAIN GRID ---
    function renderGrid(notesArray) {
        const grid = document.getElementById("notesGrid");
        if (!grid) return;
        
        grid.innerHTML = notesArray.map(note => `
            <div class="modern-card">
                <div class="pdf-preview-box"><iframe src="${note.url}" loading="lazy"></iframe></div>
                <div class="p-3">
                    <h5 class="fw-bold fs-6 text-truncate mb-3" title="${note.title}">${note.title}</h5>
                    <button class="modern-btn" onclick="launchPdfWorkspace('${note.url}', '${note.title}')">
                       <i class="bi bi-book me-1"></i> Read Document
                    </button>
                </div>
            </div>
        `).join('');
    }

    // --- PDF VIEWER LAUNCHER ---
    window.launchPdfWorkspace = function(link, title) {
        currentActivePdfLink = link;
        const titleEl = document.getElementById("internalPdfModalLabel");
        const iframeEl = document.getElementById("modalPdfIframe");
        
        if (titleEl) titleEl.innerText = title;
        if (iframeEl) iframeEl.src = link;
        
        try {
            const pdfModal = new bootstrap.Modal(document.getElementById('internalPdfModal'));
            pdfModal.show();
        } catch (e) {
            console.error("Bootstrap Modal Error:", e);
        }
    };

    // --- EVENT HANDLERS (Using Optional Chaining ?.) ---
    function setupUIEventHandlers() {
        
        // Desktop Sidebar Toggle
        document.getElementById("desktopSidebarToggle")?.addEventListener("click", () => {
            const sidebar = document.getElementById("sidebarMenu");
            const workspace = document.getElementById("mainWorkspaceCol");
            
            if (sidebar && workspace) {
                sidebar.classList.toggle("desktop-sidebar-hidden");
                if (sidebar.classList.contains("desktop-sidebar-hidden")) {
                    workspace.classList.remove("col-lg-9", "col-xl-10");
                    workspace.classList.add("col-12");
                } else {
                    workspace.classList.remove("col-12");
                    workspace.classList.add("col-lg-9", "col-xl-10");
                }
            }
        });

        // Mobile Sidebar Close Button
        document.getElementById("mobileSidebarCloseBtn")?.addEventListener("click", () => {
            try {
                const offcanvasEl = document.getElementById('sidebarMenu');
                const offcanvasInstance = bootstrap.Offcanvas.getInstance(offcanvasEl) || new bootstrap.Offcanvas(offcanvasEl);
                offcanvasInstance.hide();
            } catch(e) {}
        });

        // Download PDF Action
        document.getElementById("btnDownloadPdf")?.addEventListener("click", () => {
            if(currentActivePdfLink) {
                window.open(currentActivePdfLink.replace("/preview", "/view"), '_blank');
            }
        });

        // Horizontal Nav Arrows
        const scroller = document.querySelector(".scroller-viewport");
        if (scroller) {
            document.getElementById("scrollLeftBtn")?.addEventListener("click", () => {
                scroller.scrollBy({ left: -150, behavior: 'smooth' });
            });
            document.getElementById("scrollRightBtn")?.addEventListener("click", () => {
                scroller.scrollBy({ left: 150, behavior: 'smooth' });
            });
        }
        
        // Clean up iframe on modal close
        document.getElementById('internalPdfModal')?.addEventListener('hidden.bs.modal', () => {
            const iframe = document.getElementById("modalPdfIframe");
            if (iframe) iframe.src = "";
        });
    }

    // START THE APP
    init();
});