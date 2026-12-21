import '@fontsource/instrument-serif/latin-400.css'
import '@fontsource/instrument-serif/latin-400-italic.css'
import '@fontsource-variable/dm-sans/index.css'
import '@fontsource/caveat/latin-600.css'
import './style.css'
import { atmosphere, music } from './effects.js'

// Restore the visitor's preferred colour theme before the story is rendered.
const savedTheme = localStorage.getItem('hasib-theme')
if (savedTheme !== 'light') document.documentElement.classList.add('theme-dark')

import { papers, studies } from './research.js'

const $ = (s) => document.querySelector(s)
$('#studies').outerHTML = studies()
const chapters = [...document.querySelectorAll('section')]
// Split chapter headlines into words so each one can rise in on its own beat.
for (const heading of document.querySelectorAll('section :is(h1, h2)')) {
  let count = 0
  const walk = (node) => {
    for (const child of [...node.childNodes]) {
      if (child.nodeType === Node.ELEMENT_NODE) walk(child)
      if (child.nodeType !== Node.TEXT_NODE) continue
      const pieces = document.createDocumentFragment()
      for (const part of child.textContent.split(/(\s+)/)) {
        if (!part.trim()) {
          pieces.append(part)
          continue
        }
        const word = document.createElement('span')
        word.className = 'word'
        word.style.setProperty('--w', count++)
        word.append(document.createElement('span'))
        word.firstChild.textContent = part
        pieces.append(word)
      }
      child.replaceWith(pieces)
    }
  }
  walk(heading)
}
const names = [
  'Introduction',
  'Growing up',
  'University',
  ...papers.map((p) => p.name),
  'Arché Intelligence Lab',
  'Beyond research',
  'What’s next',
  'Contact',
]
const profiles = {
  LinkedIn: 'https://www.linkedin.com/in/abdulla-al-hasib/',
  'Google Scholar': 'https://scholar.google.com/citations?user=gW_hAZEAAAAJ',
  ORCID: 'https://orcid.org/0009-0002-6326-0419',
  GitHub: 'https://github.com/Abdullahasib',
  ResearchGate: 'https://www.researchgate.net/profile/Md-Abdulla-Hasib',
  Arché: 'https://www.archelab.org/team/abdulla-al-hasib',
}
const contacts =
  '<a class="email" href="mailto:abdullanabin745@gmail.com">abdullanabin745@gmail.com ↗</a>' +
  Object.entries(profiles)
    .map(
      ([name, url]) =>
        `<a target="_blank" rel="noopener" href="${url}">${name} ↗</a>`,
    )
    .join('')
$('.links').innerHTML = contacts
const campus =
  'I grew up in Cumilla and completed my BSc in Computer Science and Engineering at American International University-Bangladesh. As a research assistant to Dr. Mohammad Nasir Uddin, I learned research the slow way: reading papers, preparing datasets, running experiments that failed and improving them. I was also part of TCCE 2025 at Universiti Teknikal Malaysia Melaka.'
const lab =
  'I co-founded Arché Intelligence Lab and serve as Head of Lab Management. I coordinate research, plan projects and bring together people from different technical backgrounds, so young researchers have somewhere to ask questions and learn from mistakes.'
$('#profile').innerHTML = `
  <div class="profile-monogram" aria-hidden="true">AH</div>
  <small>Dhaka, Bangladesh</small><h1>Md. Abdulla Al Hasib</h1>
  <p>AI researcher working on medical image analysis, computer vision and lightweight deep learning.</p>
  <div class="links">${contacts}</div>
  <h3>Background</h3><p>${campus}</p><p>${lab}</p>
  <h3>Publications</h3>
  ${papers.map(({ name, venue, summary, doi }) => `<p><a href="https://doi.org/${doi}" target="_blank" rel="noopener"><strong>${name} ↗</strong></a><br><small>${venue}</small><br>${summary}</p>`).join('')}
  <h3>Open to opportunities</h3><p>${$('#next p').textContent} I’m also open to research internships, joint papers and institutional partnerships for Arché.</p>
  <a class="action" href="#intro">Explore my story →</a>`
