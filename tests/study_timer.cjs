const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

function control() {
  const listeners = {};
  const attrs = new Map();
  return {
    dataset: {},
    addEventListener: (type, listener) => { listeners[type] = listener; },
    setAttribute: (name, value) => attrs.set(name, value),
    getAttribute: name => attrs.get(name),
    emit: type => listeners[type](),
  };
}

const button = control();
const setting = control();
const document = control();
document.hidden = false;
document.getElementById = id => id === "study-timer" ? button : setting;
const settings = new Map();
const localStorage = { getItem: key => settings.get(key), setItem: (key, value) => settings.set(key, value) };
let now = 0;
let interval;
const window = {
  setInterval(callback) { assert.equal(interval, undefined); interval = callback; return 1; },
  clearInterval() { interval = undefined; },
};
vm.runInNewContext(fs.readFileSync(path.join(__dirname, "../site/assets/study-timer.js"), "utf8"), {
  window, document, localStorage, performance: { now: () => now },
});
const timer = window.StudyTimer;
function advance(ms) {
  now += ms;
  interval?.();
}

assert.equal(setting.checked, true);
timer.show("read/a/1");
advance(2200);
assert.equal(button.textContent, "00:02");
timer.show("read/a/1");
assert.equal(button.textContent, "00:02");
button.emit("click");
advance(4000);
assert.equal(button.textContent, "00:02");
assert.equal(button.dataset.paused, "true");
button.emit("click");
advance(900);
assert.equal(button.textContent, "00:03");
document.hidden = true;
document.emit("visibilitychange");
advance(9000);
assert.equal(button.textContent, "00:03");
document.hidden = false;
document.emit("visibilitychange");
advance(1000);
assert.equal(button.textContent, "00:04");

const saved = timer.snapshot();
timer.wait();
advance(5000);
assert.equal(button.hidden, true);
timer.show("read/a/2");
assert.equal(button.textContent, "00:00");
timer.show("read/a/1", saved);
assert.equal(button.textContent, "00:04");

setting.checked = false;
setting.emit("change");
assert.equal(settings.get("fa.studyTimerAuto"), "off");
timer.show("random/1");
advance(5000);
assert.equal(button.textContent, "00:00");
assert.equal(button.dataset.paused, "true");
button.emit("click");
advance(1000);
assert.equal(button.textContent, "00:01");
timer.clear();
assert.equal(button.hidden, true);
assert.equal(timer.snapshot(), null);
assert.equal(interval, undefined);
console.log("PASS: elapsed time, pause, background and loading pauses, tab restore, and automatic start preference.");
