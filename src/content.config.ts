import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

const blog = defineCollection({
  loader: glob({
    base: './src/content/blog',
    pattern: '*.md',
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().optional(),
      author: z.string().optional(),
      cover: image().optional(),
      date: z.coerce.date(),
    }),
})

// Editors can clear any field in the CMS. Treat a cleared field as empty
// instead of failing the build, so their other changes still go live.
const plain = z.coerce.string().nullish().transform((v) => (v ?? '').trim())
// Straight quotes typed in the CMS are shown as curly ones.
const curly = (v: string) => v
  .replace(/(^|[\s([{\u2013\u2014-])'/g, '$1\u2018').replace(/'/g, '\u2019')
  .replace(/(^|[\s([{\u2013\u2014-])"/g, '$1\u201c').replace(/"/g, '\u201d')
const text = plain.transform(curly)
const link = plain.transform((v) => v || '#')
const list = <T extends z.ZodType>(item: T) =>
  z.array(item).nullish().transform((v) => v ?? [])

// Text size choices; anything unknown or cleared counts as Normal.
const sizes = z.object({ title: text, text }).nullish().catch(null).transform((v) => v ?? {})

const buttons = list(
  z.object({
    label: text,
    url: link,
    // Green for main actions; anything else is the outlined style.
    color: plain.transform((v) => (v === 'green' || !v ? 'green' : 'secondary')),
  }),
)

const home = defineCollection({
  loader: glob({ base: './src/content', pattern: 'home.yml' }),
  schema: ({ image }) => {
    const photo = z.preprocess((v) => v || undefined, image().optional())
    const photos = list(z.object({ image: photo, alt: text }))
    return z.object({
      seo: z.object({ title: text, description: text }),
      heading: text,
      logo: photo,
      headingSizes: sizes,
      welcome: z.object({ title: text, text, sizes, actions: buttons, buttons, image: photo, imageAlt: text }),
      pillars: list(z.object({ title: text, text, url: link, linkLabel: text, image: photo, alt: text })),
      accommodation: z.object({
        eyebrow: text,
        title: text,
        text,
        sizes,
        buttons,
        rooms: list(z.object({ name: text, beds: plain, tag: text, price: text, facts: list(text), image: photo, alt: text })),
      }),
      booking: z.object({ show: z.boolean().nullish(), propertyCode: plain }),
      bar: z.object({ eyebrow: text, title: text, text, sizes, buttons, photos }),
      tubing: z.object({ eyebrow: text, title: text, text, price: text, facts: list(z.object({ label: text, text })), sizes, buttons, photos }),
      events: z.object({
        eyebrow: text,
        title: text,
        text,
        sizes,
        board: photo,
        boardTitle: text,
        boardText: text,
        days: list(
          z.object({ day: text, events: list(z.object({ name: text, time: text, text, url: plain })) }),
        ),
      }),
      reviews: z.object({
        eyebrow: text,
        title: text,
        score: text,
        scoreText: text,
        checked: text,
        url: plain,
        linkLabel: text,
        quotes: list(z.object({ text, name: text, date: text })),
      }),
      location: z.object({ eyebrow: text, title: text, text, address: text, directionsUrl: plain }),
      closing: z.object({ title: text, buttons, image: photo, imageAlt: text }),
      social: list(
        z.object({ icon: z.enum(['x', 'facebook', 'instagram', 'email']), url: link }),
      ),
    })
  },
})

const bar = defineCollection({
  loader: glob({ base: './src/content', pattern: 'bar.yml' }),
  schema: ({ image }) => {
    const photo = z.preprocess((v) => v || undefined, image().optional())
    return z.object({
      title: text,
      description: text,
      intro: text,
      image: photo,
      imageAlt: text,
      hoursLabel: text,
      hours: text,
      sections: list(z.object({ title: text, text, image: photo, alt: text })),
      shot: z.object({ label: text, name: text, text, ingredients: list(text) }).nullish(),
      nightsTitle: text,
      nightsText: text,
      closingTitle: text,
      sizes,
    })
  },
})

const hostel = defineCollection({
  loader: glob({ base: './src/content', pattern: 'hostel.md' }),
  schema: ({ image }) =>
    z.object({
      title: text,
      headingSizes: sizes,
      description: text,
      intro: text,
      heroImage: z.preprocess((v) => v || undefined, image().optional()),
      heroAlt: text,
      photos: list(
        z.object({
          image: z.preprocess((v) => v || undefined, image().optional()),
          alt: text,
        }),
      ),
      facilitiesTitle: text,
      facilitiesSizes: sizes,
      facilities: list(z.object({ title: text, items: list(text) })),
      rulesTitle: text,
      rulesSizes: sizes,
      rulesIntro: text,
      warnings: list(z.object({ title: text, text })),
      termsTitle: text,
      terms: list(z.object({ title: text, text })),
    }),
})

// One page per file, at /events/<file name>/.
const events = defineCollection({
  loader: glob({ base: './src/events', pattern: '*.yml' }),
  schema: ({ image }) => z.object({
    title: text,
    headingSizes: sizes,
    description: text,
    intro: text,
    infoSizes: sizes,
    extrasSizes: sizes,
    recommendSizes: sizes,
    infoTitle: text,
    picture: z.preprocess((v) => v || undefined, image().optional()),
    price: text,
    details: list(z.object({ label: text, text })),
    extrasTitle: text,
    extrasText: text,
    extras: list(z.object({ name: text, price: text })),
    recommendTitle: text,
    recommendText: text,
    package: z.object({ title: text, items: list(z.object({ name: text, price: text })), total: text, totalNote: text, note: text }).nullish(),
    // Tours and tubing are 'day'; bar nights are 'night'.
    kind: z.enum(['day', 'night']).nullish().catch('night').transform((v) => v ?? 'night'),
    ctaLabel: text,
    howTitle: text,
    howText: text,
    faqTitle: text,
    faq: list(z.object({ question: text, answer: text })),
    photoFocus: z.enum(['top', 'middle', 'bottom']).nullish().catch('middle').transform((v) => v ?? 'middle'),
    photos: list(
      z.object({
        image: z.preprocess((v) => v || undefined, image().optional()),
        alt: text,
        whole: z.boolean().nullish(),
        credit: text,
        creditUrl: plain,
      }),
    ),
  }),
})

const thankYou = defineCollection({
  loader: glob({ base: './src/content', pattern: 'thank-you.yml' }),
  schema: ({ image }) =>
    z.object({
      title: text,
      text,
      sizes,
      buttonLabel: text,
      image: z.preprocess((v) => v || undefined, image().optional()),
      imageAlt: text,
    }),
})

export const collections = { blog, home, bar, hostel, events, thankYou }
