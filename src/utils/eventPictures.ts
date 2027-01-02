import { getCollection } from 'astro:content';

const pages = new Map((await getCollection('events')).map((e) => [`/events/${e.id}`, e.data]));
export const pageFor = (url: string) => pages.get(url.replace(/\/$/, ''));

// The picture shown for an event on the weekly table: the one chosen on its page, or its first photo.
export const pictureFor = (url: string) => {
  const page = pageFor(url);
  return page && (page.picture ?? page.photos.find((p) => p.image)?.image);
};

// Its description, from the same photo on the event's page, or the event's name.
export const pictureAlt = (url: string) => {
  const page = pageFor(url);
  return page?.photos.find((p) => p.image?.src === pictureFor(url)?.src)?.alt || page?.title || '';
};

// Every photo of an event, starting with the one used for it elsewhere.
export const photosFor = (url: string) => {
  const page = pageFor(url);
  const main = pictureFor(url);
  if (!page || !main) return [];
  const photos = page.photos.filter((p) => p.image);
  const first = photos.find((p) => p.image!.src === main.src);
  return [{ ...first, image: main }, ...photos.filter((p) => p !== first)]
    .map((p) => ({ ...p, image: p.image!, alt: p.alt || page.title }));
};

// Table pictures taken by other people, whose credit goes in the footer.
export const pictureCredits = (days: { events: { url: string }[] }[]) =>
  days.flatMap((d) => d.events).flatMap(({ url }) => {
    const src = pictureFor(url)?.src;
    const photo = src && pageFor(url)!.photos.find((p) => p.image?.src === src && p.credit);
    return photo ? [photo] : [];
  });
