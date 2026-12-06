import type { CoverData, JournalPageData, Photo, SourceNote, Text } from './types.ts'

/*
 * ─────────────────────────────────────────────────────────────────────────────
 *  EDIT THE JOURNAL HERE.
 *
 *  • Anything written as { pending: '...' } shows on the site as a dashed
 *    "To write" note. `npm run check:content` lists every one left and must
 *    report none before submission.
 *  • Photos: `file` is the base name produced by `npm run photos`
 *    (see scripts/photo-selection.json). `frame` is the crop shown on the page;
 *    the lightbox always shows the whole photo.
 *  • Facts about plants and places come only from signs visible in our photos.
 * ─────────────────────────────────────────────────────────────────────────────
 */

const PHONE: [number, number] = [3072, 4080]
const MSG_43: [number, number] = [1536, 2048]
const MSG_TALL: [number, number] = [1152, 2048]

function ph(
  file: string,
  size: [number, number],
  frame: [number, number],
  alt: Text,
  caption: Text,
  focal?: string,
): Photo {
  return { file, width: size[0], height: size[1], frame, alt, caption, focal }
}

export const cover: CoverData = {
  title: 'Leafing Through Makiling',
  subtitle: 'A HUME 100 Photo Journal from the Makiling Botanical Garden',
  tagline: 'Turning pages, finding perspectives.',
  authors: 'Edgar Alan Emmanuel B. Tiamzon III',
  course: 'HUME 100 · Section X2',
  institution: 'University of the Philippines Los Baños',
  date: '25 November 2026',
  photo: ph(
    'cover-canopy',
    MSG_43,
    [4, 5],
    'A dirt path running under a tall, sunlit forest canopy at the Makiling Botanical Garden.',
    'The path in, under the canopy.',
    '50% 60%',
  ),
}

