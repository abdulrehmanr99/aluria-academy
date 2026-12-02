/**
 * Aurelia International Academy — Core Application Script (script.js)
 * Pure Vanilla JavaScript for multi-page routing, dropdowns, mobile navigation,
 * curriculum/activity/blog filters, article reader modal, and form validation.
 */
(function () {
  "use strict";

  var VALID_ROUTES = {
    home: "Aurelia International Academy – Grades 1–6 | UK & Africa",
    about: "About & Faculty – Aurelia International Academy",
    services: "Educational Services – Aurelia International Academy",
    subjects: "10 Core Subjects (Grades 1–6) – Aurelia International Academy",
    activities: "Extracurricular Activities – Aurelia International Academy",
    facilities: "Campus Facilities – Aurelia International Academy",
    blogs: "Academy Journal & Blogs – Aurelia International Academy",
    contact: "Contact & Admissions – Aurelia International Academy",
    reviews: "Parent & Student Reviews – Aurelia International Academy"
  };

  var ARTICLES = {
    "art-math": {
      meta: "Creative Learning · Amara Nwosu · 5 min read",
      title: "Why Tactile Painting Sharpens Mathematical Thinking",
      paragraphs: [
        "Walk into Aurelia's north-lit painting atelier on a Tuesday morning and you will hear Grade 3 pupils discussing ratios, symmetry, and warm-to-cool tonal balance before a single worksheet is opened.",
        "When seven- and eight-year-olds mix three parts ochre with one part vermilion to match sunlit sandstone, they experience proportional reasoning physically. Before fractions become abstract ink on paper, the eye and hand already know what a quarter, a third, and an equal half feel like.",
        "Research across primary classrooms in both the UK and East Africa reinforces this connection: observational drawing trains spatial decomposition—breaking complex forms into cylinders, triangles, and horizon intervals—which transfers directly to Singapore-style bar modelling and early geometry.",
        "At Aurelia, Painting and Fine Arts are therefore never treated as an optional Friday reward. Every pupil works at wooden easels twice weekly, linking visual proportion to mathematical fluency."
      ]
    },
    "cross-border": {
      meta: "Parenting Tips · Dr. Clara Ashworth · 4 min read",
      title: "Helping Primary Children Thrive Across Borders",
      paragraphs: [
        "Families moving between London, Nairobi, Lagos, and Accra often worry most about academic continuity for children aged six to twelve. Will phonics pacing align? Will friendships settle quickly?",
        "Across our four campuses, every homeroom follows the same weekly literacy and numeracy spine, meaning a Grade 4 pupil relocating in January steps into the exact book study and science unit their peers are exploring.",
        "At home, three simple habits soften any international move: keeping a familiar fifteen-minute evening read-aloud routine regardless of time zone, displaying a small visual calendar showing upcoming weekend explorations, and encouraging your child to bring one treasured storybook or sketchbook into their new classroom cubby.",
        "Our campus buddy pairings ensure every arriving student shares lunch and playground time with two welcoming peers from day one."
      ]
    },
    "drama-confidence": {
      meta: "Student Development · Ensemble Faculty · 6 min read",
      title: "Building Confident Speakers Through Grade 3 Drama",
      paragraphs: [
        "Confidence in primary school rarely arrives through forced solo speeches. Instead, it grows inside ensemble trust—standing shoulder to shoulder with classmates on a sunlit timber stage.",
        "In Grade 1 through Grade 6 Drama at Aurelia, we begin with choral storytelling and physical tableau work so quieter children feel supported by the group rhythm before speaking solo lines.",
        "By Grade 3, pupils learn breath control, clear articulation, and active listening—skills that carry straight into English persuasive debates, science project presentations, and secondary school interviews.",
        "Parents regularly remark that the shyest child in September stands proudly onstage by December, discovering that their voice deserves to be heard."
      ]
    },
    "robotics-ladder": {
      meta: "Creative Learning · Kwame Osei-Mensah · 5 min read",
      title: "Hands-On Robotics Before Screens: Our Grade 1–4 Ladder",
      paragraphs: [
        "Many primary technology programmes hand six-year-olds tablets too early, mistaking screen tapping for engineering literacy. At Aurelia, computational thinking starts with wooden gears, pulleys, and physical logic tiles.",
        "In Grades 1 and 2, children test how wheel diameter changes travel distance and map step-by-step classroom treasure routes using directional cards. In Grades 3 and 4, those sequences move onto tabletop rovers with light and ultrasonic distance sensors.",
        "Only once learners grasp cause, mechanical friction, and conditional branching with their hands do they transition into visual blocks and introductory Python in Grades 5 and 6.",
        "The result is a cohort of twelve-year-olds who do not merely consume software—they understand how physical sensors and algorithms solve real-world problems."
      ]
    }
  };

  function closeAllDropdowns() {
    document.querySelectorAll(".nav-dropdown").forEach(function (dropdown) {
      dropdown.classList.remove("is-open");
      var trigger = dropdown.querySelector(".nav-dropdown-trigger");
      if (trigger) trigger.setAttribute("aria-expanded", "false");
    });
  }

  function closeMobileDrawer() {
    var drawer = document.getElementById("mobile-drawer");
    var toggle = document.getElementById("mobile-menu-toggle");
    if (drawer) drawer.setAttribute("hidden", "");
    if (toggle) toggle.setAttribute("aria-expanded", "false");
  }

  function activateRoute(routeName, updateHash) {
    var route = VALID_ROUTES[routeName] ? routeName : "home";

    // Toggle active page section
    document.querySelectorAll(".page-view").forEach(function (section) {
      var isTarget = section.id === "page-" + route;
      if (isTarget) {
        section.removeAttribute("hidden");
        section.classList.add("is-active");
      } else {
        section.setAttribute("hidden", "");
        section.classList.remove("is-active");
      }
    });

    // Update active state on navigation links
    document.querySelectorAll("[data-route]").forEach(function (link) {
      var target = link.getAttribute("data-route");
      if (link.classList.contains("nav-link") || link.classList.contains("dropdown-item") || link.classList.contains("mobile-nav-link")) {
        link.classList.toggle("is-active", target === route);
      }
    });

    // Highlight parent dropdown triggers when a child route is active
    var academicsChild = route === "services" || route === "subjects" || route === "activities";
    var campusChild = route === "facilities" || route === "blogs" || route === "reviews";
    var acadTrigger = document.querySelector('[data-dropdown="academics"] .nav-dropdown-trigger');
    var campusTrigger = document.querySelector('[data-dropdown="campus"] .nav-dropdown-trigger');
    if (acadTrigger) acadTrigger.classList.toggle("is-active", academicsChild);
    if (campusTrigger) campusTrigger.classList.toggle("is-active", campusChild);

    document.title = VALID_ROUTES[route];

    if (updateHash && window.location.hash !== "#" + route) {
      window.location.hash = "#" + route;
    }

    closeAllDropdowns();
    closeMobileDrawer();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function initRouting() {
    document.addEventListener("click", function (event) {
      var routeEl = event.target.closest("[data-route]");
      if (!routeEl) return;
      var targetRoute = routeEl.getAttribute("data-route");
      if (VALID_ROUTES[targetRoute]) {
        event.preventDefault();
        activateRoute(targetRoute, true);
      }
    });

    window.addEventListener("hashchange", function () {
      var hashRoute = (window.location.hash || "").replace(/^#/, "");
      if (VALID_ROUTES[hashRoute]) {
        activateRoute(hashRoute, false);
      }
    });

    var initialRoute = (window.location.hash || "").replace(/^#/, "");
    activateRoute(VALID_ROUTES[initialRoute] ? initialRoute : "home", false);
  }

  function initDropdownsAndMobileMenu() {
    document.querySelectorAll(".nav-dropdown").forEach(function (dropdown) {
      var trigger = dropdown.querySelector(".nav-dropdown-trigger");
      if (!trigger) return;

      trigger.addEventListener("click", function (event) {
        event.stopPropagation();
        var willOpen = !dropdown.classList.contains("is-open");
        closeAllDropdowns();
        if (willOpen) {
          dropdown.classList.add("is-open");
          trigger.setAttribute("aria-expanded", "true");
        }
      });
    });

    document.addEventListener("click", function (event) {
      if (!event.target.closest(".nav-dropdown")) {
        closeAllDropdowns();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeAllDropdowns();
        closeMobileDrawer();
        closeArticleModal();
      }
    });

    var mobileToggle = document.getElementById("mobile-menu-toggle");
    var mobileDrawer = document.getElementById("mobile-drawer");
    if (mobileToggle && mobileDrawer) {
      mobileToggle.addEventListener("click", function () {
        var isHidden = mobileDrawer.hasAttribute("hidden");
        if (isHidden) {
          mobileDrawer.removeAttribute("hidden");
          mobileToggle.setAttribute("aria-expanded", "true");
        } else {
          closeMobileDrawer();
        }
      });
    }
  }

  function initFilterGroup(buttonAttr, cardSelector, cardAttr) {
    var buttons = document.querySelectorAll("[" + buttonAttr + "]");
    var cards = document.querySelectorAll(cardSelector);
    if (!buttons.length || !cards.length) return;

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var filterValue = btn.getAttribute(buttonAttr) || "all";

        buttons.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", active ? "true" : "false");
        });

        cards.forEach(function (card) {
          var category = card.getAttribute(cardAttr);
          var show = filterValue === "all" || category === filterValue;
          card.classList.toggle("is-hidden", !show);
        });
      });
    });
  }

  function closeArticleModal() {
    var modal = document.getElementById("article-modal");
    if (modal) modal.setAttribute("hidden", "");
  }

  function openArticleModal(articleId) {
    var article = ARTICLES[articleId];
    var modal = document.getElementById("article-modal");
    if (!article || !modal) return;

    document.getElementById("modal-article-meta").textContent = article.meta;
    document.getElementById("modal-article-title").textContent = article.title;
    var bodyEl = document.getElementById("modal-article-content");
    bodyEl.innerHTML = "";

    article.paragraphs.forEach(function (text) {
      var p = document.createElement("p");
      p.textContent = text;
      bodyEl.appendChild(p);
    });

    modal.removeAttribute("hidden");
    var closeBtn = document.getElementById("modal-close-btn");
    if (closeBtn) closeBtn.focus();
  }

  function initArticleReader() {
    document.addEventListener("click", function (event) {
      var trigger = event.target.closest(".js-open-article");
      if (trigger) {
        openArticleModal(trigger.getAttribute("data-article-id"));
      }
    });

    var modal = document.getElementById("article-modal");
    var closeBtn = document.getElementById("modal-close-btn");
    var modalCta = document.getElementById("modal-cta-btn");

    if (closeBtn) closeBtn.addEventListener("click", closeArticleModal);
    if (modalCta) modalCta.addEventListener("click", closeArticleModal);
    if (modal) {
      modal.addEventListener("click", function (event) {
        if (event.target === modal) closeArticleModal();
      });
    }
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function initForms() {
    // Newsletter Form
    var newsletterForm = document.getElementById("home-newsletter-form");
    var newsletterFeedback = document.getElementById("newsletter-feedback");
    if (newsletterForm) {
      newsletterForm.addEventListener("submit", function (event) {
        event.preventDefault();
        var emailInput = document.getElementById("newsletter-email");
        var email = (emailInput.value || "").trim();
        if (!isValidEmail(email)) {
          newsletterFeedback.textContent = "Please enter a valid email address.";
          newsletterFeedback.className = "form-feedback is-error";
          return;
        }
        newsletterFeedback.textContent = "Subscribed! Open-morning invitations will be sent to " + email + ".";
        newsletterFeedback.className = "form-feedback is-success";
        newsletterForm.reset();
      });
    }

    // Admission & Contact Form
    var admissionForm = document.getElementById("admission-form");
    var admissionFeedback = document.getElementById("admission-feedback");
    if (admissionForm) {
      admissionForm.addEventListener("submit", function (event) {
        event.preventDefault();
        var parentName = (document.getElementById("parent-name").value || "").trim();
        var email = (document.getElementById("parent-email").value || "").trim();
        var phone = (document.getElementById("parent-phone").value || "").trim();
        var childName = (document.getElementById("child-name").value || "").trim();
        var grade = (document.getElementById("grade-select").value || "").trim();
        var campus = (document.getElementById("campus-select").value || "").trim();

        if (!parentName || !isValidEmail(email) || phone.length < 7 || !childName || !grade || !campus) {
          admissionFeedback.textContent = "Please complete all required fields with a valid email and phone number.";
          admissionFeedback.className = "form-feedback is-error";
          return;
        }

        admissionFeedback.textContent =
          "Thank you, " +
          parentName +
          ". Your inquiry for " +
          childName +
          " (" +
          grade +
          " · " +
          campus +
          ") has been logged. Admissions will respond within 1 working day.";
        admissionFeedback.className = "form-feedback is-success";
        admissionForm.reset();
      });
    }
  }

  function initFooterUtilities() {
    var yearEl = document.getElementById("current-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    var zipBtn = document.getElementById("download-zip-btn");
    if (zipBtn && window.location.protocol === "file:") {
      zipBtn.addEventListener("click", function (event) {
        event.preventDefault();
        zipBtn.textContent = "Running from Extracted Local ZIP";
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    initRouting();
    initDropdownsAndMobileMenu();
    initFilterGroup("data-subject-filter", "#subjects-grid .subject-card", "data-category");
    initFilterGroup("data-activity-filter", "#activities-grid .card", "data-activity-cat");
    initFilterGroup("data-blog-filter", "#blogs-grid .blog-card", "data-blog-cat");
    initArticleReader();
    initForms();
    initFooterUtilities();

    if (window.AureliaReviews && typeof window.AureliaReviews.init === "function") {
      window.AureliaReviews.init();
    }
  });
})();
