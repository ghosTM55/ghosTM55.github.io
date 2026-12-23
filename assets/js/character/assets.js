export function withAssetVersion(path, version) {
  if (!path || !version || path.includes('?')) {
    return path;
  }

  return `${path}?v=${version}`;
}

export function questImage(fileName, mediaAlt, options = {}) {
  const { version, ...mediaOptions } = options;

  return {
    mediaSrc: withAssetVersion(`../assets/images/quests/${fileName}`, version),
    mediaAlt,
    ...mediaOptions
  };
}
