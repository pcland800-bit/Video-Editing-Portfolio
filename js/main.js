document.documentElement.classList.add("js");

// Pull the 11-character video ID out of any YouTube link
function getId(url) {
  const match = url.match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([\w-]{11})/);
  return match ? match[1] : null;
}

// Show a thumbnail first; load the YouTube player only on click (faster page)
function setupVideo(box, url, title) {if (!box) return;
  const id = getId(url);
  if (!id) {
    box.innerHTML = '<div class="empty">Video coming soon<br><small>Add the link in js/config.js</small></div>';
    return;
  }
  box.style.backgroundImage = `url(https://i.ytimg.com/vi/${id}/hqdefault.jpg)`;
  box.innerHTML = '<button><span>Play video</span></button>';
  box.firstChild.setAttribute("aria-label", "Play " + title);
  box.firstChild.onclick = () => {
    box.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1" title="${title}" allow="autoplay; fullscreen; encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
  };
}

setupVideo(document.querySelector('[data-video="showreel"]'), SHOWREEL, "showreel");

// Build one card per project
const grid = document.getElementById("work-grid");
PROJECTS.forEach(p => {
  const card = document.createElement("article");
  card.className = "card reveal";
  card.innerHTML = `<div class="video"></div><h3>${p.title}</h3><p>${p.type}</p>`;
  setupVideo(card.firstChild, p.url, p.title);
  grid.appendChild(card);
});

// Duplicate the skills so the strip loops without a gap
const strip = document.getElementById("marquee-track");
strip.innerHTML += strip.innerHTML;

// Fade items in when they enter the screen
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("show"); observer.unobserve(e.target); }
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// Before/after slider
const compare = document.getElementById("compare");
compare.querySelector("input").oninput = e => compare.style.setProperty("--pos", e.target.value + "%");

// On scroll: move the playhead, count the timecode, grow the showreel
function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  const done = max > 0 ? Math.min(scrollY / max, 1) : 0;
  document.getElementById("progress").style.width = done * 100 + "%";

  const frames = Math.round(done * 90 * 24);   // pretend the page is a 90s video at 24fps
  const two = n => String(n).padStart(2, "0");
  document.getElementById("timecode").textContent =
    `00:${two(Math.floor(frames / 1440))}:${two(Math.floor(frames / 24) % 60)}:${two(frames % 24)}`;

  const grow = Math.min(0.9 + scrollY / 3000, 1);
  document.querySelector(".reel").style.setProperty("--grow", grow);
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();
