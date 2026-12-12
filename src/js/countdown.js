const hours = document.querySelector("#cd-hours");
if (hours) {
  const minutes = document.querySelector("#cd-minutes");
  const seconds = document.querySelector("#cd-seconds");
  const end = Date.now() + (59 * 3600 + 59 * 60 + 59) * 1000;
  const pad = (n) => String(n).padStart(2, "0");

  const tick = () => {
    const left = Math.max(0, Math.floor((end - Date.now()) / 1000));
    hours.textContent = pad(Math.floor(left / 3600));
    minutes.textContent = pad(Math.floor((left % 3600) / 60));
    seconds.textContent = pad(left % 60);
  };
  tick();
  setInterval(tick, 1000);
}
