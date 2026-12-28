/*
  The books you have read, shown on the Reading page.

  Each entry:
    type       "book" | "article" | "essay" | "newsletter" | "poem"
    title, author, subtitle (optional)
    source     where it came from (Goodreads, a newspaper, a Substack…)
    url        link to it (optional)
    tags       list of topics
    recommend  true (Yes) or false (No); null until you decide
    why        why you would / wouldn't recommend it
    notes      your own thoughts (optional)
    stars, dateRead  kept from Goodreads for reference; not shown on the page
    image      optional picture for the reading, saved in the images/ folder
    imageCaption  optional line under the picture
*/
window.READINGS = [
  {
    "type": "book",
    "title": "The Femtech Revolution",
    "author": "Bethany Corbin",
    "subtitle": "Harnessing Technology to Supercharge Women's Healthcare",
    "url": "https://www.goodreads.com/book/show/219973547",
    "tags": [],
    "dateRead": "2026-12-28",
    "recommend": null,
    "why": "",
    "source": "Goodreads"
  },
  {
    "type": "book",
    "title": "The MANIAC",
    "author": "Benjamín Labatut",
    "url": "https://www.goodreads.com/book/show/75665931",
    "tags": [],
    "dateRead": "2026-12-26",
    "recommend": null,
    "why": "",
    "source": "Goodreads"
  },
  {
    "type": "book",
    "title": "The Freedom to Be Free",
    "author": "Hannah Arendt",
    "url": "https://www.goodreads.com/book/show/56466514",
    "tags": [],
    "recommend": null,
    "why": "",
    "source": "Goodreads"
  },
  {
    "type": "book",
    "title": "Half of a Yellow Sun",
    "author": "Chimamanda Ngozi Adichie",
    "url": "https://www.goodreads.com/book/show/18749.Half_of_a_Yellow_Sun",
    "tags": [],
    "stars": 4,
    "recommend": null,
    "why": "",
    "source": "Goodreads"
  },
  {
    "type": "book",
    "title": "On Earth We're Briefly Gorgeous",
    "author": "Ocean Vuong",
    "url": "https://www.goodreads.com/book/show/41880609-on-earth-we-re-briefly-gorgeous",
    "tags": [],
    "recommend": null,
    "why": "",
    "source": "Goodreads · Kindle"
  },
  {
    "type": "book",
    "title": "The Surrender Experiment",
    "author": "Michael A. Singer",
    "subtitle": "My Journey into Life's Perfection",
    "url": "https://www.goodreads.com/book/show/23164946-the-surrender-experiment",
    "tags": [],
    "stars": 4,
    "dateRead": "2023-10-31",
    "recommend": null,
    "why": "",
    "source": "Goodreads"
  },
  {
    "type": "book",
    "title": "Reasons to Stay Alive",
    "author": "Matt Haig",
    "url": "https://www.goodreads.com/book/show/25733573-reasons-to-stay-alive",
    "tags": [],
    "stars": 4,
    "recommend": null,
    "why": "",
    "source": "Goodreads"
  },
  {
    "type": "book",
    "title": "Rediscovering Life",
    "author": "Anthony de Mello",
    "subtitle": "Awaken to Reality",
    "url": "https://www.goodreads.com/book/show/13148101-rediscovering-life",
    "tags": [],
    "stars": 4,
    "dateRead": "2023-02-26",
    "recommend": null,
    "why": "",
    "source": "Goodreads"
  },
  {
    "type": "book",
    "title": "The Untethered Soul",
    "author": "Michael A. Singer",
    "subtitle": "The Journey Beyond Yourself",
    "url": "https://www.goodreads.com/book/show/1963638.The_Untethered_Soul",
    "tags": [],
    "dateRead": "2023-04-16",
    "recommend": null,
    "why": "",
    "source": "Goodreads"
  },
  {
    "type": "book",
    "title": "It Didn't Start with You",
    "author": "Mark Wolynn",
    "subtitle": "How Inherited Family Trauma Shapes Who We Are and How to End the Cycle",
    "url": "https://www.goodreads.com/book/show/33573818-it-didn-t-start-with-you",
    "tags": [],
    "dateRead": "2025-07-06",
    "recommend": null,
    "why": "",
    "source": "Goodreads"
  },
  {
    "type": "book",
    "title": "The Midnight Library",
    "author": "Matt Haig",
    "url": "https://www.goodreads.com/book/show/56578056-the-midnight-library",
    "tags": [],
    "dateRead": "2025-07-06",
    "recommend": null,
    "why": "",
    "source": "Goodreads"
  },
  {
    "type": "book",
    "title": "Broken April",
    "author": "Ismail Kadare",
    "url": "https://www.goodreads.com/book/show/17902.Broken_April",
    "tags": [],
    "stars": 5,
    "recommend": null,
    "why": "",
    "source": "Goodreads"
  },
  {
    "type": "book",
    "title": "The Year of Magical Thinking",
    "author": "Joan Didion",
    "url": "https://www.goodreads.com/book/show/7815.The_Year_of_Magical_Thinking",
    "tags": [],
    "stars": 4,
    "dateRead": "2022-12-28",
    "recommend": null,
    "why": "",
    "source": "Goodreads"
  },
  {
    "type": "book",
    "title": "Meditations",
    "author": "Marcus Aurelius",
    "url": "https://www.goodreads.com/book/show/30659.Meditations",
    "tags": [],
    "stars": 4,
    "dateRead": "2020-12-25",
    "recommend": null,
    "why": "",
    "source": "Goodreads"
  },
  {
    "type": "book",
    "title": "Educated",
    "author": "Tara Westover",
    "subtitle": "A Memoir",
    "url": "https://www.goodreads.com/book/show/35133922-educated",
    "tags": [],
    "stars": 5,
    "dateRead": "2020-11-26",
    "recommend": null,
    "why": "",
    "source": "Goodreads"
  },
  {
    "type": "book",
    "title": "The Tattooist of Auschwitz",
    "author": "Heather Morris",
    "url": "https://www.goodreads.com/book/show/38359036-the-tattooist-of-auschwitz",
    "tags": [],
    "stars": 4,
    "recommend": null,
    "why": "",
    "source": "Goodreads"
  },
  {
    "type": "book",
    "title": "I Know Why the Caged Bird Sings",
    "author": "Maya Angelou",
    "url": "https://www.goodreads.com/book/show/13214.I_Know_Why_the_Caged_Bird_Sings",
    "tags": [],
    "recommend": null,
    "why": "",
    "source": "Goodreads · Kindle"
  },
  {
    "type": "book",
    "title": "A Streetcar Named Desire",
    "author": "Tennessee Williams",
    "url": "https://www.goodreads.com/book/show/292289.A_Streetcar_Named_Desire",
    "tags": [],
    "stars": 3,
    "recommend": null,
    "why": "",
    "source": "Goodreads"
  },
  {
    "type": "book",
    "title": "The Book of Longings",
    "author": "Sue Monk Kidd",
    "url": "https://www.goodreads.com/book/show/52698452-the-book-of-longings",
    "tags": [],
    "stars": 3,
    "dateRead": "2022-12-28",
    "recommend": null,
    "why": "",
    "source": "Goodreads"
  },
  {
    "type": "book",
    "title": "The Poet X",
    "author": "Elizabeth Acevedo",
    "url": "https://www.goodreads.com/book/show/33294200-the-poet-x",
    "tags": [],
    "stars": 4,
    "dateRead": "2020-12-03",
    "recommend": null,
    "why": "",
    "source": "Goodreads"
  },
  {
    "type": "book",
    "title": "Explain Pain",
    "author": "David S. Butler",
    "url": "https://www.goodreads.com/book/show/4230910-explain-pain",
    "tags": [],
    "source": "Goodreads · Kindle",
    "recommend": null,
    "why": ""
  },
  {
    "type": "book",
    "title": "Devotions",
    "author": "Mary Oliver",
    "subtitle": "The Selected Poems of Mary Oliver",
    "url": "https://www.goodreads.com/book/show/34272476-devotions",
    "tags": [],
    "source": "Goodreads · Kindle",
    "recommend": null,
    "why": "",
    "notes": "Poems I marked: The World I Live in, Whistling Swans, Loneliness, I Go Down to the Shore, Three Things to Remember, The Poet Compares Human Nature to the Ocean from Which We Came, Don't Hesitate, We Shake with Joy, The Poet with His Face in His Hands."
  },
  {
    "type": "book",
    "title": "What Kind of Woman",
    "author": "Kate Baer",
    "subtitle": "Poems",
    "url": "https://www.goodreads.com/book/show/50997643-what-kind-of-woman",
    "tags": [],
    "source": "Goodreads · Kindle",
    "recommend": null,
    "why": "",
    "notes": "Poems I marked: Transfiguration, Childhood, Bus Stop, For My Daughter on a Bad Day."
  },
  {
    "type": "book",
    "title": "The Source",
    "author": "Tara Swart",
    "subtitle": "The Secrets of the Universe, the Science of the Brain",
    "url": "https://www.goodreads.com/book/show/43453738-the-source",
    "tags": [],
    "source": "Goodreads · Kindle",
    "recommend": null,
    "why": ""
  },
  {
    "type": "book",
    "title": "Mystical Dimensions of Islam",
    "author": "Annemarie Schimmel",
    "tags": [],
    "recommend": null,
    "why": "",
    "source": "Kindle"
  },
  {
    "type": "book",
    "title": "Siddhartha",
    "author": "Hermann Hesse",
    "tags": [],
    "recommend": null,
    "why": "",
    "source": "Kindle"
  },
  {
    "type": "book",
    "title": "Preventing Alzheimer's",
    "author": "William Rodman Shankle",
    "tags": [],
    "recommend": null,
    "why": "",
    "source": "Kindle"
  }
];
