// Share UUIDs are aliases, not player IDs. Resolve the supplied alias using
// its verified canonical video URL, preserving the unlisted privacy hash.
const shareVideos: Record<string, string> = {
  'bb974d24-383e-4625-95f4-4f8fca1f3d31': 'https://vimeo.com/1253824346/de1996c0cf',
};

export function vimeoEmbedUrl(source: string): string | null {
  try {
    let url = new URL(source);
    if (!['vimeo.com', 'www.vimeo.com', 'player.vimeo.com'].includes(url.hostname)) return null;
    let parts = url.pathname.split('/').filter(Boolean);
    if (parts[0] === 'share') {
      const canonical = shareVideos[parts[1] ?? ''];
      if (!canonical) return null;
      url = new URL(canonical);
      parts = url.pathname.split('/').filter(Boolean);
    }
    const idIndex = parts[0] === 'video' ? 1 : 0;
    const id = parts[idIndex];
    if (!id || !/^\d+$/.test(id)) return null;
    const hash = url.searchParams.get('h') || parts[idIndex + 1];
    const embed = new URL(`https://player.vimeo.com/video/${id}`);
    if (hash) embed.searchParams.set('h', hash);
    for (const [key, value] of Object.entries({ autoplay: '1', title: '0', byline: '0', portrait: '0', dnt: '1' })) embed.searchParams.set(key, value);
    return embed.toString();
  } catch {
    return null;
  }
}