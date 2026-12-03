/* Written by syfer-pay/scripts/configure-apps.mjs from syfer-pay/catalog.json: edit that file instead. */
window.SYFER = {
  "site": "https://syfer.fun",
  "api": "https://syfer-pay.0xsyfer.workers.dev",
  "publicKey": {
    "kty": "EC",
    "crv": "P-256",
    "x": "OCsvBDplqDr18yH7I-JCHzfblOgvfhHvZdPSPQJ9Kyk",
    "y": "lMfkn4U-8QpWBIj7o58JPsP32A0j7oWBWkbYw0fW62s"
  },
  "suite": {
    "name": "Fusion",
    "tagline": "Every Syfer app, Pro, one price.",
    "monthly": 24,
    "lifetime": 199
  },
  "apps": {
    "aurora": {
      "name": "Aurora",
      "tagline": "Your X agent that replies like you.",
      "color": "#7AA8FF",
      "accent": "#3DF5B5",
      "monthly": 12,
      "lifetime": 99,
      "limits": {
        "reply": 10,
        "action": 40,
        "test": 10
      },
      "labels": {
        "reply": "AI replies",
        "action": "autopilot actions",
        "test": "test replies",
        "models": "Sonnet and Opus",
        "bookmarks": "AI bookmarks"
      },
      "free": [
        "10 AI replies a day, in your voice",
        "40 autopilot actions a day",
        "Manual mode in every reply box",
        "Haiku brain (bring your own key)"
      ],
      "pro": [
        "Unlimited AI replies",
        "Unlimited autopilot: likes, replies, follows, reposts",
        "Sonnet and Opus brains",
        "AI bookmarks that train your feed"
      ],
      "repo": "https://github.com/0xSyfer/Aurora",
      "store": null,
      "extensionId": "kdafjnanmmneifepbaakpojagjooomeo"
    },
    "flock": {
      "name": "Flock",
      "tagline": "Spot crypto cults before they trend.",
      "color": "#FFC233",
      "accent": "#F29A12",
      "monthly": 12,
      "lifetime": 99,
      "limits": {
        "alert": 2,
        "radar": 10
      },
      "labels": {
        "alert": "alerts",
        "radar": "radar rows",
        "ranges": "The 1H, 6H and 7D charts",
        "most": "Most shilled",
        "scan": "Scan X",
        "fast": "Fast pace"
      },
      "free": [
        "Live radar: top 10 tickers on X",
        "$TICKER pills next to every name",
        "Glass card with the 1D chart",
        "2 alerts a day"
      ],
      "pro": [
        "Every alert: cults forming, surges, X trends",
        "Full radar, every ticker",
        "1H, 6H and 7D charts",
        "Most shilled token per account",
        "Scan X on demand and Fast pace"
      ],
      "repo": "https://github.com/0xSyfer/Flock",
      "store": null,
      "extensionId": "eiellcpnenelcooihndembhafmpncmhm"
    },
    "snip": {
      "name": "Snip",
      "tagline": "Unfollow the dead weight. Remove the fakes.",
      "color": "#FF3347",
      "accent": "#D4183A",
      "monthly": 6,
      "lifetime": 39,
      "limits": {
        "unfollow": 25,
        "remove": 10
      },
      "labels": {
        "unfollow": "unfollows",
        "remove": "follower removals",
        "reach": "Everything that hurts reach",
        "unfollowers": "Who unfollowed you",
        "history": "Follow again",
        "csv": "CSV export"
      },
      "free": [
        "Full scan of who you follow",
        "Every quick pick: non-followers, ghosts, eggs",
        "Fake follower check with proof",
        "25 unfollows and 10 removals a day"
      ],
      "pro": [
        "Unlimited unfollows and removals",
        "Everything that hurts reach, in one click",
        "Who unfollowed you",
        "History with Follow again",
        "CSV export of every list"
      ],
      "repo": "https://github.com/0xSyfer/Snip",
      "store": null,
      "extensionId": "fmoamnbgdkhhodcenodclojpalijcjpb"
    },
    "sniff": {
      "name": "Sniff",
      "tagline": "A truth score on every X account.",
      "color": "#7C5CFF",
      "accent": "#5B3FE0",
      "monthly": 6,
      "lifetime": 39,
      "limits": {
        "deep": 3
      },
      "labels": {
        "deep": "deep sniffs",
        "price": "The fair price and verdict",
        "proof": "The proof"
      },
      "free": [
        "A truth score on every profile picture",
        "The quick audit: 6 checks",
        "3 deep sniffs a day"
      ],
      "pro": [
        "Unlimited deep sniffs",
        "Fair price per post and Book / Don't book",
        "The proof: farms, batches, reply rings",
        "Suspension recheck after 21 days"
      ],
      "repo": "https://github.com/0xSyfer/Sniff",
      "store": null,
      "extensionId": null
    },
    "pyre": {
      "name": "Pyre",
      "tagline": "Burn the replies killing your reach.",
      "color": "#FF6A26",
      "accent": "#E8380F",
      "monthly": 9,
      "lifetime": 49,
      "limits": {
        "burn": 150
      },
      "labels": {
        "burn": "deletions",
        "guard": "Guard",
        "fast": "Fast pace"
      },
      "free": [
        "Drop your X archive, get the full diagnosis",
        "Pyre Brain learns your noise",
        "Triage and explorer",
        "150 deletions a day"
      ],
      "pro": [
        "Unlimited deletions with Torch autopilot",
        "Guard: a live score in X's reply box",
        "Fast pace, up to 30,000 a day"
      ],
      "repo": "https://github.com/0xSyfer/Pyre",
      "store": null,
      "extensionId": null
    }
  }
};