const dialog = $('dialog')
function show(html, wide = false) {
  dialog.classList.toggle('wide', wide)
  $('#content').innerHTML = html
  dialog.showModal()
  dialog.scrollTop = 0
}
$('#close').onclick = () => dialog.close()
for (const button of document.querySelectorAll('[data-full]')) {
  const { full, caption } = button.dataset
  button.onclick = () =>
    show(
      `<img class="full" src="${full}" alt="${button.closest('figure').querySelector('img').alt}"><em>${caption}</em>`,
      true,
    )
}
dialog.onclick = (e) => {
  if (e.target === dialog) dialog.close()
}
function album(parent, photos) {
  const el = $(parent + ' .album')
  for (const [id, caption] of photos) {
    const photo = document.createElement('button')
    photo.className = 'print ' + id
    photo.setAttribute('aria-label', 'Enlarge ' + caption)
    photo.innerHTML = `<img src="/photos/${id}.webp" alt="${caption}"><span>${caption}</span>`
    photo.onclick = () =>
      show(
        `<img class="full" src="/photos/${id}.webp" alt="${caption}"><em>${caption}</em>`,
      )
    el.append(photo)
  }
}
album('#university', [
  ['degree', 'Thesis day at AIUB'],
  ['poster', 'Our BioFlex poster'],
  ['team', 'TCCE 2025, Malaysia'],
  ['tcce', 'At UTeM'],
])
album('#life', [
  ['friends', 'Kuala Lumpur, after dark'],
  ['towers', 'Under the Petronas Towers'],
  ['lake', 'A day by the water'],
  ['beach', 'A quiet moment'],
])

let active = 0,
  quick = false,
  position = 0
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const numbering = (n) => String(n + 1).padStart(2, '0')
// Move the existing sound and theme controls into the dashboard sidebar.
const dashboardControls = $('#dashboard-controls')
dashboardControls.append($('#sound'), $('#theme-toggle'))
const dashboardNav = [...document.querySelectorAll('.dashboard-nav a')]
function updateDhakaClock() {
  const now = new Date()
  $('#dhaka-clock').textContent = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Dhaka', hour: '2-digit', minute: '2-digit', hour12: false,
  }).format(now)
  $('#dhaka-date').textContent = new Intl.DateTimeFormat('en', {
    timeZone: 'Asia/Dhaka', weekday: 'long', day: 'numeric', month: 'long',
  }).format(now)
}
updateDhakaClock()
setInterval(updateDhakaClock, 30000)

