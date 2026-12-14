export const papers = [
  {
    id: 'research',
    name: 'HybridMAE-Net',
    venue: 'IEEE Access · 2026',
    doi: '10.1109/ACCESS.2026.3755093',
    title: 'Learning from <i>missing pieces.</i>',
    summary:
      'We trained a model to distinguish melanoma from basal cell carcinoma. Reconstructing masked image patches gave it extra practice during training without adding work at prediction time.',
    metric: [0, 92.62, 2],
    sticker: 'puzzle',
    note: '60% of the patches, hidden on purpose',
    result: 'accuracy on 2,302 held-out images from ISIC 2019',
    alt: 'Skin image features split into a classification path and a masked reconstruction path used during training.',
  },
  {
    id: 'busegnet',
    name: 'BUSegNet',
    venue: 'IEEE ICCIT · 2025',
    doi: '10.1109/ICCIT68739.2025.11491069',
    title: 'Seeing through <i>the noise.</i>',
    summary:
      'Breast ultrasound has a grainy texture called speckle. We added simulated speckle to training images and taught the network to look for patterns at several scales.',
    metric: [0, 96.7, 1],
    sticker: 'probe',
    note: 'speckle noise, added on purpose',
    result: 'overall F1 score on the BUSI breast ultrasound dataset',
    alt: 'Ultrasound images pass through three multiscale blocks and a gated classifier for malignant, benign and normal cases.',
  },
  {
    id: 'mime',
    name: 'MIME',
    venue: 'Springer · 2026',
    doi: '10.1007/978-3-032-33805-1_7',
    title: 'When examples <i>are scarce.</i>',
    summary:
      'Some skin cancers were rare in our training data. Generating synthetic examples improved detection more than repeating existing images or giving errors more weight.',
    metric: [11.89, 53.18, 2],
    sticker: 'stamp',
    note: 'new examples for the rarest cancer',
    result: 'F1 score for squamous cell carcinoma on ISIC 2019',
    alt: 'Sampling, synthetic images and loss weighting are compared using an EfficientNetV2-S classifier.',
  },
]

const arrow =
  '<svg class="arrow" viewBox="0 0 120 70" aria-hidden="true"><path pathLength="1" d="M6 62C30 64 66 58 88 34 96 25 101 16 104 6"/><path pathLength="1" d="M92 14 104 5 110 20"/></svg>'
const ring =
  '<svg class="ring" viewBox="0 0 220 80" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M128 9C68 2 12 14 8 40c-4 28 70 36 126 32 50-4 84-16 78-38C206 12 150 4 104 8"/></svg>'

export function studies() {
  return papers
    .map(
      (
        {
          id,
          name,
          venue,
          doi,
          title,
          summary,
          metric,
          result,
          alt,
          sticker,
          note,
        },
        i,
      ) => {
        const slug = name.toLowerCase()
        const image = '/research/' + slug + '.webp'
        const [from, to, digits] = metric
        const count = `<b>${to.toFixed(digits)}</b>%`
        return `<section class="study" id="${id}">
      <div class="copy">
        <small>Medical AI &nbsp; / &nbsp; Paper 0${i + 1} of 03</small>
        <h2>${title}</h2>
        <p>${summary}</p>
        <div class="finding"><strong>${ring}${from ? from + '% <i>→</i> ' : ''}${count}</strong><span>${result}</span></div>
        <a class="action" href="https://doi.org/${doi}" target="_blank" rel="noopener">Read the paper ↗</a>
      </div>
      <figure>
        <figcaption><b>${name}</b> ${venue}</figcaption>
        <button class="diagram" data-full="${image}" data-caption="${name} · ${venue}" aria-label="Enlarge the ${name} diagram"><img src="${image}" alt="${alt}"></button>
        <img class="sticker" src="/${sticker}.webp" alt="">
        <div class="under"><p class="scribble">${arrow}${note}</p><span><button data-full="${image}" data-caption="${name} · ${venue}">Enlarge</button><a href="https://sou-hardo.com/publications/${slug}" target="_blank" rel="noopener">Source ↗</a></span></div>
      </figure>
    </section>`
      },
    )
    .join('')
}
