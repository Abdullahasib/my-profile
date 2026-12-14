import '@fontsource/instrument-serif/latin-400.css'
import '@fontsource/instrument-serif/latin-400-italic.css'
import '@fontsource-variable/dm-sans/index.css'
import '@fontsource/caveat/latin-600.css'
import './style.css'
import { atmosphere, music } from './effects.js'

const $ = (s) => document.querySelector(s)
const chapters = [...document.querySelectorAll('section')]
const names = [
  'Introduction',
  'Growing up',
  'University',
  'Research',
  'Arché Intelligence Lab',
  'Beyond research',
  'What’s next',
  'Contact',
]
const papers = [
  [
    'HybridMAE-Net',
    'Lightweight Skin Lesion Classification with MAE-Inspired Auxiliary Masked Reconstruction',
    'IEEE Access · Accepted for publication',
    'Can a small model learn to recognise a skin lesion by also learning to reconstruct hidden parts of the image?',
  ],
  [
    'BUSegNet',
    'A Speckle-Aware Multi-Scale CNN with Noise Modeling and Gated Calibration for Breast Ultrasound Diagnosis',
    'IEEE conference proceedings · Published',
    'What happens when we teach a network to account for the grainy texture in breast ultrasound images?',
  ],
  [
    'MIME',
    'Multi-Strategy Imbalance Mitigation Engine for Skin Cancer Classification',
    'Springer conference proceedings · Published',
    'How can we help a classifier learn about skin cancers that appear less often in the training data?',
  ],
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
  '<a class="email" href="mailto:mdabdulla.alhasib@gmail.com">mdabdulla.alhasib@gmail.com ↗</a>' +
  Object.entries(profiles)
    .map(
      ([name, url]) =>
        `<a target="_blank" rel="noopener" href="${url}">${name} ↗</a>`,
    )
    .join('')
$('.links').innerHTML = contacts
const campus =
  'I completed my BSc in Computer Science and Engineering at American International University-Bangladesh. As a research assistant with Dr. Mohammad Nasir Uddin, I learned to sit with failed experiments and ask better questions. One highlight was TCCE 2025 at Universiti Teknikal Malaysia Melaka, Malaysia.'
const outside =
  'At AIUB, I was a photographer and organiser with the Photography Club. I still play football and badminton, cheer for Messi, Barça and Argentina, and get lost in science fiction and classics. I want to build a career and still have time to see the world.'
const lab =
  'I co-founded Arché Intelligence Lab and serve as Head of Lab Management. I coordinate research, plan projects and bring people from different technical backgrounds together.'
$('#profile').innerHTML = `
  <img src="/photos/lake.webp" alt="Md. Abdulla Al Hasib">
  <small>Dhaka, Bangladesh</small><h1>Md. Abdulla Al Hasib</h1>
  <p>AI researcher working on medical image analysis, computer vision and lightweight deep learning.</p>
  <div class="links">${contacts}</div>
  <h3>Background</h3><p>${campus}</p><p>${lab}</p>
  <h3>Publications</h3>
  ${papers.map(([name, title, status]) => `<p><strong>${name}</strong> — ${title}<br><small>${status}</small></p>`).join('')}
  <h3>Open to opportunities</h3><p>${$('#next p').textContent} I’m also open to research internships, joint papers and institutional partnerships for Arché.</p>
  <a class="action" href="#intro">Explore my story →</a>`
const dialog = $('dialog')
function show(html) {
  $('#content').innerHTML = html
  dialog.showModal()
  dialog.scrollTop = 0
}
$('#close').onclick = () => dialog.close()
dialog.onclick = (e) => {
  if (e.target === dialog) dialog.close()
}
$('#papers').innerHTML = papers
  .map(
    ([name, , status], i) =>
      `<button data-paper="${i}">${name}<span>${status.split(' · ')[0].replace(' proceedings', '')}</span>＋</button>`,
  )
  .join('')
document.querySelectorAll('[data-paper]').forEach(
  (btn) =>
    (btn.onclick = () => {
      const [name, title, status, question] = papers[btn.dataset.paper]
      show(
        `<small>${status}</small><h2>${name}</h2><strong>${title}</strong><p>${question}</p><a class="action" target="_blank" rel="noopener" href="${profiles['Google Scholar']}">My Google Scholar ↗</a>`,
      )
    }),
)
for (const key of ['campus', 'outside']) {
  $(`[data-open="${key}"]`).onclick = (e) =>
    show(
      `<h2>${e.currentTarget.textContent.slice(0, -2)}</h2><p>${key === 'campus' ? campus : outside}</p>`,
    )
}

function album(parent, photos) {
  let index = 0
  const el = $(parent + ' .album')
  el.innerHTML =
    photos
      .map(
        ([id, caption]) =>
          `<button class="print" aria-label="Enlarge ${caption}"><img src="/photos/${id}.webp" alt="${caption}">${caption}</button>`,
      )
      .join('') +
    '<div><button aria-label="Previous photo">←</button><span></span><button aria-label="Next photo">→</button></div>'
  function turn(direction) {
    index = (index + direction + photos.length) % photos.length
    el.querySelector('span').textContent = index + 1 + ' / ' + photos.length
    el.querySelectorAll('.print').forEach((card, i) => {
      const depth = (i - index + photos.length) % photos.length
      card.style.setProperty('--d', depth)
      card.style.zIndex = photos.length - depth
      card.inert = depth !== 0
      card.onclick = () =>
        show(
          `<img class="full" src="${card.firstChild.src}" alt="${photos[i][1]}"><em>${photos[i][1]}</em>`,
        )
    })
  }
  el.querySelector('div button').onclick = () => turn(-1)
  el.querySelector('div button:last-child').onclick = () => turn(1)
  turn(0)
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
track.innerHTML = chapters.map(() => '<div></div>').join('')
$('#story').append(track)
const effects = atmosphere($('#air'), reduced)
let renderModel
function render() {
  if (quick) return
  position = Math.min(7, Math.max(0, scrollY / stage.offsetHeight))
  const current = Math.round(position)
  chapters.forEach((section, i) => {
    const distance = i - position
    const visible = Math.abs(distance) < 1
    section.style.visibility = visible ? 'visible' : 'hidden'
    section.inert = i !== current
    if (!visible) return
    const fade = Math.max(0, Math.min(1, (distance - 0.15) / 0.7))
    section.style.opacity = reduced.matches ? Number(i === current) : 1 - fade
    section.style.setProperty('--offset', reduced.matches ? 0 : distance)
  })
  active = current
  document.body.classList.toggle(
    'night',
    chapters[active].classList.contains('dark'),
  )
  document.body.classList.toggle('painted', [0, 1, 4, 6].includes(active))
  $('#advance span').textContent =
    active === 7
      ? 'Back to start'
      : active === 0
        ? 'Scroll to explore'
        : names[active + 1]
  $('#advance b').textContent = active === 7 ? '↑' : '↓'
  $('#progress').innerHTML =
    numbering(active) +
    '<span><i style="width:' +
    (active + 1) * 12.5 +
    '%"></i></span>08'
  effects(position)
  if (position > 1.5 && !renderModel) {
    renderModel = import('./model.js').then((m) =>
      m.init($('#model'), () => (quick ? 0 : position), reduced),
    )
  }
}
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
  scrollTo({
    top: quick ? 0 : i * stage.offsetHeight,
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
$('#advance').onclick = () => go((active + 1) % 8)
$('#sound').onclick = () => music($('#sound').ariaPressed !== 'true')
addEventListener('scroll', render, { passive: true })
addEventListener('resize', () => {
  if (!quick && Math.abs(scrollY - stage.offsetHeight * active) > 1)
    go(active, true)
})
reduced.onchange = render
route()

addEventListener('scrollend', () => {
  if (!quick && (active || location.hash)) {
    history.replaceState(null, '', '#' + chapters[active].id)
  }
})
