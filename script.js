const nav = document.querySelector('.nav')
const toggle = document.querySelector('.nav-toggle')
if (toggle) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open')
    toggle.setAttribute('aria-expanded', String(open))
  })
}

const carousel = document.querySelector('[data-carousel]')
if (carousel) {
  const track = carousel.querySelector('.carousel-track')
  const prev = carousel.querySelector('.prev')
  const next = carousel.querySelector('.next')
  let index = 0
  const items = track.children
  const move = (i) => {
    index = (i + items.length) % items.length
    track.style.transform = `translateX(-${index * 100}%)`
  }
  prev.addEventListener('click', () => move(index - 1))
  next.addEventListener('click', () => move(index + 1))
  let auto = setInterval(() => move(index + 1), 5000)
  carousel.addEventListener('mouseenter', () => clearInterval(auto))
  carousel.addEventListener('mouseleave', () => auto = setInterval(() => move(index + 1), 5000))
}