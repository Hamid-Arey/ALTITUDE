/*
 * YOUR WEBSITE STARTS HERE
 * =======================
 * Rename your business and replace the demo media here. No build step needed.
 * Keep quotes, commas, and brackets in place. Paths are relative to index.html.
 * This file is PUBLIC: never put passwords, tokens, or secrets here.
 */
window.SITE_CONFIG = {
  brand: {
    name: "ALTITUDE",
    descriptor: "Aerial stories",
    // Your real email enables email drafts. Empty = copyable project brief.
    email: "",
    location: "Available for your next perspective",
    // Optional full URL, e.g. https://www.instagram.com/yourstudio/
    instagramUrl: "",
  },
  hero: {
    eyebrow: "A new perspective changes everything",
    headingLines: ["Above the", "ordinary."],
    description: "Aerial photography & cinematic films. For places, people, and stories worth seeing differently.",
    image: "assets/images/hero-coast.jpg",
    imageAlt: "Ocean waves breaking along a dark volcanic coastline, seen from above",
    // Optional compressed, silent background MP4. Poster stays as fallback.
    video: "",
    // Optional full showreel MP4 with sound. Empty = photographic visual preview.
    showreelVideo: "",
    showreelPoster: "assets/images/hero-coast.jpg",
  },
  portfolio: {
    eyebrow: "A different way to see",
    title: "Perspective in motion.",
    description: "Wide-open spaces. Intimate details. A collection of views from somewhere a little less ordinary.",
  },
  /*
   * PROJECTS: Duplicate an object to add a project, with a unique id.
   * category: "film" or "photography" controls the portfolio filters.
   * image: thumbnail. images: gallery photos, in display order.
   * video: "assets/videos/your-film.mp4" enables actual video playback.
   * captions: "assets/videos/your-film.en.vtt" optionally adds subtitles.
   * These are illustrative demo projects; replace with your own real work.
   */
  projects: [
    {
      id: "where-land-meets-sea", title: "Where land meets sea",
      category: "film", categoryLabel: "Landscape film",
      location: "The coastline collection",
      image: "assets/images/project-coast.jpg",
      imageAlt: "Blue ocean meeting a rugged green coastline",
      images: ["assets/images/project-coast.jpg", "assets/images/hero-coast.jpg"],
      video: "", captions: "",
      description: "A study of the edge. Ocean textures, quiet shores, and the feeling of seeing a familiar world from an unfamiliar angle.",
    },
    {
      id: "a-little-further", title: "A little further out",
      category: "photography", categoryLabel: "Aerial photography",
      location: "The wilderness collection",
      image: "assets/images/project-mountains.jpg",
      imageAlt: "A winding road through a dramatic green mountain valley",
      images: ["assets/images/project-mountains.jpg"], video: "",
      description: "A moment of stillness in a landscape that feels endless. Natural shapes, changing light, and space to breathe.",
    },
    {
      id: "lines-of-the-city", title: "Lines of the city",
      category: "film", categoryLabel: "Property & architecture",
      location: "The built environment collection",
      image: "assets/images/project-architecture.jpg",
      imageAlt: "The geometric patterns of a city photographed from above",
      images: ["assets/images/project-architecture.jpg"], video: "",
      description: "The geometry of everyday life, reimagined from above. A fresh way to explore the character of a place.",
    },
    {
      id: "into-the-quiet", title: "Into the quiet",
      category: "photography", categoryLabel: "Nature & travel",
      location: "The natural world collection",
      image: "assets/images/project-forest.jpg",
      imageAlt: "A quiet road carving through a dense green forest",
      images: ["assets/images/project-forest.jpg"], video: "",
      description: "Unexpected patterns in the natural world. An invitation to slow down, look closer, and find a different point of view.",
    },
  ],
  services: [
    {
      title: "Aerial photography",
      description: "One frame. A whole new feeling. Striking stills that reveal the scale, character, and beauty of your subject.",
      details: ["Landscape & destination imagery", "Property & architectural photography", "Brand & campaign visuals"],
    },
    {
      title: "Cinematic videography",
      description: "Movement with a purpose. Thoughtfully composed aerial footage that brings a location and its story to life.",
      details: ["Brand & destination films", "Aerial sequences for productions", "Short-form & social content"],
    },
    {
      title: "Property & places",
      description: "Show the bigger picture. Help people understand a space, its surroundings, and what makes it worth exploring.",
      details: ["Real estate & hospitality", "Architecture & development", "Venues & experiences"],
    },
    {
      title: "Creative collaboration",
      description: "Have something different in mind? Let's shape a visual approach around your idea, from the first conversation to the final edit.",
      details: ["Creative planning & shot lists", "Collaborations with agencies & filmmakers", "Tailored photography & film projects"],
    },
  ],
  about: {
    eyebrow: "Behind the perspective",
    heading: ["A little altitude.", "A lot of possibility."],
    description: "The best images make you feel something. A sense of scale. A moment of wonder. The urge to go somewhere new.",
    secondary: "That's the perspective we bring to every project. Combining a considered eye with the freedom of flight, we turn places into stories and a different angle into a lasting impression.",
    image: "assets/images/project-desert.jpg",
    imageAlt: "Soft light revealing the sculptural patterns of golden sand dunes",
  },
  contact: {
    eyebrow: "Your idea. A whole new angle.",
    heading: ["Let's make", "something move."],
    description: "A place to showcase. A story to tell. Something you haven't quite put into words yet. We'd love to hear it.",
    // Optional YOUR server endpoint accepting JSON POST. No backend is included.
    // Empty = email draft with brand.email, or a copyable brief without email.
    // Server must validate, rate-limit, and deliver/store inquiries.
    endpoint: "",
  },
};
