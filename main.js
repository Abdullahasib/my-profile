import '@fontsource/instrument-serif/latin-400.css'
import '@fontsource/instrument-serif/latin-400-italic.css'
import '@fontsource-variable/dm-sans/index.css'
import '@fontsource/caveat/latin-600.css'
import './style.css'
import { atmosphere, music } from './effects.js'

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
  <img src="/photos/lake.webp" alt="Md. Abdulla Al Hasib">
  <small>Dhaka, Bangladesh</small><h1>Md. Abdulla Al Hasib</h1>
  <p>AI researcher working on medical image analysis, computer vision and lightweight deep learning.</p>
  <div class="links">${contacts}</div>
  <h3>Background</h3><p>${campus}</p><p>${lab}</p>
  <h3>Publications</h3>
  ${papers.map(({ name, venue, summary, doi }) => `<p><a href="https://doi.org/${doi}" target="_blank" rel="noopener"><strong>${name} ↗</strong></a><br><small>${venue}</small><br>${summary}</p>`).join('')}
  <h3>What I’m working towards</h3><p>${$('#next p').textContent} I’m interested in research collaborations, joint papers and projects that help Arché support emerging researchers.</p>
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
const compactScreen = matchMedia('(max-aspect-ratio: 6/5)')
// Shorter chapter distance means less scrolling on phones and desktops.
const stride = () => stage.offsetHeight * (reduced.matches || compactScreen.matches ? 1 : 0.96)
const smooth = (t) => t * t * (3 - 2 * t)
function layout() {
  track.style.height = (chapters.length - 1) * stride() + 'px'
  if (!quick) scrollTo({ top: position * stride(), behavior: 'instant' })
  render()
}
$('#story').append(track)
const effects = atmosphere($('#air'), reduced)
$('#progress').innerHTML = '01<span><i></i></span>10'
const meter = $('#progress i')
const last = chapters.length - 1
function render() {
  if (quick) return
  position = Math.min(last, Math.max(0, scrollY / stride()))
  const current = Math.round(position)
  chapters.forEach((section, i) => {
    const distance = i - position
    const visible = Math.abs(distance) < 1
    section.style.visibility = visible ? 'visible' : 'hidden'
    section.inert = i !== current
    if (!visible) return
    const incoming = distance > 0
    const [x, y] = paths[incoming ? i - 1 : i] ?? [0, 0]
    const amount = reduced.matches ? 0 : Math.abs(distance)
    const motion = smooth(amount)
    const offset = incoming ? -motion : motion
    section.style.opacity = reduced.matches ? Number(i === current) : 1
    section.style.setProperty('--offset', offset)
    section.style.setProperty('--pan-x', x * offset * 7 + 'vw')
    section.style.setProperty('--pan-y', y * offset * 7 + 'svh')
    const edge = (1 - motion) * 136 - 18
    const angle = (Math.atan2(x, -y) * 180) / Math.PI
    section.style.maskImage =
      incoming && !reduced.matches && !compactScreen.matches
        ? `linear-gradient(${angle}deg, black ${edge - 18}%, transparent ${edge + 18}%)`
        : 'none'
  })
  active = current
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
        ? 'Scroll to explore'
        : names[active + 1]
  $('#advance b').textContent = active === last ? '↑' : '↓'
  $('#progress').firstChild.data = numbering(active)
  meter.style.transform = 'scaleX(' + (position + 1) / chapters.length + ')'
  effects(position)
}
let moveFrame = 0
function moveTo(target, instant = false) {
  cancelAnimationFrame(moveFrame)
  moveFrame = 0
  if (instant) {
    scrollTo({ top: target, behavior: 'instant' })
    return
  }
  const start = scrollY
  const distance = target - start
  if (Math.abs(distance) < 2) return
  const duration = matchMedia('(hover: none) and (pointer: coarse)').matches ? 560 : 720
  const began = performance.now()
  const ease = (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
  const step = (now) => {
    const progress = Math.min(1, (now - began) / duration)
    scrollTo(0, start + distance * ease(progress))
    if (progress < 1) moveFrame = requestAnimationFrame(step)
    else moveFrame = 0
  }
  moveFrame = requestAnimationFrame(step)
}
addEventListener('wheel', () => {
  if (moveFrame) {
    cancelAnimationFrame(moveFrame)
    moveFrame = 0
  }
}, { passive: true })
addEventListener('touchstart', () => {
  if (moveFrame) {
    cancelAnimationFrame(moveFrame)
    moveFrame = 0
  }
}, { passive: true })

function go(i, instant = false) {
  dialog.close()
  quick = i === -1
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
  moveTo(quick ? 0 : i * stride(), instant || reduced.matches)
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
// When scrolling stops mid-transition, finish it in the direction of travel.
// A small nudge falls back; anything past a quarter carries on to the next chapter.
let settle,
  renderFrame = 0,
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
  moveTo(target * stride(), reduced.matches)
}
addEventListener(
  'scroll',
  () => {
    if (scrollY !== lastY) heading = Math.sign(scrollY - lastY)
    lastY = scrollY
    if (!renderFrame) {
      renderFrame = requestAnimationFrame(() => {
        renderFrame = 0
        render()
      })
    }
    if (!compactScreen.matches) {
      clearTimeout(settle)
      settle = setTimeout(settleChapter, 220)
    }
  },
  { passive: true },
)
// Mobile: convert each deliberate vertical swipe into exactly one chapter move.
let touchStartY = 0
let touchStartX = 0
let touchHandled = false
if (matchMedia('(hover: none) and (pointer: coarse)').matches) {
  stage.style.touchAction = 'none'
  stage.addEventListener('touchstart', (event) => {
    if (event.touches.length !== 1) return
    touchStartY = event.touches[0].clientY
    touchStartX = event.touches[0].clientX
    touchHandled = false
    touching = true
  }, { passive: true })
  stage.addEventListener('touchmove', (event) => {
    if (event.touches.length === 1 && Math.abs(event.touches[0].clientY - touchStartY) > 12) {
      event.preventDefault()
    }
  }, { passive: false })
  stage.addEventListener('touchend', (event) => {
    if (touchHandled) return
    const touch = event.changedTouches[0]
    const dy = touch.clientY - touchStartY
    const dx = touch.clientX - touchStartX
    if (Math.abs(dy) > 55 && Math.abs(dy) > Math.abs(dx) * 1.2) {
      touchHandled = true
      clearTimeout(settle)
      go(Math.max(0, Math.min(last, active + (dy < 0 ? 1 : -1))))
    }
    touching = false
  }, { passive: true })
}
addEventListener('touchstart', () => (touching = true), { passive: true })
addEventListener(
  'touchend',
  () => {
    touching = false
    if (!compactScreen.matches) {
      clearTimeout(settle)
      settle = setTimeout(settleChapter, 220)
    }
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


// Mouse parallax intentionally disabled: keep the opening scene stable.
const intro = $('#intro')
intro.style.setProperty('--mouse-x', '0px')
intro.style.setProperty('--mouse-y', '0px')
addEventListener('keydown', (event) => {
  if (dialog.open) {
    if (event.key === 'Escape') dialog.close()
    return
  }
  if (event.altKey || event.ctrlKey || event.metaKey) return
  const forward = ['ArrowDown', 'ArrowRight', 'PageDown', ' '].includes(event.key)
  const backward = ['ArrowUp', 'ArrowLeft', 'PageUp'].includes(event.key)
  if (event.key === 'Home') {
    event.preventDefault()
    go(0)
  } else if (event.key === 'End') {
    event.preventDefault()
    go(last)
  } else if (forward || backward) {
    event.preventDefault()
    if (quick) go(0)
    else go(Math.max(0, Math.min(last, active + (forward ? 1 : -1))))
  }
})


// Live Dhaka clock: uses the visitor's device clock, formatted in Bangladesh time.
const dhakaTime = $('#dhaka-time')
const dhakaDate = $('#dhaka-date')
if (dhakaTime && dhakaDate) {
  const dhakaTimeFormat = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Dhaka',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  })
  const dhakaDateFormat = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Dhaka',
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
  const updateDhakaClock = () => {
    const now = new Date()
    dhakaTime.textContent = dhakaTimeFormat.format(now)
    dhakaTime.dateTime = now.toISOString()
    dhakaDate.textContent = dhakaDateFormat.format(now) + ' · UTC+6'
  }
  updateDhakaClock()
  setInterval(updateDhakaClock, 1000)
}
