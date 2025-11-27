// Whitelisted trusted domains
export const SAFE_DOMAINS = [
  // AI tools
  "openai.com",
  "chat.openai.com",
  "claude.ai",
  "anthropic.com",
  "gemini.google.com",
  "ai.google.dev",
  "copilot.microsoft.com",

  // Social
  "discord.com",
  "discord.gg",
  "twitter.com",
  "x.com",
  "instagram.com",

  // Dev
  "github.com",
  "gitlab.com",
  "bitbucket.org",
  "stackoverflow.com",
  "developer.mozilla.org",
  "npmjs.com",

  // Media
  "youtube.com",
  "youtu.be",
  "twitch.tv",
  "vimeo.com",

  // Learning
  "wikipedia.org",
  "freecodecamp.org",
  "coursera.org",
  "udemy.com",
  "khanacademy.org",
  "medium.com",

  // Storage / Utils
  "drive.google.com",
  "pastebin.com",
  "gist.github.com",
  "imgur.com",
  "cloudflare.com",

  // Forums
  "reddit.com",
  "redd.it"
];

// extract domain helper
export function extractDomain(url) {
  try {
    return new URL(url).hostname.replace("www.", "");
  } catch {
    return null;
  }
}

// returns true ONLY if link is suspicious
export function isSuspiciousLink(text) {
  const linkRegex = /(https?:\/\/[^\s]+)/g;
  const links = text.match(linkRegex);
  if (!links) return false;

  return links.some(link => {
    const domain = extractDomain(link);
    if (!domain) return true;
    return !SAFE_DOMAINS.some(safe => domain.endsWith(safe));
  });
}
