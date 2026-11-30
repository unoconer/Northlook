// Brand mark — a rounded triangle pointing north: a north star above the city skyline and the bay.
/** Logo mark SVG. `id` must be unique per page instance. */
export function markSvg(id = 'nl', cls = 'brand__mark') {
  return `<svg class="${cls}" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2D3A57"/><stop offset="1" stop-color="#1D2538"/></linearGradient><clipPath id="${id}c"><path d="M20.6 5.4a4 4 0 0 1 6.8 0l17.2 30.4a4 4 0 0 1-3.4 6H6.8a4 4 0 0 1-3.4-6Z"/></clipPath></defs><path d="M20.6 5.4a4 4 0 0 1 6.8 0l17.2 30.4a4 4 0 0 1-3.4 6H6.8a4 4 0 0 1-3.4-6Z" fill="url(#${id})"/><g clip-path="url(#${id}c)"><path d="M24 10.5l1.4 4.4 4.4 1.4-4.4 1.4L24 22.1l-1.4-4.4-4.4-1.4 4.4-1.4Z" fill="#F2D27A"/><path d="M0 31.5h48V48H0Z" fill="#3B6E8F"/><path d="M8 31.5v-5h2v-2.6h2v2.6h2v-3.4h2.4v3.4h2.2v-6h2v6h2.4v5ZM28 31.5v-3h3v-2h2v2h2.4v-4.4h1.6v4.4h2.4v3Z" fill="#5C6E94"/><path d="M10 35.5h8M26 38.4h12" stroke="#A9CBDC" stroke-width="1.2" stroke-linecap="round"/></g><path d="M20.6 5.4a4 4 0 0 1 6.8 0l17.2 30.4a4 4 0 0 1-3.4 6H6.8a4 4 0 0 1-3.4-6Z" fill="none" stroke="#E07A5F" stroke-width="1.6"/></svg>`;
}

export const markFile = () =>
  markSvg('g', 'mark').replace('<svg class="mark"', '<svg xmlns="http://www.w3.org/2000/svg"').replace(' aria-hidden="true" focusable="false"', '');
