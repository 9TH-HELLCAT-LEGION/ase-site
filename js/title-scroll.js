// browser-tab title cycler — visible "scrolling text" in the tab
(() => {
  const MESSAGES = [
    '9TH // PMC // OMEGA COMMS // 0ASW-0618 // UNCLASSIFIED',
    '9TH // OPERATIONAL',
    '9TH // PVP ONLY // THE WARFIGHTING SOCIETY AND THE ZERO LINE',
    '9TH // FIGHT AS ONE',
    '9TH // EST. 2026',
  ];

  let idx = 0;

  const cycle = () => {
    document.title = MESSAGES[idx % MESSAGES.length];
    idx++;
  };

  cycle();
  setInterval(cycle, 3000);
})();
