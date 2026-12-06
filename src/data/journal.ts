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
  subtitle: 'A HUME 100 Photo Journal from the Makiling Botanic Gardens',
  tagline: 'Turning pages, finding perspectives.',
  authors: { pending: 'Your name as it should appear on the cover' },
  course: 'HUME 100 · Section X2',
  institution: 'University of the Philippines Los Baños',
  date: '25 November 2026',
  photo: ph(
    'cover-canopy',
    MSG_43,
    [4, 5],
    'A dirt path running under a tall, sunlit forest canopy at the Makiling Botanic Gardens.',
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
        'Two students in navy shirts wave beside the stone "Makiling Botanic Gardens" sign at the entrance.',
        'At the gate. The stone sign says Makiling Botanic Gardens, so that is the name this journal uses.',
        '50% 62%',
      ),
      ph(
        'arrival-tickets',
        MSG_43,
        [1, 1],
        'A hand holding entrance tickets printed "Mount Makiling Forest Reserve, ASEAN Heritage Park, Makiling Botanic Gardens".',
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
      'On 25 November 2026 I spent the late morning at the Makiling Botanic Gardens, inside the Mount Makiling Forest Reserve on the UPLB campus. I went as part of our HUME 100 experiential learning activity, to look at a real environment with the ideas from class in mind.',
      'I kept my record in photographs. A picture holds the things I noticed in the moment, including details I would never have written down. Going back through them afterward is what let me connect what I saw on the trail with what we discussed in Modules 2.1 to 2.3.',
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
      'Molawin Creek was my favorite stop. The water ran shallow and fast between grey boulders, some covered in moss, and in the middle of it someone had balanced a little stack of stones that somehow held against the current.',
      { pending: 'Why this was a favorite for you, in your own words (2–3 sentences). For example: what you felt or noticed standing there, or what it reminded you of.' },
    ],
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
      'My other favorites were small. The Medinilla Garden sign explains that five of the Philippines’ Medinilla species grow in the garden, including the critically endangered kapa-kapa, which was first found in the Mount Makiling Forest Reserve and now appears on the new 10-peso coin. Closer to the ground were pink-veined leaves spread through the grass and a plant with red flowers at the foot of a tree.',
      { pending: 'Why these small things became favorites for you (2–3 sentences). For example: did you know about the kapa-kapa and the coin before? What made you stop and photograph the plants on the ground?' },
    ],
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
      module: 'Module 2.2, Nature & Scope of Human Ecology: the environment, man-built and behavioral environments',
      concept:
        'The man-built environment is the natural environment transformed as people adapt it to their needs, and the behavioral environment (values, attitudes, customs) shapes the decisions behind that transformation.',
    },
    paragraphs: [
      'Almost every tree along Philippinensis Row had a small metal tag with its common name, scientific name and family, and a signpost further on pointed to the Dipterocarps, the Palmetum, the Bambusetum and Flora Medica. At first I read the place as wild forest. The labels told me otherwise: someone had chosen what to plant, where, and what visitors should learn from it. Module 2.2 calls this the man-built environment, shaped by the values in the behavioral environment. Here the need being served was not food or shelter but education and conservation. I now look at parks and campuses and ask who decided what grows there, and why.',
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
      module: 'Module 2.3, Nature & Scope of Human Ecology: human–environment interactions',
      concept:
        'The Millennium Ecosystem Assessment (2005) sorts the benefits people get from ecosystems into provisioning, regulating, cultural and supporting services, all tied to human well-being.',
    },
    paragraphs: [
      'The sign at Molawin Creek says the creek is part of a Mount Makiling watershed that supplies water to communities in Laguna, drains into Laguna Lake, and is home to crustaceans, insects and birds. Later on the same walk we passed a picnic area set under the trees. Seeing the two so close together made the ecosystem services framework from Module 2.3 concrete for me. One stretch of forest provides water (provisioning), keeps habitats going for other species (supporting), and gives people somewhere to rest and look around (cultural). I used to think of a "service" as something a person does for you. This visit made me count the ones nature gives without being asked.',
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
        'Umbrellas out at the map. Module 2.1 uses this exact example for how humans respond.',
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
      module: 'Module 2.1, Nature & Scope of Human Ecology: the human system',
      concept:
        'Humans can survive in very different environments because they adapt, respond, control and manipulate their surroundings; the module’s example of responding is using an umbrella when it rains.',
    },
    paragraphs: [
      'It rained during part of the visit, and the photos show how we dealt with it: umbrellas open at the garden map, wet paths, and on the way back from the creek a flight of steep concrete steps where a hand on the step felt safer than trusting your shoes. Module 2.1 describes humans as able to adapt, respond, control and manipulate their environment, and its example of responding is the umbrella in the rain. I found all of these in miniature, down to the handrail someone installed so visitors could reach the water safely. It made me notice how much of daily life is quiet adjustment to a place.',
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
      'Taken together, the three takeaways describe one relationship from three sides. The garden is a place people deliberately shaped and labelled (Module 2.2), it gives back water, habitat and rest whether we notice or not (Module 2.3), and visiting it meant constantly adjusting ourselves to it, from umbrellas to handrails (Module 2.1).',
      { pending: 'Your final reflection (2–3 sentences): what you are taking away from the visit for yourself. Review the drafted text on every page too, and change anything that does not sound like you.' },
    ],
    fieldNote: '12:43 p.m. — last photo of the day',
  },
]

/** Compact source notes shown in the Sources & Credits panel. Never paste whole modules here. */
export const sources: SourceNote[] = [
  {
    label: 'Takeaway 01',
    detail:
      'HUME 100 Module 2.2, "Nature & Scope of Human Ecology": the environment; the man-built and behavioral environments. Lecture slides by Danica Jae B. Sagun, Department of Human and Family Development Studies.',
  },
  {
    label: 'Takeaway 02',
    detail:
      'HUME 100 Module 2.3, "Nature & Scope of Human Ecology": human–environment interactions, including the Millennium Ecosystem Assessment (2005) framework for ecosystem services.',
  },
  {
    label: 'Takeaway 03',
    detail: 'HUME 100 Module 2.1, "Nature & Scope of Human Ecology": the human system (adaptation, response, control, manipulation).',
  },
  {
    label: 'Garden facts',
    detail:
      'Interpretive signs at the Makiling Botanic Gardens photographed during the visit: Philippinensis Row, Medinilla Garden, Molawin Creek and Molave Forest.',
  },
]

export const credits: SourceNote[] = [
  { label: 'Words and journal', detail: { pending: 'Your name' } },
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
  { label: 'Place', detail: 'Makiling Botanic Gardens, Mount Makiling Forest Reserve, University of the Philippines Los Baños.' },
]

export const TOTAL_PAGES = pages.length