const stage = $('#stage')
const track = document.createElement('div')
track.id = 'track'
// Each leg has a direction of travel and a corresponding reveal edge.
const paths = [
  [-1, 0.35],
  [1, -0.25],
  [0, -1],
  [-1, 0],
  [1, -0.2],
  [-1, -0.4],
  [1, 0.5],
  [-0.35, 1],
  [-1, 0],
]
// Shorter travel distance makes each chapter quicker to reach on desktop and mobile.
const stride = () => stage.offsetHeight * (reduced.matches ? 1 : 1.25)
const smooth = (t) => t * t * (3 - 2 * t)
function layout() {
  track.style.height = (chapters.length - 1) * stride() + 'px'
  if (!quick) scrollTo({ top: position * stride(), behavior: 'instant' })
  render()
}
$('#story').append(track)
const effects = atmosphere($('#air'), reduced)
$('#progress').innerHTML = `${numbering(0)}<span><i></i></span>${numbering(chapters.length - 1)}`
const meter = $('#progress i')
const last = chapters.length - 1
function render() {
  if (quick) return
  position = Math.min(last, Math.max(0, scrollY / stride()))
  const current = Math.round(position)
  const mobileLayout = matchMedia('(max-aspect-ratio: 6/5)').matches
  chapters.forEach((section, i) => {
    const distance = i - position
    // On narrow screens, never stack two full-screen chapters. iOS Safari
    // can capture the outgoing chapter's text above the incoming chapter.
    const visible = mobileLayout ? i === current : Math.abs(distance) < 1
    section.style.visibility = visible ? 'visible' : 'hidden'
    section.inert = i !== current
    if (!visible) return
    const incoming = distance > 0
    const [x, y] = paths[incoming ? i - 1 : i] ?? [0, 0]
    const amount = reduced.matches || mobileLayout ? 0 : Math.abs(distance)
    const motion = smooth(amount)
    const offset = mobileLayout ? 0 : incoming ? -motion : motion
    section.style.opacity = 1
    section.style.setProperty('--offset', offset)
    section.style.setProperty('--pan-x', (mobileLayout ? 0 : x * offset * 7) + 'vw')
    section.style.setProperty('--pan-y', (mobileLayout ? 0 : y * offset * 7) + 'svh')
    const edge = (1 - motion) * 136 - 18
    const angle = (Math.atan2(x, -y) * 180) / Math.PI
    section.style.maskImage =
      !mobileLayout && incoming && !reduced.matches
        ? `linear-gradient(${angle}deg, black ${edge - 18}%, transparent ${edge + 18}%)`
        : 'none'
  })
  active = current
  document.body.classList.toggle('home-dashboard', active === 0)
  dashboardNav.forEach((link) => {
    const selected = link.hash === '#' + chapters[active].id
    link.classList.toggle('is-current', selected)
    if (selected) link.setAttribute('aria-current', 'page')
    else link.removeAttribute('aria-current')
  })
  document.body.classList.toggle(
    'night',
    chapters[active].classList.contains('dark'),
  )
  document.body.classList.toggle(
    'painted',
    ['intro', 'roots', 'lab', 'next'].includes(chapters[active].id),
  )
  $('#advance span').textContent =
    active === last
      ? 'Back to start'
      : active === 0
        ? 'Scroll or press ↓ to explore'
        : names[active + 1]
  $('#advance b').textContent = active === last ? '↑' : '↓'
  $('#progress').firstChild.data = numbering(active)
  meter.style.transform = 'scaleX(' + (position + 1) / chapters.length + ')'
  effects(position)
}
function go(i, instant = false) {
  dialog.close()
  quick = i === -1
  document.body.classList.toggle('home-dashboard', !quick && i === 0)
  document.documentElement.classList.toggle('quick', quick)
  $('#profile').hidden = !quick
  $('#story').hidden = quick
  $('#toggle span').textContent = quick ? 'Story view' : 'Quick view'
  $('#toggle').href = quick ? '#' + chapters[active].id : '#profile'
  if (quick) {
    document.body.classList.remove('night', 'painted')
    effects(-1)
    music(false)
  }
  scrollTo({
    top: quick ? 0 : i * stride(),
    behavior: instant || reduced.matches ? 'instant' : 'smooth',
  })
  render()
}
function route() {
  const id = location.hash.slice(1)
  go(
    id === 'profile'
      ? -1
      : Math.max(
          0,
          chapters.findIndex((s) => s.id === id),
        ),
    true,
  )
}
document.addEventListener('click', (e) => {
  const link = e.target.closest('a[href^="#"]')
  if (!link) return
  e.preventDefault()
  history.pushState(null, '', link.hash)
  route()
})
history.scrollRestoration = 'manual'
window.onpopstate = route
$('#menu').onclick = $('#progress').onclick = () =>
  show(
    '<h2>Chapters</h2>' +
      chapters
        .map(
          (s, i) =>
            `<a class="row" href="#${s.id}" ${i === active ? 'aria-current="step"' : ''}><small>${numbering(i)}</small>${names[i]}</a>`,
        )
        .join(''),
  )
$('#advance').onclick = () => go((active + 1) % chapters.length)
$('#sound').onclick = () => music($('#sound').ariaPressed !== 'true')

