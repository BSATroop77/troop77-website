(() => {
  const root = document.querySelector("main");
  if (!root || !root.querySelector(".knot-card")) return;

  const idle = (card) => {
    const stage = card.querySelector(".knot-stage");
    const iframe = stage && stage.querySelector("iframe");
    if (iframe) iframe.remove();
    card.classList.remove("is-playing");
    const play = card.querySelector(".knot-play");
    const replay = card.querySelector(".knot-replay");
    if (play) play.hidden = false;
    if (replay) replay.hidden = true;
  };

  const play = (card) => {
    const stage = card.querySelector(".knot-stage");
    if (!stage || !stage.dataset.src) return;
    root.querySelectorAll(".knot-card.is-playing").forEach((other) => {
      if (other !== card) idle(other);
    });
    if (!stage.querySelector("iframe")) {
      const iframe = document.createElement("iframe");
      iframe.src = stage.dataset.src;
      iframe.title = stage.dataset.title || "Knot animation";
      iframe.setAttribute("allowfullscreen", "");
      iframe.setAttribute("allow", "fullscreen");
      iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
      stage.appendChild(iframe);
    }
    card.classList.add("is-playing");
    const playBtn = card.querySelector(".knot-play");
    const replay = card.querySelector(".knot-replay");
    if (playBtn) playBtn.hidden = true;
    if (replay) {
      replay.hidden = false;
      replay.focus();
    }
  };

  const replay = (card) => {
    const stage = card.querySelector(".knot-stage");
    const iframe = stage && stage.querySelector("iframe");
    if (!iframe || !stage.dataset.src) {
      play(card);
      return;
    }
    iframe.src = stage.dataset.src;
  };

  root.addEventListener("click", (event) => {
    const playBtn = event.target.closest(".knot-play");
    const replayBtn = event.target.closest(".knot-replay");
    if (playBtn) {
      event.preventDefault();
      play(playBtn.closest(".knot-card"));
      return;
    }
    if (replayBtn) {
      event.preventDefault();
      replay(replayBtn.closest(".knot-card"));
    }
  });
})();
