import { test } from 'node:test';
import { strictEqual } from 'node:assert';
import { vimeoEmbedUrl } from './vimeo';

test('the supplied share link resolves to the real video and privacy hash', () => {
  strictEqual(vimeoEmbedUrl('https://vimeo.com/share/bb974d24-383e-4625-95f4-4f8fca1f3d31'), 'https://player.vimeo.com/video/1253824346?h=de1996c0cf&autoplay=1&title=0&byline=0&portrait=0&dnt=1');
});
test('an extra Vimeo hash segment is passed as h', () => {
  strictEqual(vimeoEmbedUrl('https://vimeo.com/123456789/abcdef'), 'https://player.vimeo.com/video/123456789?h=abcdef&autoplay=1&title=0&byline=0&portrait=0&dnt=1');
});
test('public videos omit h and retain click-start playback parameters', () => {
  strictEqual(vimeoEmbedUrl('https://vimeo.com/123456789'), 'https://player.vimeo.com/video/123456789?autoplay=1&title=0&byline=0&portrait=0&dnt=1');
});
test('invalid sources cannot become embedded frames', () => {
  strictEqual(vimeoEmbedUrl('https://example.com/123456789'), null);
});