export const pages: JournalPageData[] = [
  {
    number: 1,
    slug: 'beyond-the-classroom',
    section: 'Introduction',
    kicker: 'Field entry 01',
    title: 'Beyond the Classroom',
    layout: 'establishing',
    photos: [
      ph(
        'arrival-sign',
        MSG_TALL,
        [4, 5],
        'Two students in navy shirts wave beside the stone entrance sign of the Makiling Botanical Garden.',
        'At the gate of the Makiling Botanical Garden.',
        '50% 62%',
      ),
      ph(
        'arrival-tickets',
        MSG_43,
        [1, 1],
        'A hand holding entrance tickets printed with "Mount Makiling Forest Reserve, ASEAN Heritage Park" and the garden\'s name.',
        'Entrance tickets: the garden sits inside the Mount Makiling Forest Reserve, an ASEAN Heritage Park.',
        '50% 45%',
      ),
      ph(
        'arrival-map',
        PHONE,
        [1, 1],
        'An illustrated map of the garden under a green roof, showing trails, a creek and a "You are here" marker.',
        'The garden map, my first photo of the day, taken at 11:41 a.m.',
        '50% 55%',
      ),
    ],
    paragraphs: [
      'On 25 November 2026 I spent the late morning at the Makiling Botanical Garden, inside the Mount Makiling Forest Reserve on the UPLB campus, for our HUME 100 experiential learning activity.',
      'I kept my record in photographs. Going back through them afterward is what let me connect what I saw on the trail with what we discussed in class.',
    ],
    fieldNote: '11:41 a.m. — first stop, the map',
  },
  {
    number: 2,
    slug: 'moments-worth-keeping',
    section: 'Highlights',
    kicker: 'Favorite highlight 01',
    title: 'Moments Worth Keeping',
    layout: 'focal',
    photos: [
      ph(
        'creek-wide',
        PHONE,
        [4, 3],
        'Molawin Creek running shallow and brown over grey boulders, with trees and a small concrete structure on the bank.',
        'Molawin Creek. I took more photos here than anywhere else in the garden.',
        '50% 62%',
      ),
      ph(
        'creek-cairn',
        PHONE,
        [1, 1],
        'Fast water around mossy boulders, with a small stack of balanced stones in the middle of the stream.',
        'Someone had balanced a small stack of stones in the middle of the current.',
        '45% 70%',
      ),
      ph(
        'creek-sign',
        PHONE,
        [1, 1],
        'A worn sign reading "Molawin Creek: Discover a valuable ecosystem", propped beside the stream.',
        'The creek sign: "Discover a valuable ecosystem."',
        '55% 75%',
      ),
    ],
    paragraphs: [
      'Molawin Creek stood out to me because of how peaceful it felt compared to the busy campus. I took more photos here than anywhere else, trying to capture the flowing water and the arrangement of the rocks. It was a chance to slow down and enjoy my surroundings without thinking about academic work.',
    ],
    classLink: {
      source: 'Lecture 1.3, Ecology',
      note: 'Naturalist sketching asks us to observe one small piece of nature closely and photograph its details. Without planning it, that is what I did here.',
    },
  },
  {
    number: 3,
    slug: 'the-things-i-almost-missed',
    section: 'Highlights',
    kicker: 'Favorite highlight 02',
    title: 'The Things I Almost Missed',
    layout: 'strip',
    photos: [
      ph(
        'medinilla-sign',
        PHONE,
        [3, 4],
        'A green information board titled "The Medinilla Garden" with photos of pink Medinilla flowers.',
        'The Medinilla Garden sign: five Philippine Medinilla species grow here, the kapa-kapa among them.',
        '30% 40%',
      ),
      ph(
        'ground-leaves',
        PHONE,
        [3, 4],
        'Pink-veined, arrow-shaped leaves scattered across low green ground cover under the trees.',
        'Pink-veined leaves scattered through the ground cover, easy to walk past.',
        '45% 65%',
      ),
      ph(
        'ground-redflower',
        PHONE,
        [3, 4],
        'A low plant with silver-striped leaves and small bright red flowers at the base of a tree trunk.',
        'Silver-striped leaves and red flowers at the foot of a tree. There was no label, so it stays unnamed.',
        '50% 55%',
      ),
    ],
    paragraphs: [
      'The Medinilla Garden sign says five Philippine Medinilla species grow here, including the critically endangered kapa-kapa, first found in Mount Makiling and now on the new 10-peso coin.',
      'I appreciated how much there was to learn from seemingly ordinary plants. Knowing the kapa-kapa is on our coin made me value our native flora more, and it made me look closer at the small plants people usually walk past.',
    ],
    classLink: {
      source: 'Lecture 1.3, Ecology',
      note: 'Many Philippine species, flora included, are found nowhere else. The kapa-kapa is one I can now name.',
    },
  },
  {
    number: 4,
    slug: 'takeaway-01',
    section: 'Takeaways',
    kicker: 'What Makiling Taught Me · I',
    title: 'Nature, Arranged on Purpose',
    layout: 'takeaway-tall',
    photos: [
      ph(
        'label-palosapis',
        PHONE,
        [3, 4],
        'A metal plant label reading "palosapis, Dipterocarpaceae" staked in front of a buttressed tree trunk.',
        'Every tree has a name tag. This one reads palosapis, family Dipterocarpaceae.',
        '50% 70%',
      ),
      ph(
        'signpost',
        MSG_TALL,
        [3, 4],
        'A green signpost pointing to Philippinensis, Dipterocarps, Palmetum, Bambusetum, Flora Medica and Fructus.',
        'A signpost sorting the forest into collections.',
        '50% 55%',
      ),
      ph(
        'label-teak',
        PHONE,
        [1, 1],
        'A label reading "Philippine Teak, Lamiaceae" in front of a young tree on rocky ground.',
        'Philippine Teak, labelled along Philippinensis Row.',
        '40% 75%',
      ),
    ],
    lesson: {
      label: 'Takeaway 01',
      theme: 'A garden is nature that people have decided to keep',
      module: 'Lecture 2.2, Environmental System (Module 2)',
      concept:
        'The man-built environment is the natural environment transformed as people adapt it to their needs, and the behavioral environment (values, attitudes, customs) shapes the decisions behind that transformation.',
    },
    paragraphs: [
      'Almost every tree along Philippinensis Row had a metal tag with its name and family, and a signpost pointed to the Dipterocarps, Palmetum, Bambusetum and Flora Medica. I first read the place as wild forest, but the labels showed that someone had chosen what to plant and what visitors should learn. That is the man-built environment, shaped by the values of the behavioral environment, here serving education and conservation. Now I look at parks and campuses and ask who decided what grows there, and why.',
    ],
  },
  {
    number: 5,
    slug: 'takeaway-02',
    section: 'Takeaways',
    kicker: 'What Makiling Taught Me · II',
    title: 'What a Creek Gives Back',
    layout: 'takeaway-contrast',
    photos: [
      ph(
        'creek-stream',
        MSG_43,
        [3, 4],
        'Molawin Creek flowing between rocks under dense trees.',
        'Water: the creek feeds a Mount Makiling watershed that supplies communities in Laguna.',
        '50% 60%',
      ),
      ph(
        'picnic-area',
        PHONE,
        [3, 4],
        'A shaded clearing with yellow picnic tables among trees and leafy shrubs.',
        'Rest: a picnic area under the trees, further along the same walk.',
        '50% 60%',
      ),
    ],
    lesson: {
      label: 'Takeaway 02',
      theme: 'Counting the benefits I never paid for',
      module: 'Lecture 1.3, Ecology (Module 1)',
      concept:
        'The Millennium Ecosystem Assessment (2005) sorts the benefits people get from ecosystems into provisioning, regulating, cultural and supporting services, all tied to human well-being.',
    },
    paragraphs: [
      'The Molawin Creek sign says the creek is part of a Mount Makiling watershed that supplies water to communities in Laguna and is home to crustaceans, insects and birds. Further along the walk was a picnic area under the trees. Together they made ecosystem services concrete: one stretch of forest provides water (provisioning), keeps habitats going (supporting), and gives people a place to rest (cultural). I now notice the services nature gives without being asked.',
    ],
  },
  {
    number: 6,
    slug: 'takeaway-03',
    section: 'Takeaways',
    kicker: 'What Makiling Taught Me · III',
    title: 'Adapting Without Noticing',
    layout: 'takeaway-prints',
    photos: [
      ph(
        'umbrellas-map',
        MSG_43,
        [4, 5],
        'Two students holding black umbrellas stand in front of the garden map shelter.',
        'Umbrellas out at the map when it rained.',
        '50% 55%',
      ),
      ph(
        'steps-rail',
        PHONE,
        [1, 1],
        'Steep concrete steps with a metal handrail and a warning sign leading down toward the creek.',
        'The steep way down to the water, with a handrail and a warning sign.',
        '45% 70%',
      ),
      ph(
        'steps-climb',
        PHONE,
        [1, 1],
        'Seen from above, a person in shorts climbs wet concrete steps, steadying themself with one hand.',
        'Coming back up: one hand on the steps for balance.',
        '35% 60%',
      ),
    ],
    lesson: {
      label: 'Takeaway 03',
      theme: 'Small adjustments are how people live with a place',
      module: 'Lecture 2.1, Human System, and Lecture 2.4, Interaction System (Module 2)',
      concept:
        'Humans adapt to their environment by responding to it, controlling it and manipulating it. People cope structurally, by changing the things around them, or functionally, by changing how they behave.',
    },
    paragraphs: [
      'It rained during part of the visit. The photos show how we dealt with it: umbrellas out at the garden map, and steep, wet steps with a handrail on the way back from the creek. The umbrellas were a change in our own behavior; the handrail is a change built into the place so visitors can reach the water safely. Both are ways of adapting, and they made me notice how much of daily life is quiet adjustment to a place.',
    ],
  },
  {
    number: 7,
    slug: 'until-the-next-trail',
    section: 'Closing',
    kicker: 'Field entry 07',
    title: 'Until the Next Trail',
    layout: 'closing-collage',
    photos: [
      ph(
        'fructus-pair',
        MSG_43,
        [3, 4],
        'Two students lean on the posts of a green "Fructus" sign in the forest.',
        'At Fructus, one of the last collections on our loop.',
        '50% 60%',
      ),
      ph(
        'molave-board',
        MSG_43,
        [1, 1],
        'A student stands beside the "Molave Forest" information board on a forest slope.',
        'The Molave Forest board: the sign says molave needs 60 years to give planks and boards.',
        '35% 45%',
      ),
      ph(
        'canopy-yellow',
        PHONE,
        [1, 1],
        'Looking up at tall trees, one with a bright yellow-green crown, against a cloudy sky.',
        'Looking up for once.',
        '50% 40%',
      ),
      ph(
        'path-onward',
        MSG_43,
        [2, 1],
        'A long, mossy paved path disappearing into thick forest.',
        'The path continues past where we turned back.',
        '50% 70%',
      ),
    ],
    paragraphs: [
      'Together, the three takeaways show one relationship from three sides: people shaped the garden, it gives back water, habitat and rest, and visiting it meant adjusting to it.',
      'Studying at UPLB, I am surrounded by nature but rarely take time to appreciate it because of my daily routine. This visit made me more observant and helped me see the value of the environment beyond its looks. To anyone visiting, I would say: take your time, notice the small details, and let nature teach you beyond the classroom.',
    ],
    classLink: {
      source: 'Lecture 1.3, Ecology',
      note: 'Of the four kinds of ecosystem services, beauty is only one cultural service. Learning from nature is another.',
    },
    fieldNote: '12:43 p.m. — last photo of the day',
  },
]

