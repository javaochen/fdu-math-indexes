(function () {
  "use strict";

  const button = document.getElementById("study-timer");
  const setting = document.getElementById("study-timer-auto");
  if (!button || !setting) return;

  const preference = "fa.studyTimerAuto";
  try { setting.checked = localStorage.getItem(preference) !== "off"; } catch (_) {}
  let page;
  let waiting = false;
  let started = null;
  let tick = null;

  function elapsed() {
    return (page?.elapsed || 0) + (started === null ? 0 : performance.now() - started);
  }

  function paint() {
    button.hidden = !page || waiting;
    if (button.hidden) return;
    const seconds = Math.floor(elapsed() / 1000);
    const time = [Math.floor(seconds / 60), seconds % 60].map(n => String(n).padStart(2, "0")).join(":");
    if (button.textContent !== time) button.textContent = time;
    const label = page.paused ? "继续计时" : "暂停计时";
    if (button.title !== label) button.title = label;
    const accessibleLabel = `${label}，已计时 ${time}`;
    if (button.getAttribute("aria-label") !== accessibleLabel) button.setAttribute("aria-label", accessibleLabel);
    if (button.dataset.paused !== String(page.paused)) button.dataset.paused = String(page.paused);
  }

  function sync() {
    const running = page && !page.paused && !waiting && !document.hidden;
    if (running && started === null) {
      started = performance.now();
      tick = window.setInterval(paint, 250);
    } else if (!running && started !== null) {
      page.elapsed = elapsed();
      started = null;
      window.clearInterval(tick);
      tick = null;
    }
    paint();
  }

  button.addEventListener("click", () => {
    if (!page) return;
    page.paused = !page.paused;
    sync();
  });
  setting.addEventListener("change", () => {
    try { localStorage.setItem(preference, setting.checked ? "on" : "off"); } catch (_) {}
    if (!page) return;
    page.paused = !setting.checked;
    sync();
  });
  document.addEventListener("visibilitychange", sync);

  function wait() {
    waiting = true;
    sync();
  }

  window.StudyTimer = {
    show(key, saved) {
      if (page?.key !== key || saved?.key === key) {
        wait();
        const restore = saved?.key === key && Number.isFinite(saved.elapsed) && saved.elapsed >= 0;
        page = { key, elapsed: restore ? saved.elapsed : 0, paused: !setting.checked || (restore && !!saved.paused) };
      }
      waiting = false;
      sync();
    },
    wait,
    clear() {
      wait();
      page = null;
    },
    snapshot() {
      return page ? { ...page, elapsed: elapsed() } : null;
    },
  };
})();
