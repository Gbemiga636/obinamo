export type Reel =
  | {
      kind: "image";
      src: string;
      tag: string;
      caption: string;
    }
  | {
      kind: "video";
      src: string;
      poster: string;
      tag: string;
      caption: string;
    };

const photo = (name: string) => `/images/gallery/${name}.jpg`;

export const reels: Reel[] = [
  {
    kind: "image",
    src: photo("portrait-1"),
    tag: "The Portrait",
    caption: "Two hearts, one forever.",
  },
  {
    kind: "image",
    src: photo("heritage-golden-hour"),
    tag: "Golden Hour",
    caption: "She holds his face like a promise.",
  },
  {
    kind: "video",
    src: "/media/reels/reel-1.mp4",
    poster: "/media/stills/reel-1.jpg",
    tag: "The Arrival",
    caption: "Every step was leading us here.",
  },
  {
    kind: "image",
    src: photo("heritage-swept-away"),
    tag: "Swept Away",
    caption: "He lifts her, and the whole world laughs along.",
  },
  {
    kind: "video",
    src: "/media/reels/reel-2.mp4",
    poster: "/media/stills/reel-2.jpg",
    tag: "The Balcony",
    caption: "Under the arches, we found our always.",
  },
  {
    kind: "image",
    src: photo("heritage-royal-pair"),
    tag: "Royal Pair",
    caption: "Rooted in heritage, crowned in love.",
  },
  {
    kind: "image",
    src: photo("portrait-2"),
    tag: "The Pose",
    caption: "Elegance is choosing each other, every single day.",
  },
  {
    kind: "image",
    src: photo("evening-poise"),
    tag: "Poise",
    caption: "Grace in front, devotion right behind.",
  },
  {
    kind: "video",
    src: "/media/reels/reel-3.mp4",
    poster: "/media/stills/reel-3.jpg",
    tag: "The Staircase",
    caption: "Where the laughter never stopped.",
  },
  {
    kind: "image",
    src: photo("evening-his-view"),
    tag: "His View",
    caption: "Still can't take his eyes off her.",
  },
  {
    kind: "video",
    src: "/media/reels/reel-4.mp4",
    poster: "/media/stills/reel-4.jpg",
    tag: "The Embrace",
    caption: "Held close. Never letting go.",
  },
  {
    kind: "image",
    src: photo("evening-the-look"),
    tag: "The Look",
    caption: "Confidence looks good on us.",
  },
  {
    kind: "image",
    src: photo("evening-throne"),
    tag: "Side by Side",
    caption: "Exactly where we were always meant to be.",
  },
  {
    kind: "video",
    src: "/media/reels/reel-5.mp4",
    poster: "/media/stills/reel-5.jpg",
    tag: "Her Moment",
    caption: "She walked in, and the whole room stood still.",
  },
  {
    kind: "image",
    src: photo("evening-smiles"),
    tag: "Smiles",
    caption: "And then we couldn't keep a straight face.",
  },
  {
    kind: "video",
    src: "/media/reels/reel-6.mp4",
    poster: "/media/stills/reel-6.jpg",
    tag: "The Glance",
    caption: "A love written in quiet glances.",
  },
  {
    kind: "image",
    src: photo("noir-under-the-lights"),
    tag: "Under the Lights",
    caption: "A whole city glowing, and we only see each other.",
  },
  {
    kind: "image",
    src: photo("noir-tender"),
    tag: "Tender",
    caption: "In her hands, he is home.",
  },
  {
    kind: "image",
    src: photo("noir-run-with-me"),
    tag: "Run With Me",
    caption: "Hand in hand, into everything ahead.",
  },
  {
    kind: "image",
    src: photo("noir-victory"),
    tag: "Victory Lap",
    caption: "We said yes. Now we celebrate.",
  },
  {
    kind: "video",
    src: "/media/reels/reel-7.mp4",
    poster: "/media/stills/reel-7.jpg",
    tag: "Forever",
    caption: "And this is only the beginning.",
  },
];

const reelOf = (src: string) =>
  Math.max(
    0,
    reels.findIndex((r) => r.src === src || (r.kind === "video" && r.poster === src)),
  );

const tile = (src: string, opens = src, video?: string) => ({
  src,
  video,
  reel: reelOf(opens),
});

/** Tiles for the scrolling cover wall; `reel` jumps to that reel. */
export const wallTiles: {
  src: string;
  video?: string;
  reel: number;
}[] = [
  tile(photo("portrait-1")),
  tile(photo("heritage-golden-hour")),
  tile("/media/stills/reel-2.jpg"),
  tile(photo("evening-poise")),
  tile("/media/stills/kiss.jpg", "/media/reels/reel-3.mp4"),
  tile(photo("noir-under-the-lights")),
  tile("/media/stills/reel-5.jpg", "/media/stills/reel-5.jpg", "/media/reels/reel-5.mp4"),
  tile(photo("heritage-swept-away")),
  tile("/media/stills/reel-1.jpg"),
  tile(photo("evening-the-look")),
  tile(photo("portrait-2")),
  tile(photo("noir-tender")),
  tile("/media/stills/dining.jpg", "/media/reels/reel-4.mp4"),
  tile(photo("heritage-royal-pair")),
  tile("/media/stills/reel-3.jpg", "/media/stills/reel-3.jpg", "/media/reels/reel-3.mp4"),
  tile(photo("evening-smiles")),
  tile("/media/stills/reel-6.jpg"),
  tile(photo("noir-run-with-me")),
  tile("/media/stills/staircase.jpg", "/media/reels/reel-6.mp4"),
  tile(photo("evening-his-view")),
  tile("/media/stills/reel-4.jpg"),
  tile(photo("noir-victory")),
  tile("/media/stills/hall.jpg", "/media/reels/reel-7.mp4"),
  tile(photo("evening-throne")),
  tile("/media/stills/reel-7.jpg"),
];
