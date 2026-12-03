/**
 * DATA INDEX — gathers every content module and lists the items still
 * flagged `draft: true` (shown in the console on a local preview).
 */
import { profile } from '../data/profile.js';
import { projects } from '../data/projects.js';
import { career } from '../data/career.js';
import { mobility } from '../data/mobility.js';
import { passions } from '../data/passions.js';
import { civic } from '../data/civic.js';

const ALL = { profile, projects, career, mobility, passions, civic };

export function countDrafts() {
  const found = [];
  const walk = (node, path) => {
    if (!node || typeof node !== 'object') return;
    if (node.draft === true) found.push(path);
    Object.entries(node).forEach(([k, v]) => walk(v, `${path}.${k}`));
  };
  Object.entries(ALL).forEach(([k, v]) => walk(v, k));
  return found;
}
