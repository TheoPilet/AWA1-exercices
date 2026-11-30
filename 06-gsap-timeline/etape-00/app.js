// Timeline : orchestrer plusieurs éléments dans le temps.
function play() {
  const tl = gsap.timeline();
  tl.from('.first', { x: -90, opacity: 0, duration: 5 })
    .from('.second', { x: 90, opacity: 0, duration: 2 }, '-=.2');
}

document.querySelector('#go').addEventListener('click', play);
play();
