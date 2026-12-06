/**
 * Content types for the journal. Layout and animation code only reads these,
 * so text and photos can be edited in journal.ts without touching components.
 */

/** A piece of copy that still needs a real answer from us. Rendered as a dashed note. */
export type Pending = { pending: string }

/** Any piece of copy: finished text, or a visible placeholder. */
export type Text = string | Pending

export const isPending = (value: unknown): value is Pending =>
  typeof value === 'object' && value !== null && 'pending' in value

export type Photo = {
  /**
   * Base name of the optimized files in public/photos (e.g. "mbg-01" for
   * mbg-01-640.webp / mbg-01-1280.webp / mbg-01-1920.webp).
   * Leave undefined while the photo is not chosen yet: a labelled frame is shown instead.
   */
  file?: string
  /** Original Drive filename, kept for our own records. Never shown on the site. */
  original?: string
  /** Intrinsic width/height (filled in by scripts/optimize-photos.mjs output). */
  width?: number
  height?: number
  /** Shape of the frame on the page, e.g. [4, 3]. The photo is cropped to it; the lightbox shows it whole. */
  frame?: [number, number]
  /** CSS object-position, to keep faces and subjects in frame when cropped. */
  focal?: string
  alt: Text
  caption: Text
  credit?: string
}

export type Section = 'Cover' | 'Introduction' | 'Highlights' | 'Takeaways' | 'Closing'

export type Layout =
  | 'establishing'
  | 'focal'
  | 'strip'
  | 'takeaway-tall'
  | 'takeaway-contrast'
  | 'takeaway-prints'
  | 'closing-collage'

export type Lesson = {
  label: 'Takeaway 01' | 'Takeaway 02' | 'Takeaway 03'
  /** The idea of this takeaway, in our own words. */
  theme: Text
  /** Exact module title as written in the course materials. */
  module: Text
  /** The concept as taught in class (paraphrased), kept apart from our interpretation. */
  concept: Text
}

export type JournalPageData = {
  number: number
  slug: string
  section: Section
  kicker: string
  title: string
  layout: Layout
  photos: Photo[]
  lesson?: Lesson
  paragraphs: Text[]
  /** A short link from a favorite or the closing to a lecture (cited in full under Sources). */
  classLink?: { source: string; note: string }
  fieldNote?: Text
}

export type CoverData = {
  title: string
  subtitle: string
  tagline: string
  authors: Text
  course: string
  institution: string
  date: Text
  photo: Photo
}

export type SourceNote = { label: string; detail: Text }