// Accessible light/dark theme switch, with the choice remembered on this device.
const themeButton = $('#theme-toggle')
function setTheme(dark) {
  document.documentElement.classList.toggle('theme-dark', dark)
  themeButton.setAttribute('aria-pressed', String(dark))
  themeButton.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme')
  themeButton.title = dark ? 'Switch to light theme' : 'Switch to dark theme'
  themeButton.querySelector('span').textContent = dark ? '☀' : '◐'
  localStorage.setItem('hasib-theme', dark ? 'dark' : 'light')
}
setTheme(document.documentElement.classList.contains('theme-dark'))
themeButton.onclick = () => setTheme(!document.documentElement.classList.contains('theme-dark'))
// When scrolling stops mid-transition, finish it in the direction of travel.
// A small nudge falls back; anything past a quarter carries on to the next chapter.
let settle,
  lastY = scrollY,
  heading = 0,
  touching = false
function settleChapter() {
  if (quick || touching) return
  const whole = Math.floor(position)
  const part = position - whole
  if (part < 0.01 || part > 0.99) return
  const forward = heading > 0 ? part > 0.25 : part > 0.75
  const target = Math.min(last, whole + Number(forward))
  scrollTo({
    top: target * stride(),
    behavior: reduced.matches ? 'instant' : 'smooth',
  })
}
addEventListener(
  'scroll',
  () => {
    if (scrollY !== lastY) heading = Math.sign(scrollY - lastY)
    lastY = scrollY
    render()
    clearTimeout(settle)
    settle = setTimeout(settleChapter, 180)
  },
  { passive: true },
)
addEventListener('touchstart', () => (touching = true), { passive: true })
addEventListener(
  'touchend',
  () => {
    touching = false
    clearTimeout(settle)
    settle = setTimeout(settleChapter, 180)
  },
  { passive: true },
)
addEventListener('resize', layout)
reduced.onchange = layout
layout()
route()

addEventListener('scrollend', () => {
  if (!quick && (active || location.hash)) {
    history.replaceState(null, '', '#' + chapters[active].id)
  }
})


// Keyboard chapter navigation: keep the portfolio usable without a mouse.
addEventListener('keydown', (event) => {
  if (quick || dialog.open || event.altKey || event.ctrlKey || event.metaKey) return
  const target = event.target
  if (target instanceof HTMLElement && target.closest('input, textarea, select, [contenteditable="true"]')) return

  const keys = ['ArrowDown', 'PageDown', 'ArrowUp', 'PageUp', 'Home', 'End']
  if (!keys.includes(event.key) && !(event.code === 'Space' && !target.closest('button, a'))) return

  event.preventDefault()
  if (event.key === 'Home') {
    go(0)
    return
  }
  if (event.key === 'End') {
    go(last)
    return
  }
  const forward = event.key === 'ArrowDown' || event.key === 'PageDown' || event.code === 'Space'
  const backward = event.key === 'ArrowUp' || event.key === 'PageUp'
  if (forward) go(Math.min(last, active + 1))
  if (backward) go(Math.max(0, active - 1))
})


// Subtle cursor parallax on desktop: artwork and copy respond independently.
const finePointer = matchMedia('(hover: hover) and (pointer: fine)')
let pointerFrame = 0
stage.addEventListener('pointermove', (event) => {
  if (!finePointer.matches || reduced.matches || quick) return
  cancelAnimationFrame(pointerFrame)
  pointerFrame = requestAnimationFrame(() => {
    const bounds = stage.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width - 0.5
    const y = (event.clientY - bounds.top) / bounds.height - 0.5
    const section = chapters[active]
    section.style.setProperty('--mouse-x', (-x * 28).toFixed(2) + 'px')
    section.style.setProperty('--mouse-y', '0px')
  })
})
stage.addEventListener('pointerleave', () => {
  cancelAnimationFrame(pointerFrame)
  chapters[active]?.style.setProperty('--mouse-x', '0px')
  chapters[active]?.style.setProperty('--mouse-y', '0px')
})
