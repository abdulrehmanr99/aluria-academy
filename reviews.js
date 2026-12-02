/**
 * Aurelia International Academy — Dedicated Reviews Module (reviews.js)
 * Handles interactive star ratings, form validation, localStorage persistence,
 * filtering, sorting, summary metrics, and rendering across Home & Reviews pages.
 */
(function (global) {
  "use strict";

  var STORAGE_KEY = "aurelia_academy_reviews_v1";

  var DEFAULT_REVIEWS = [
    {
      id: "rev-1",
      author: "Chidinma Okonkwo",
      campus: "Lagos (Nigeria)",
      grade: "Grade 5",
      rating: 5,
      headline: "Seamless relocation from London to Victoria Island",
      body: "When my husband's engineering assignment moved us mid-year, our son stepped into Grade 5 without missing a beat. The robotics lab and reading curriculum matched his London classmates week for week.",
      createdAt: "2026-10-18T09:30:00Z"
    },
    {
      id: "rev-2",
      author: "Oliver & Grace Hargreaves",
      campus: "London (UK)",
      grade: "Grade 3",
      rating: 5,
      headline: "Joyful mornings and thoughtful twelve-student classes",
      body: "Our daughter used to dread maths homework at her previous school. After two terms with Aurelia's concrete manipulatives and easel painting studio, she walks through the courtyard gate eager to learn.",
      createdAt: "2026-10-04T14:15:00Z"
    },
    {
      id: "rev-3",
      author: "Dr. Wanjiku Kamau",
      campus: "Nairobi (Kenya)",
      grade: "Grade 6",
      rating: 5,
      headline: "Prepared our son confidently for UK secondary entrance",
      body: "The science microscopy notebooks, weekly drama speaking practice, and warm mentorship from Mr. Osei-Mensah gave our son remarkable poise during his secondary school interviews.",
      createdAt: "2026-09-21T11:00:00Z"
    },
    {
      id: "rev-4",
      author: "Kofi & Abena Boateng",
      campus: "Accra (Ghana)",
      grade: "Grade 2",
      rating: 5,
      headline: "Genuine balance between academics, music, and outdoor play",
      body: "We love that our seven-year-old spends time outdoors under real shade trees, learns violin alongside percussion, and comes home talking about plant cells and stories from the library.",
      createdAt: "2026-08-29T16:40:00Z"
    },
    {
      id: "rev-5",
      author: "Nadia Al-Mansoor",
      campus: "London (UK)",
      grade: "Grade 4",
      rating: 4,
      headline: "Warm pastoral care and strong EAL transition",
      body: "Joining Grade 4 with developing English fluency could have been daunting, yet Aurelia's reading mentors and small class size helped our son speak up onstage in just one term.",
      createdAt: "2026-08-12T08:45:00Z"
    }
  ];

  var state = {
    campusFilter: "all",
    sortBy: "newest",
    selectedRating: 5
  };

  function escapeText(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function loadReviews() {
    try {
      var raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return DEFAULT_REVIEWS.slice();
      }
      var parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    } catch (err) {
      // Fallback safely if localStorage is restricted
    }
    return DEFAULT_REVIEWS.slice();
  }

  function saveReviews(reviews) {
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
    } catch (err) {
      // Ignore storage quota / privacy mode errors
    }
  }

  function formatDate(isoString) {
    var date = new Date(isoString);
    if (isNaN(date.getTime())) {
      return "Recent";
    }
    return date.toLocaleDateString("en-GB", {
      month: "short",
      year: "numeric"
    });
  }

  function renderStars(count) {
    var n = Math.max(1, Math.min(5, Number(count) || 5));
    var filled = "★★★★★".slice(0, n);
    var empty = "☆☆☆☆☆".slice(0, 5 - n);
    return filled + empty;
  }

  function buildReviewCardHTML(review) {
    return (
      '<article class="review-card">' +
      '<div class="review-top">' +
      '<span class="meta-line">' +
      escapeText(review.campus) +
      " · " +
      escapeText(review.grade) +
      " · " +
      escapeText(formatDate(review.createdAt)) +
      "</span>" +
      '<span class="review-stars" aria-label="' +
      escapeText(review.rating) +
      ' out of 5 stars">' +
      renderStars(review.rating) +
      "</span>" +
      "</div>" +
      '<h3 class="review-headline">' +
      escapeText(review.headline) +
      "</h3>" +
      '<p class="review-body">' +
      escapeText(review.body) +
      "</p>" +
      '<p class="review-author">' +
      escapeText(review.author) +
      "</p>" +
      "</article>"
    );
  }

  function renderSummary(reviews) {
    var summaryEl = document.getElementById("reviews-summary-bar");
    if (!summaryEl) return;

    var total = reviews.length;
    var sum = reviews.reduce(function (acc, item) {
      return acc + (Number(item.rating) || 5);
    }, 0);
    var avg = total > 0 ? (sum / total).toFixed(1) : "5.0";
    var fiveStarCount = reviews.filter(function (item) {
      return Number(item.rating) === 5;
    }).length;
    var fiveStarPct = total > 0 ? Math.round((fiveStarCount / total) * 100) : 100;

    summaryEl.innerHTML =
      '<div class="summary-stat-card">' +
      '<div class="summary-stat-val tabular-nums">' +
      avg +
      " / 5.0</div>" +
      '<div class="summary-stat-label">Average family rating across campuses</div>' +
      "</div>" +
      '<div class="summary-stat-card">' +
      '<div class="summary-stat-val tabular-nums">' +
      total +
      "</div>" +
      '<div class="summary-stat-label">Verified parent &amp; guardian reviews</div>' +
      "</div>" +
      '<div class="summary-stat-card">' +
      '<div class="summary-stat-val tabular-nums">' +
      fiveStarPct +
      "%</div>" +
      '<div class="summary-stat-label">Five-star overall family satisfaction</div>' +
      "</div>";
  }

  function renderHomePreview(reviews) {
    var container = document.getElementById("home-reviews-preview");
    if (!container) return;

    var topThree = reviews
      .slice()
      .sort(function (a, b) {
        return new Date(b.createdAt) - new Date(a.createdAt);
      })
      .slice(0, 3);

    container.innerHTML = topThree.map(buildReviewCardHTML).join("");
  }

  function renderReviewsList(reviews) {
    var listEl = document.getElementById("reviews-list");
    if (!listEl) return;

    var filtered = reviews.filter(function (item) {
      return state.campusFilter === "all" || item.campus === state.campusFilter;
    });

    filtered.sort(function (a, b) {
      if (state.sortBy === "highest") {
        if (b.rating !== a.rating) {
          return b.rating - a.rating;
        }
      }
      return new Date(b.createdAt) - new Date(a.createdAt);
    });

    if (filtered.length === 0) {
      listEl.innerHTML =
        '<div class="review-card"><p class="card-desc">No reviews match this campus filter yet. Be the first family from this campus to share your review.</p></div>';
      return;
    }

    listEl.innerHTML = filtered.map(buildReviewCardHTML).join("");
  }

  function updateStarPicker(rating) {
    state.selectedRating = rating;
    var hiddenInput = document.getElementById("rev-rating");
    var readout = document.getElementById("star-readout");
    var buttons = document.querySelectorAll("#star-picker .star-btn");

    if (hiddenInput) hiddenInput.value = String(rating);
    if (readout) readout.textContent = rating + " / 5";

    buttons.forEach(function (btn) {
      var val = Number(btn.getAttribute("data-rating"));
      if (val <= rating) {
        btn.classList.add("is-selected");
      } else {
        btn.classList.remove("is-selected");
      }
    });
  }

  function renderAll() {
    var reviews = loadReviews();
    renderSummary(reviews);
    renderReviewsList(reviews);
    renderHomePreview(reviews);
  }

  function bindEvents() {
    // Star Picker buttons
    var starButtons = document.querySelectorAll("#star-picker .star-btn");
    starButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var rating = Number(btn.getAttribute("data-rating")) || 5;
        updateStarPicker(rating);
      });
    });

    // Campus Filter buttons
    var filterButtons = document.querySelectorAll("[data-review-campus]");
    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.campusFilter = btn.getAttribute("data-review-campus") || "all";
        filterButtons.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", active ? "true" : "false");
        });
        renderReviewsList(loadReviews());
      });
    });

    // Sort select
    var sortSelect = document.getElementById("reviews-sort");
    if (sortSelect) {
      sortSelect.addEventListener("change", function () {
        state.sortBy = sortSelect.value || "newest";
        renderReviewsList(loadReviews());
      });
    }

    // Submission Form
    var form = document.getElementById("review-submission-form");
    var feedback = document.getElementById("review-feedback");

    if (form) {
      form.addEventListener("submit", function (event) {
        event.preventDefault();
        var author = (document.getElementById("rev-author").value || "").trim();
        var campus = (document.getElementById("rev-campus").value || "").trim();
        var grade = (document.getElementById("rev-grade").value || "").trim();
        var rating = Number(document.getElementById("rev-rating").value) || 5;
        var headline = (document.getElementById("rev-headline").value || "").trim();
        var body = (document.getElementById("rev-body").value || "").trim();

        if (!author || !headline || body.length < 15) {
          if (feedback) {
            feedback.textContent = "Please provide your name, a headline, and at least 15 characters in your review.";
            feedback.className = "form-feedback is-error";
          }
          return;
        }

        var reviews = loadReviews();
        reviews.unshift({
          id: "rev-" + Date.now(),
          author: author,
          campus: campus,
          grade: grade,
          rating: rating,
          headline: headline,
          body: body,
          createdAt: new Date().toISOString()
        });

        saveReviews(reviews);
        state.campusFilter = "all";
        filterButtons.forEach(function (b) {
          var isAll = b.getAttribute("data-review-campus") === "all";
          b.classList.toggle("is-active", isAll);
          b.setAttribute("aria-selected", isAll ? "true" : "false");
        });

        renderAll();
        form.reset();
        updateStarPicker(5);

        if (feedback) {
          feedback.textContent = "Thank you — your review is now published on the academy feed.";
          feedback.className = "form-feedback is-success";
        }
      });
    }
  }

  function init() {
    updateStarPicker(5);
    bindEvents();
    renderAll();
  }

  global.AureliaReviews = {
    init: init,
    renderAll: renderAll
  };
})(window);
