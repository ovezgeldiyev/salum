// menu start
var menu = document.getElementById("menu");
var menuBtn = document.getElementById("menuBtn");
var body = document.body;
let header = document.getElementById("header");
menuBtn.onclick = function () {
  menu.classList.toggle("active");
  menuBtn.classList.toggle("active");
  body.classList.toggle("active");
  header.classList.toggle("active");
};
window.onclick = function (event) {
  if (event.target == menu) {
    menu.classList.remove("active");
    menuBtn.classList.remove("active");
    body.classList.remove("active");
    header.classList.remove("active");
  }
};
// menu end

// scroll start
function scrollFunc() {
  if (window.scrollY >= 70) {
    header.classList.add("sticky");
  } else {
    header.classList.remove("sticky");
  }
}
window.onscroll = function () {
  scrollFunc();
};
// scroll end
// faq start
const faqBtn = document.querySelectorAll(".faqBtn");
const faqEvent = document.querySelectorAll(".faqEvent");
faqBtn.forEach((e) => {
  onFaqClick(faqBtn, faqEvent, e);
});
function onFaqClick(faqBtns, faqItems, item) {
  item.addEventListener("click", function (e) {
    let currentBtn = item;
    let faqId = currentBtn.getAttribute("data-faq");
    let currentTab = document.querySelector(faqId);
    if (currentBtn.classList.contains("active")) {
      const faq = currentBtn.parentElement.querySelector(".faqEvent");
      if (faq) {
        faq.classList.remove("active");
        currentBtn.classList.remove("active");
      }
    } else if (!currentBtn.classList.contains("active")) {
      faqBtns.forEach(function (item) {
        item.classList.remove("active");
      });

      faqItems.forEach(function (item) {
        item.classList.remove("active");
      });
      currentBtn.classList.add("active");
      currentTab.classList.add("active");
    }
  });
}
// faq end
// tab start
const tabBtn = document.querySelectorAll(".tabBtn");
const tabEvent = document.querySelectorAll(".tabEvent");
tabBtn.forEach((e) => {
  onTabClick(tabBtn, tabEvent, e);
});
function onTabClick(tabBtns, tabItems, item) {
  item.addEventListener("click", function (e) {
    let currentBtn = item;
    let tabId = currentBtn.getAttribute("data-tab");
    let currentTab = document.querySelector(tabId);
    if (currentBtn.classList.contains("active")) {
      console.log("now active");
      const faq = currentBtn.parentElement.querySelector(".tabEvent");
      if (faq) {
        faq.classList.remove("active");
        currentBtn.classList.remove("active");
      }
    } else if (!currentBtn.classList.contains("active")) {
      tabBtns.forEach(function (item) {
        item.classList.remove("active");
      });

      tabItems.forEach(function (item) {
        item.classList.remove("active");
      });
      currentBtn.classList.add("active");
      currentTab.classList.add("active");
    }
  });
}
// tab end
document.addEventListener("DOMContentLoaded", function () {
  const overlay = document.getElementById("overlay");
  const dropLinks = document.querySelectorAll(".drop");

  dropLinks.forEach((link) => {
    link.addEventListener("mouseenter", function () {
      overlay.classList.add("active");
    });

    // When leaving the dropdown link or its menu
    const dropMenu = link.parentElement.querySelector(".dropMenu");
    if (dropMenu) {
      dropMenu.addEventListener("mouseleave", function () {
        overlay.classList.remove("active");
      });
    }
  });

  // Also remove active class when mouse leaves the link itself
  dropLinks.forEach((link) => {
    link.addEventListener("mouseleave", function (e) {
      // Check if we're moving to the dropdown menu
      const dropMenu = this.parentElement.querySelector(".dropMenu");
      if (!dropMenu || !dropMenu.contains(e.relatedTarget)) {
        overlay.classList.remove("active");
      }
    });
  });
});
// showMore start
const showMoreBtns = document.querySelectorAll(".showMoreBtn");
showMoreBtns.forEach((showMoreBtn) => {
  showMoreBtn.onclick = () => {
    const parentElement = showMoreBtn.parentElement.parentElement;
    const showMore = parentElement.querySelector(".showMore");

    showMore.classList.toggle("active");
    showMoreBtn.classList.toggle("active");
    if (showMoreBtn.classList.contains("active")) {
      showMoreBtn.innerText = "Weniger anzeigen";
    } else {
      showMoreBtn.innerText = "Weiterlesen";
    }
  };
});
// showMore end
