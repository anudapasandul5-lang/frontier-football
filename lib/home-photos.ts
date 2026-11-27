/* Photo refresh, 2026-10-20: cropped exports from the owner's photo folder, none repeated.
   sourceUrl records provenance. The home hero is reserved for video. */
export type HomePhoto = { id: string; src: string; sourceUrl: string; w: number; h: number; alt: string };
/* The big frames that pan across the Moment act. The three -night files are the
   owner's daytime photos relit as night with ChatGPT image editing (owner chose this
   over a colour filter or other photos, 2026-11-28); the originals stay beside them. */
export const marqueePhotos: HomePhoto[] = [
  {
    "id": "DSC_9019",
    "src": "/home/moment-night.webp",
    "sourceUrl": "DSC_9019.jpg",
    "w": 1600,
    "h": 1067,
    "alt": "A defender slides in to block a shot under the floodlights at SZN 6"
  },
  {
    "id": "b622f2e49f1c4e3b7d6804f1fd28fc0b",
    "src": "/home/moment-dusk-night.webp",
    "sourceUrl": "C:/Users/anuda/Desktop/Photos/b622f2e49f1c4e3b7d6804f1fd28fc0b.jpg",
    "w": 1536,
    "h": 1024,
    "alt": "A player in a grey shirt dribbles the ball past players in red and black kits as the referee watches"
  },

  {
    "id": "fcc31e87c59d4c3e2bc18b197272b756",
    "src": "/home/moment-goal-night.webp",
    "sourceUrl": "C:/Users/anuda/Desktop/Photos/fcc31e87c59d4c3e2bc18b197272b756.jpg",
    "w": 1536,
    "h": 1024,
    "alt": "A player in blue shoots at goal as the goalkeeper in orange crouches to save"
  },
  {
    "id": "ashan-kick",
    "src": "/home/moment-kick-night.webp",
    "sourceUrl": "C:/Users/anuda/Desktop/frontier web/d05d95133834959444de4fa14c36e37f.jpg",
    "w": 1536,
    "h": 1024,
    "alt": "A player in a grey shirt winds up to strike the ball while three players in red and white shirts watch"
  }
];
/* The small tilted frames that drift round the headline: football and celebrations only. */
export const markerPhotos: HomePhoto[] = [
  {
    "id": "DSC_8308",
    "src": "/home/marker-1.webp",
    "sourceUrl": "https://drive.google.com/file/d/11TJJVuQtbBInXBTitUIVDFywbsDJt7F6/view",
    "w": 600,
    "h": 400,
    "alt": "Players chase the ball past the net at 4 x 4 Series SZN 6"
  },
  {
    "id": "DSC_8461",
    "src": "/home/marker-2.webp",
    "sourceUrl": "https://drive.google.com/file/d/16whroZQHoGOD355upfRtTvLlyu7ADohN/view",
    "w": 600,
    "h": 900,
    "alt": "A goalkeeper in pink and a referee watch the play at 4 x 4 Series SZN 6"
  },
  {
    "id": "DSC_8128",
    "src": "/home/marker-3.webp",
    "sourceUrl": "https://drive.google.com/file/d/1i5AjB4Tc2f99OM26CoKrzfttRlZdck9u/view",
    "w": 600,
    "h": 796,
    "alt": "A player strikes the ball while a referee looks on at 4 x 4 Series SZN 6"
  },
  {
    "id": "DSC_9142",
    "src": "/home/marker-4.webp",
    "sourceUrl": "https://drive.google.com/file/d/12lXuRUCp0J-_ulAa-dlxIFwRR7lwXTFm/view",
    "w": 600,
    "h": 512,
    "alt": "A player receives an award at the SZN 6 presentation"
  },
  {
    "id": "DSC_9054",
    "src": "/home/marker-5.webp",
    "sourceUrl": "https://drive.google.com/file/d/1Ex_YPJQrVWeV9o-HIyLtqDzoNWXPeEEl/view",
    "w": 600,
    "h": 400,
    "alt": "Players gather in a circle on the pitch at night at SZN 6"
  },
  {
    "id": "DSC_8906",
    "src": "/home/marker-6.webp",
    "sourceUrl": "https://drive.google.com/file/d/1YMC-qdEG6eIOItt4mEm0JxazURouxsmR/view",
    "w": 600,
    "h": 632,
    "alt": "Players in black huddle on the pitch at 4 x 4 Series SZN 6"
  }
];
export const statementPhoto: HomePhoto = {
  "id": "midnight-futsal-under-floodlights",
  "src": "/home/moment-crowd.webp",
  "sourceUrl": "C:/Users/anuda/Desktop/Photos/Midnight Futsal Under Floodlights.png",
  "w": 1536,
  "h": 1024,
  "alt": "A player in a blue number 10 shirt faces the goal on a futsal pitch under floodlights"
};
export const competitionPhotos = {
  "4 x 4 Series": {
    "id": "_DSC4182",
    "src": "/pages/competition-4x4.webp",
    "sourceUrl": "C:/Users/anuda/Desktop/Photos/_DSC4182.png",
    "w": 1600,
    "h": 1200,
    "alt": "Jake, number 10 in black, winds up to shoot as a defender in a yellow bib closes in at the 4 x 4 Series"
  },
  "Division 0": {
    "id": "gaming-lounge-focus",
    "src": "/pages/division-0-lounge.webp",
    "sourceUrl": "C:/Users/anuda/Desktop/Photos/Cinematic Gaming Lounge Focus.png",
    "w": 1024,
    "h": 1536,
    "focus": "50% 42%",
    "alt": "A man in a black shirt grips a glowing white controller as he looks at the screen in a gaming lounge, with a second player behind him"
  }
};
