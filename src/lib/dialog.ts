/** True while any modal dialog is showing, so page-level keyboard shortcuts can stand down. */
export const dialogOpen = () => document.querySelector('dialog[open]') !== null;
