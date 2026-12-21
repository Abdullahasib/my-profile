export const papers = [
  {
    id: 'research',
    name: 'HybridMAE-Net',
    venue: 'IEEE Access · 2026',
    doi: '10.1109/ACCESS.2026.3755093',
    title: 'Learning from <i>missing pieces.</i>',
    summary:
      'Melanoma and basal cell carcinoma can look alike. We gave a small classifier a side task while it trained: rebuild the parts of each image we had hidden. The side task is dropped at prediction time, so the model stays light.',
    metric: [0, 98.34, 2],
    sticker: 'puzzle',
    note: '60% of the patches, hidden on purpose',
    result: 'accuracy on the held-out ISIC 2019 MEL vs BCC test set',
    alt: 'Skin image features split into a classification path and a masked reconstruction path used during training.',
  },
  {
    id: 'busegnet',
    name: 'BUSegNet',
    venue: 'IEEE ICCIT · 2025',
    doi: '10.1109/ICCIT68739.2025.11491069',
    title: 'Seeing through <i>the noise.</i>',
    summary:
      'Breast ultrasound is grainy by nature, and that grain, called speckle, can fool a model. So we added speckle to our training images on purpose and built a network that reads each scan at several scales.',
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
      'Squamous cell carcinoma barely appeared in our skin cancer data, and the model almost never caught it. We tried resampling, reweighting errors and generating new images. Only the generated images really helped.',
    metric: [11.89, 53.18, 2],
    sticker: 'stamp',
    note: 'new examples for the rarest cancer',
    result: 'F1 score for squamous cell carcinoma on ISIC 2019',
    alt: 'Sampling, synthetic images and loss weighting are compared using an EfficientNetV2-S classifier.',
  },
]

const arrow =
  '<svg class="arrow" viewBox="0 0 120 70" aria-hidden="true"><path pathLength="1" d="M6 62C30 64 66 58 88 34 96 25 101 16 104 6"/><path pathLength="1" d="M92 14 104 5 110 20"/></svg>'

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
        <div class="finding"><strong>${from ? from + '% <i>→</i> ' : ''}${count}</strong><span>${result}</span></div>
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
