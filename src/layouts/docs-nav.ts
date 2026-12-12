/** Reading order of the documentation, from content/data/docs-nav.json. */
import nav from '../../content/data/docs-nav.json';

export const navFile = 'content/data/docs-nav.json';
export { nav };

const links = nav.groups.flatMap((group) => group.links);

/** Neighbours of a documentation page; undefined for pages outside the menu. */
export function docsPage(route: string) {
  const index = links.findIndex((link) => link.href === route);
  if (index < 0) return undefined;
  return { current: links[index]!, previous: links[index - 1], next: links[index + 1] };
}
