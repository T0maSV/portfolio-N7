/**
 * VIEW REGISTRY — one module per section of the page.
 * A view is { render() → HTML string, mount?(sectionEl) → cleanup }.
 * The project case study is rendered in a dialog (#projects/<id>).
 */
import welcome from './welcome.js';
import projects from './projects.js';
import career from './career.js';
import mobility from './mobility.js';
import passions from './passions.js';
import civic from './civic.js';

export const VIEWS = { welcome, projects, career, mobility, passions, civic };
export { default as projectDetail } from './project-detail.js';