/** Compact source notes shown in the Sources & Credits panel. Never paste whole modules here. */
export const sources: SourceNote[] = [
  {
    label: 'Favorites and closing',
    detail:
      'HUME 100 Module 1, Lecture 1.3 "Ecology": naturalist sketching (slides 39–40), uniqueness of Philippine biodiversity (slide 32), and ecosystem services (slide 34).',
  },
  {
    label: 'Takeaway 01',
    detail:
      'HUME 100 Module 2, Lecture 2.2 "Environmental System": the man-built environment (slide 33) and the behavioral environment (slides 38–39).',
  },
  {
    label: 'Takeaway 02',
    detail:
      'HUME 100 Module 1, Lecture 1.3 "Ecology", slide 34: ecosystem services (provisioning, regulating, supporting, cultural), after the Millennium Ecosystem Assessment (2005).',
  },
  {
    label: 'Takeaway 03',
    detail:
      'HUME 100 Module 2, Lecture 2.1 "Human System": adaptation through response, control and manipulation. Lecture 2.4 "Interaction System": structural and functional coping (slide 27) and regulatory adjustments (slide 41).',
  },
  {
    label: 'Garden facts',
    detail:
      'Interpretive signs at the Makiling Botanical Garden, photographed during the visit: Philippinensis Row, Medinilla Garden, Molawin Creek and Molave Forest.',
  },
]

export const credits: SourceNote[] = [
  { label: 'Words and journal', detail: 'Edgar Alan Emmanuel B. Tiamzon III' },
  {
    label: 'Photographs',
    detail: { pending: 'Who took the photos. The phone photos (IMG_…) and the Messenger photos of the two of you may be by different people.' },
  },
  { label: 'Appearing in photos', detail: { pending: 'Name of the friend who appears with you, as they agreed to be credited (or "a classmate")' } },
  {
    label: 'AI assistance',
    detail: {
      pending:
        'Disclosure, following HUME 100 rules on AI use. Suggested: "Website built and first drafts of the text prepared with Claude Code; content reviewed and revised by me."',
    },
  },
  { label: 'Place', detail: 'Makiling Botanical Garden, Mount Makiling Forest Reserve, University of the Philippines Los Baños.' },
]

export const TOTAL_PAGES = pages.length
