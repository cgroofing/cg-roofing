
    (function () {
        "use strict";

        /* ---------------- Data ---------------- */
        var SYSTEMS = [
            {
                name: "Standing-Seam Metal",
                segs: ["home", "commercial"],
                hot: "home",
                desc: "Lasts for decades, shrugs off coastal weather, and looks sharp doing it.",
                best: "Custom homes · coastal properties",
            },
            {
                name: "Tile",
                segs: ["home"],
                hot: "home",
                desc: "Clay and concrete tile that shrug off Florida heat and heavy rain.",
                best: "Mediterranean & coastal homes",
            },
            {
                name: "Slate",
                segs: ["home"],
                hot: "home",
                desc: "Natural stone roofing with a life span measured in generations.",
                best: "Historic & high-end custom homes",
            },
            {
                name: "GAF Timberline Solar™",
                segs: ["home", "commercial"],
                hot: "home",
                desc: "Solar shingles installed with the roof, under one warranty.",
                best: "New roofs that pay you back",
            },
            {
                name: "Asphalt Shingle",
                segs: ["home"],
                hot: null,
                desc: "Durable, affordable, and available in many architectural styles.",
                best: "Most homes · best value per square",
            },
            {
                name: "Composite",
                segs: ["home"],
                hot: null,
                desc: "The look of slate or shake without the upkeep.",
                best: "Slate or shake look, lower upkeep",
            },
            {
                name: "Wood Shake",
                segs: ["home"],
                hot: null,
                desc: "Enduring, natural, and unmistakably rustic in character.",
                best: "Rustic & craftsman homes",
            },
            {
                name: "Single-Ply (TPO)",
                segs: ["commercial"],
                hot: "commercial",
                desc: "Tough, lightweight membrane built for big low-slope roofs.",
                best: "Warehouses · retail · offices",
            },
            {
                name: "Modified Bitumen",
                segs: ["commercial"],
                hot: null,
                desc: "Tear-resistant, waterproof, and proven on low-slope commercial roofs.",
                best: "Low-slope commercial roofs",
            },
            {
                name: "Rubber (EPDM)",
                segs: ["commercial"],
                hot: null,
                desc: "Waterproof by design, with decades of flat-roof track record.",
                best: "Flat & low-slope roofs",
            },
            {
                name: "Roof Coatings",
                segs: ["commercial", "home"],
                hot: "commercial",
                desc: "Adds years of warranted life to the roof you already own.",
                best: "Restoration · extending a sound roof",
            },
        ];

        var PROJECTS = [];
        for (var i = 1; i <= 12; i++) {
            var n = (i < 10 ? "0" : "") + i;
            PROJECTS.push({
                src:
                    "/cg-roofing/images/roofing-portfolio-" +
                    n +
                    ".jpg",
                cap: "CG Roofing project in Jacksonville and Northeast Florida",
            });
        }

        /* ---------------- Segment state ---------------- */
        var segment = "home";
        var heroCopy = {
            home: {
                h1: "A custom roof for a custom home",
                sub: "Book your free inspection today.",
                primary: "Get my free inspection",
            },
            commercial: {
                h1: "We find roof problems before your tenants do",
                sub: "Book your free inspection today.",
                primary: "Request a property inspection",
            },
        };
        var systemsCopy = {
            home: {
                h2: "Start with the material",
                lede: "Every system we install, matched to your home and your budget.",
            },
            commercial: {
                h2: "Start with the problem",
                lede: "Every system we install, matched to your building and your budget.",
            },
            all: {
                h2: "More options than most roofers offer",
                lede: "Every system we install, for homes and commercial buildings alike.",
            },
        };

        var $ = function (s, c) {
            return (c || document).querySelector(s);
        };
        var $$ = function (s, c) {
            return Array.prototype.slice.call((c || document).querySelectorAll(s));
        };
        var cgrRoot = document.querySelector(".cgr-page");

        /* ---------------- Systems grid ---------------- */
        function sysIcon(inner) {
            return (
                '<svg class="cgr-sys-icon" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
                inner +
                "</svg>"
            );
        }
        var SYS_ICONS = {
            "Standing-Seam Metal": sysIcon(
                '<path d="M3 10.5 L12 4 L21 10.5"/><path d="M7.3 7.7v11.8"/><path d="M12 4.7v14.8"/><path d="M16.7 7.7v11.8"/>'
            ),
            Tile: sysIcon(
                '<path d="M3 9.5a3 3 0 0 1 6 0 3 3 0 0 1 6 0 3 3 0 0 1 6 0"/><path d="M3 16.5a3 3 0 0 1 6 0 3 3 0 0 1 6 0 3 3 0 0 1 6 0"/>'
            ),
            Slate: sysIcon(
                '<path d="M3.5 4.2h17v7.3h-5.4v-.6H9.2v.8H3.5z"/><path d="M3.5 11.7h5.7v-.8h5.9v.6h5.4v7.7l-2.7.3-2.8-.5-2.7.6-3-.5-2.8.6-2.9-.5z"/><path d="M9.2 4.2v6.7M15.1 4.2v6.8M6.4 11.7v7.5M12.4 11.5v7.7M17.9 11.5v7.4"/>'
            ),
            "GAF Timberline Solar™": sysIcon(
                '<rect x="3" y="10" width="12.5" height="10"/><path d="M3 15h12.5"/><path d="M9.25 10v10"/><circle cx="18.2" cy="6.2" r="2"/><path d="M18.2 2.8v.9"/><path d="M20.7 6.2h.9"/><path d="M19.7 4.7l.7-.7"/><path d="M16.7 4.7l-.7-.7"/>'
            ),
            "Asphalt Shingle": sysIcon(
                '<rect x="3" y="5.5" width="18" height="12"/><path d="M3 11.5h18"/><path d="M9 5.5v6M15 5.5v6M6 11.5v6M12 11.5v6M18 11.5v6"/>'
            ),
            Composite: sysIcon(
                '<path d="M3 5.5h18"/><path d="M3 5.5a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M3 12a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M3 18.5a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/>'
            ),
            "Wood Shake": sysIcon(
                '<path d="M3.5 4h17v6.6l-2.9.5-2.8-.6-2.8.5-3-.4-2.7.5-2.8-.3z"/><path d="M3.5 10.8l2.8.3 2.7-.5 3 .4 2.8-.5 2.8.6 2.9-.5v8.5l-3 .5-2.6-.7-3 .6-2.9-.5-2.7.6-2.8-.4z"/><path d="M9.1 4v6.7M14.9 4v6.4M6.6 11.1v8M12.1 11v8.2M17.5 11.1v8"/><path d="M6.3 5.6v2.6M11.9 5.4v2.9M17.7 5.7v2.4M9.4 13.2v2.6M14.8 13.4v2.3"/>'
            ),
            "Single-Ply (TPO)": sysIcon('<rect x="3" y="8" width="18" height="9"/><path d="M9 8v9M15 8v9"/>'),
            "Modified Bitumen": sysIcon(
                '<circle cx="7" cy="10.5" r="4.5"/><circle cx="7" cy="10.5" r="1.7"/><path d="M11 12.3h9.5"/><path d="M7 15h13.5"/><path d="M20.5 12.3V15"/>'
            ),
            "Rubber (EPDM)": sysIcon(
                '<rect x="3.5" y="7" width="17" height="10"/><path d="M20.5 7.2c-3.4.1-5 1.5-4.6 3.9.3 1.8 2.1 2.3 3.2 1.3.9-.8.5-2.2-.7-2.3"/>'
            ),
            "Roof Coatings": sysIcon(
                '<rect x="3.5" y="4.5" width="11" height="4.6" rx="1.2"/><path d="M14.5 6.8h3.7v4.7"/><path d="M18.2 11.5v5"/><path d="M3 20.5h18"/>'
            ),
        };
        var sysGrid = $("#cgr-sysGrid");
        SYSTEMS.forEach(function (sys) {
            var card = document.createElement("article");
            card.className = "cgr-sys-card";
            card.setAttribute("data-system", sys.name);
            card.setAttribute("data-segs", sys.segs.join(" "));
            card.setAttribute("role", "button");
            card.setAttribute("tabindex", "0");
            card.setAttribute("aria-label", "Ask about " + sys.name);
            card.innerHTML =
                (SYS_ICONS[sys.name] || "") +
                "<h3></h3>" +
                "<p></p>" +
                '<div class="cgr-sys-best"><span>Best for</span></div>';
            card.querySelector("h3").textContent = sys.name;
            card.querySelector("p").textContent = sys.desc;
            card.querySelector(".cgr-sys-best").appendChild(document.createTextNode(sys.best));
            card.addEventListener("click", function () {
                askAbout(sys);
            });
            card.addEventListener("keydown", function (e) {
                if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") {
                    e.preventDefault();
                    askAbout(sys);
                }
            });
            sysGrid.appendChild(card);
        });

        var sysFilter = "home";
        function applySysFilter() {
            var shown = 0;
            $$(".cgr-sys-card", sysGrid).forEach(function (card) {
                var match = sysFilter === "all" || card.getAttribute("data-segs").indexOf(sysFilter) !== -1;
                card.classList.toggle("cgr-hide", !match);
                if (match) shown++;
            });
            $$("[data-filter]").forEach(function (chip) {
                chip.setAttribute("aria-pressed", chip.getAttribute("data-filter") === sysFilter ? "true" : "false");
            });
            $("#cgr-sysCount").textContent = "Showing " + shown + " of " + SYSTEMS.length + " systems";
            var copy = systemsCopy[sysFilter];
            $("#cgr-systemsH2").textContent = copy.h2;
            $("#cgr-systemsLede").textContent = copy.lede;
        }
        $$("[data-filter]").forEach(function (chip) {
            chip.addEventListener("click", function () {
                sysFilter = chip.getAttribute("data-filter");
                applySysFilter();
            });
        });

        function askAbout(sys) {
            var targetSeg = sys.segs.indexOf(segment) !== -1 ? segment : sys.segs[0];
            setSegment(targetSeg);
            if (targetSeg === "home") {
                var map = {
                    "Standing-Seam Metal": "Standing-seam metal",
                    Tile: "Tile",
                    Slate: "Slate",
                    "GAF Timberline Solar™": "Solar (GAF Timberline Solar)",
                    "Asphalt Shingle": "Asphalt shingle",
                    Composite: "Composite",
                    "Wood Shake": "Wood shake",
                    "Roof Coatings": "",
                };
                var val = map[sys.name];
                if (val !== undefined && val !== "") $("#cgr-fInterest").value = val;
                if (sys.name === "Roof Coatings")
                    $("#cgr-fNotes").value = "I'm interested in a roof coating for my home.";
            } else {
                var nmap = {
                    "Roof Coatings": "Coating / restoration",
                    "Single-Ply (TPO)": "Full replacement",
                    "Modified Bitumen": "Full replacement",
                    "Rubber (EPDM)": "Full replacement",
                    "GAF Timberline Solar™": "Inspection & photo report",
                    "Standing-Seam Metal": "Full replacement",
                };
                if (nmap[sys.name]) $("#cgr-fNeed").value = nmap[sys.name];
            }
            document.getElementById("cgr-estimate").scrollIntoView({ behavior: "smooth" });
        }

        /* ---------------- Portfolio + lightbox ---------------- */
        var workGrid = $("#cgr-workGrid");
        var INITIAL_SHOW = 8,
            expanded = false;
        PROJECTS.forEach(function (p, idx) {
            var b = document.createElement("button");
            b.type = "button";
            b.className = "cgr-work-item";
            b.setAttribute("aria-label", "View project photo " + (idx + 1) + " larger");
            if (idx >= INITIAL_SHOW) b.style.display = "none";
            b.innerHTML =
                '<img src="' + p.src + '" alt="Completed CG Roofing project in Northeast Florida" loading="lazy" />';
            b.addEventListener("click", function () {
                openLB(idx);
            });
            workGrid.appendChild(b);
        });
        var workMore = $("#cgr-workMore");
        workMore.addEventListener("click", function () {
            expanded = !expanded;
            $$(".cgr-work-item", workGrid).forEach(function (item, idx) {
                item.style.display = !expanded && idx >= INITIAL_SHOW ? "none" : "";
            });
            workMore.textContent = expanded ? "Show fewer projects" : "Show all 12 projects";
        });

        var lb = $("#cgr-lightbox"),
            lbImg = $("#cgr-lbImg"),
            lbCap = $("#cgr-lbCap"),
            lbIdx = 0;
        function openLB(i) {
            lbIdx = i;
            lbImg.src = PROJECTS[i].src;
            lbImg.alt = "Completed CG Roofing project in Northeast Florida, photo " + (i + 1) + " of 12";
            lbCap.textContent = PROJECTS[i].cap + " · " + (i + 1) + " of 12";
            lb.classList.add("cgr-open");
            document.body.style.overflow = "hidden";
            $("#cgr-lbClose").focus();
        }
        function closeLB() {
            lb.classList.remove("cgr-open");
            document.body.style.overflow = "";
        }
        function stepLB(d) {
            openLB((lbIdx + d + PROJECTS.length) % PROJECTS.length);
        }
        $("#cgr-lbClose").addEventListener("click", closeLB);
        $("#cgr-lbPrev").addEventListener("click", function (e) {
            e.stopPropagation();
            stepLB(-1);
        });
        $("#cgr-lbNext").addEventListener("click", function (e) {
            e.stopPropagation();
            stepLB(1);
        });
        lb.addEventListener("click", function (e) {
            if (e.target === lb) closeLB();
        });
        document.addEventListener("keydown", function (e) {
            if (!lb.classList.contains("cgr-open")) return;
            if (e.key === "Escape") closeLB();
            if (e.key === "ArrowLeft") stepLB(-1);
            if (e.key === "ArrowRight") stepLB(1);
        });

        /* ---------------- Segment switching ---------------- */
        function setSegment(next) {
            segment = next;
            $$(".cgr-seg-btn").forEach(function (b) {
                b.setAttribute("aria-pressed", b.getAttribute("data-seg") === next ? "true" : "false");
            });
            $("#cgr-heroImgHome").classList.toggle("cgr-active", next === "home");
            $("#cgr-heroImgComm").classList.toggle("cgr-active", next === "commercial");
            var copy = heroCopy[next];
            $("#cgr-heroH1").innerHTML = copy.h1;
            $("#cgr-heroSub").textContent = copy.sub;
            $("#cgr-heroPrimary").firstChild.textContent = copy.primary + " ";
            $("#cgr-finHome").classList.toggle("cgr-selected", next === "home");
            $("#cgr-finComm").classList.toggle("cgr-selected", next === "commercial");
            $("#cgr-finHome").setAttribute("aria-pressed", next === "home" ? "true" : "false");
            $("#cgr-finComm").setAttribute("aria-pressed", next === "commercial" ? "true" : "false");
            // Systems explorer follows the segment
            sysFilter = next;
            applySysFilter();
            // Form follows the segment
            $$("[data-form-seg]").forEach(function (b) {
                b.setAttribute("aria-pressed", b.getAttribute("data-form-seg") === next ? "true" : "false");
            });
            $$(".cgr-seg-fields").forEach(function (f) {
                f.hidden = f.getAttribute("data-fields") !== next;
            });
        }
        $$(".cgr-seg-btn").forEach(function (b) {
            b.addEventListener("click", function () {
                setSegment(b.getAttribute("data-seg"));
            });
        });
        $$("[data-form-seg]").forEach(function (b) {
            b.addEventListener("click", function () {
                setSegment(b.getAttribute("data-form-seg"));
            });
        });
        /* Financing cards are whole-page segment controls: choosing one switches
         hero, systems, form and highlight in place, with no scroll. */
        $$("[data-fin-seg]").forEach(function (card) {
            function chooseFin() {
                var target = card.getAttribute("data-fin-seg");
                if (target === segment) return;
                setSegment(target);
            }
            card.addEventListener("click", chooseFin);
            card.addEventListener("keydown", function (e) {
                if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") {
                    e.preventDefault();
                    chooseFin();
                }
            });
        });
        /* Urgent fast lane */
        $("#cgr-urgentBtn").addEventListener("click", function () {
            $("#cgr-fUrgent").checked = true;
            document.getElementById("cgr-estimate").scrollIntoView({ behavior: "smooth" });
        });

        /* ---------------- Lead form ---------------- */
        var form = $("#cgr-leadForm");
        form.addEventListener("submit", function (e) {
            e.preventDefault();
            var name = $("#cgr-fName").value.trim();
            var phone = $("#cgr-fPhone").value.trim();
            var address = $("#cgr-fAddress").value.trim();
            var err = $("#cgr-formErr");
            var problems = [];
            if (!name) problems.push("your name");
            if (!phone) problems.push("a phone number");
            if (!address) problems.push("the property address");
            if (problems.length) {
                err.textContent =
                    "Almost there. We still need " +
                    problems.join(", ") +
                    " so we can actually reach you and find the roof.";
                err.classList.add("cgr-show");
                err.scrollIntoView({ behavior: "smooth", block: "center" });
                return;
            }
            err.classList.remove("cgr-show");

            var lines = [];
            lines.push("Free roof inspection request for CG Roofing");
            lines.push("Property type: " + (segment === "home" ? "My home" : "Commercial property"));
            lines.push("Name: " + name);
            lines.push("Phone: " + phone);
            lines.push("Address: " + address);
            if (segment === "home") {
                var interest = $("#cgr-fInterest").value,
                    timeline = $("#cgr-fTimeline").value;
                if (interest) lines.push("Interested in: " + interest);
                if (timeline) lines.push("Timeline: " + timeline);
            } else {
                var pt = $("#cgr-fPropType").value,
                    need = $("#cgr-fNeed").value;
                if (pt) lines.push("Property: " + pt);
                if (need) lines.push("Need: " + need);
            }
            if ($("#cgr-fUrgent").checked) lines.push("URGENT: active leak / storm damage");
            var notes = $("#cgr-fNotes").value.trim();
            if (notes) lines.push("Notes: " + notes);
            var summary = lines.join("\n");

            $("#cgr-doneSummary").textContent = summary;
            $("#cgr-smsBtn").setAttribute("href", "sms:+19046097180?&body=" + encodeURIComponent(summary));
            $("#cgr-copyNote").textContent = "";
            $("#cgr-formMain").style.display = "none";
            $("#cgr-formDone").classList.add("cgr-show");
            $("#cgr-formDone").scrollIntoView({ behavior: "smooth", block: "center" });
            form._summary = summary;
        });
        $("#cgr-editBtn").addEventListener("click", function () {
            $("#cgr-formDone").classList.remove("cgr-show");
            $("#cgr-formMain").style.display = "";
        });
        $("#cgr-copyBtn").addEventListener("click", function () {
            var done = function () {
                $("#cgr-copyNote").textContent = "Copied. Paste it into a text or email to (904) 609-7180.";
            };
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(form._summary || "").then(done, done);
            } else {
                done();
            }
        });

        /* ---------------- Header dropdowns ---------------- */
        var dropdownItems = $$("[data-dropdown]");
        function closeDropdown(item) {
            item.classList.remove("cgr-open");
            var t = item.querySelector(".cgr-dropdown-toggle");
            if (t) t.setAttribute("aria-expanded", "false");
        }
        function openDropdown(item) {
            dropdownItems.forEach(function (other) {
                if (other !== item) closeDropdown(other);
            });
            item.classList.add("cgr-open");
            var t = item.querySelector(".cgr-dropdown-toggle");
            if (t) t.setAttribute("aria-expanded", "true");
        }
        function closeAllDropdowns() {
            dropdownItems.forEach(closeDropdown);
        }
        dropdownItems.forEach(function (item) {
            var toggle = item.querySelector(".cgr-dropdown-toggle");
            if (!toggle) return;
            toggle.addEventListener("click", function (e) {
                var isOpen = item.classList.contains("cgr-open");
                if (toggle.tagName.toLowerCase() === "a") {
                    var hovered = false;
                    try {
                        hovered = item.matches(":hover");
                    } catch (err) {
                        hovered = false;
                    }
                    if (!isOpen && !hovered) {
                        e.preventDefault();
                        openDropdown(item);
                    } else {
                        closeAllDropdowns();
                    }
                } else {
                    e.preventDefault();
                    if (isOpen) closeDropdown(item);
                    else openDropdown(item);
                }
            });
            item.addEventListener("mouseenter", function () {
                var t = item.querySelector(".cgr-dropdown-toggle");
                if (t) t.setAttribute("aria-expanded", "true");
            });
            item.addEventListener("mouseleave", function () {
                if (!item.classList.contains("cgr-open")) {
                    var t = item.querySelector(".cgr-dropdown-toggle");
                    if (t && !item.contains(document.activeElement)) t.setAttribute("aria-expanded", "false");
                }
            });
            item.addEventListener("focusout", function () {
                setTimeout(function () {
                    if (!item.contains(document.activeElement) && !item.classList.contains("cgr-open")) {
                        var t = item.querySelector(".cgr-dropdown-toggle");
                        if (t) t.setAttribute("aria-expanded", "false");
                    }
                }, 0);
            });
        });
        document.addEventListener("click", function (e) {
            var inside = false;
            dropdownItems.forEach(function (item) {
                if (item.contains(e.target)) inside = true;
            });
            if (!inside) closeAllDropdowns();
        });
        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape") closeAllDropdowns();
        });

        /* ---------------- Nav system links ---------------- */
        var highlightTimer = null;
        function goToSystem(name, seg) {
            setSegment(seg);
            closeAllDropdowns();
            var menuEl = document.getElementById("cgr-mobileMenu");
            var burgerEl = document.getElementById("cgr-burger");
            if (menuEl && menuEl.classList.contains("cgr-open")) {
                menuEl.classList.remove("cgr-open");
                cgrRoot.classList.remove("cgr-menu-open");
                if (burgerEl) {
                    burgerEl.setAttribute("aria-expanded", "false");
                    burgerEl.setAttribute("aria-label", "Open menu");
                }
            }
            document.getElementById("cgr-systems").scrollIntoView({ behavior: "smooth" });
            if (highlightTimer) clearTimeout(highlightTimer);
            highlightTimer = setTimeout(function () {
                var target = null;
                $$(".cgr-sys-card", sysGrid).forEach(function (c) {
                    c.classList.remove("cgr-highlight");
                    if (c.getAttribute("data-system") === name) target = c;
                });
                if (target) {
                    target.classList.add("cgr-highlight");
                    target.scrollIntoView({ behavior: "smooth", block: "center" });
                    setTimeout(function () {
                        target.classList.remove("cgr-highlight");
                    }, 2600);
                }
            }, 120);
        }
        $$("[data-nav-system]").forEach(function (link) {
            link.addEventListener("click", function (e) {
                e.preventDefault();
                goToSystem(link.getAttribute("data-nav-system"), link.getAttribute("data-nav-seg"));
            });
        });

        /* Mobile accordions */
        $$(".cgr-m-accordion").forEach(function (btn) {
            btn.addEventListener("click", function () {
                var group = btn.parentElement;
                var open = group.classList.toggle("cgr-open");
                btn.setAttribute("aria-expanded", open ? "true" : "false");
            });
        });

        /* ---------------- Mobile menu ---------------- */
        var burger = $("#cgr-burger"),
            menu = $("#cgr-mobileMenu");
        burger.addEventListener("click", function () {
            var open = menu.classList.toggle("cgr-open");
            cgrRoot.classList.toggle("cgr-menu-open", open);
            burger.setAttribute("aria-expanded", open ? "true" : "false");
            burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
        });
        $$("a", menu).forEach(function (a) {
            a.addEventListener("click", function () {
                menu.classList.remove("cgr-open");
                cgrRoot.classList.remove("cgr-menu-open");
                burger.setAttribute("aria-expanded", "false");
                burger.setAttribute("aria-label", "Open menu");
            });
        });

        /* ---------------- Reveal on scroll ---------------- */
        if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            var io = new IntersectionObserver(
                function (entries) {
                    entries.forEach(function (en) {
                        if (en.isIntersecting) {
                            en.target.classList.add("cgr-in");
                            io.unobserve(en.target);
                        }
                    });
                },
                { threshold: 0.12 }
            );
            $$(".cgr-rv").forEach(function (el) {
                io.observe(el);
            });
        } else {
            $$(".cgr-rv").forEach(function (el) {
                el.classList.add("cgr-in");
            });
        }

        /* ---------------- Mobile bar: appears after the hero ----------------
         The fixed Call / Free Inspection bar stays hidden while the hero is
         on screen; once the hero has scrolled out of view it slides in and
         stays for the rest of the page. */
        var mobileBar = document.querySelector(".cgr-mobile-bar");
        var heroSec = document.querySelector(".cgr-hero");
        if (mobileBar && heroSec) {
            var showBar = function () {
                mobileBar.classList.add("cgr-bar-in");
            };
            if ("IntersectionObserver" in window) {
                var barIO = new IntersectionObserver(
                    function (entries) {
                        entries.forEach(function (en) {
                            if (!en.isIntersecting) {
                                showBar();
                                barIO.disconnect();
                            }
                        });
                    },
                    { threshold: 0 }
                );
                barIO.observe(heroSec);
            } else {
                var barCheck = function () {
                    if (window.scrollY > heroSec.offsetTop + heroSec.offsetHeight) {
                        showBar();
                        window.removeEventListener("scroll", barCheck);
                    }
                };
                window.addEventListener("scroll", barCheck, { passive: true });
                barCheck();
            }
        }

        /* Init */
        applySysFilter();

        /* Warm the commercial hero photo's decode once the page has loaded, so
         the first switch to Commercial (from the hero switcher or a financing
         card) paints instantly instead of waiting on download + decode. */
        window.addEventListener("load", function () {
            var commImg = document.getElementById("cgr-heroImgComm");
            if (commImg && commImg.decode) commImg.decode().catch(function () {});
        });
    })();
