const express = require('express');
const fetch = require('node-fetch');
const router = express.Router();

// Simple in-memory cache so we don't hammer GitHub's API on every page load
const cache = new Map();
const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes

async function cachedJson(key, url, options = {}) {
  const hit = cache.get(key);
  if (hit && Date.now() - hit.time < CACHE_TTL_MS) return hit.data;

  const res = await fetch(url, {
    ...options,
    headers: {
      'User-Agent': 'devpro-portfolio',
      Accept: 'application/vnd.github+json',
      ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
      ...options.headers,
    },
  });

  if (!res.ok) {
    throw new Error(`Upstream request failed (${res.status}) for ${url}`);
  }

  const data = await res.json();
  cache.set(key, { data, time: Date.now() });
  return data;
}

// GET /api/github/:username/profile -> basic profile + repo/follower counts
router.get('/:username/profile', async (req, res) => {
  const { username } = req.params;
  try {
    const profile = await cachedJson(`profile:${username}`, `https://api.github.com/users/${username}`);
    res.json({
      login: profile.login,
      name: profile.name,
      bio: profile.bio,
      avatarUrl: profile.avatar_url,
      publicRepos: profile.public_repos,
      followers: profile.followers,
      following: profile.following,
      htmlUrl: profile.html_url,
    });
  } catch (err) {
    res.status(502).json({ error: 'Could not reach GitHub', detail: err.message });
  }
});

// GET /api/github/:username/contributions -> daily contribution calendar
// Uses the free, unauthenticated github-contributions-api mirror since GitHub's
// own contribution calendar is only exposed via authenticated GraphQL.
router.get('/:username/contributions', async (req, res) => {
  const { username } = req.params;
  try {
    const data = await cachedJson(
      `contrib:${username}`,
      `https://github-contributions-api.jogruber.de/v4/${username}?y=last`
    );
    res.json(data);
  } catch (err) {
    res.status(502).json({ error: 'Could not load contribution graph', detail: err.message });
  }
});

// GET /api/github/:username/repos -> top repos, sorted by stars, for a "pinned projects" fallback
router.get('/:username/repos', async (req, res) => {
  const { username } = req.params;
  try {
    const repos = await cachedJson(
      `repos:${username}`,
      `https://api.github.com/users/${username}/repos?per_page=100&sort=updated`
    );
    const top = repos
      .filter((r) => !r.fork)
      .sort((a, b) => b.stargazers_count - a.stargazers_count)
      .slice(0, 6)
      .map((r) => ({
        name: r.name,
        description: r.description,
        url: r.html_url,
        stars: r.stargazers_count,
        language: r.language,
      }));
    res.json(top);
  } catch (err) {
    res.status(502).json({ error: 'Could not load repositories', detail: err.message });
  }
});

module.exports = router;
