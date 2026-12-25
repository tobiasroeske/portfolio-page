/** Id of the Command Palette's dialog, which is on every page. */
export const PALETTE_ID = "command-palette";

export function openPalette() {
  const dialog = document.getElementById(PALETTE_ID) as HTMLDialogElement;
  if (!dialog.open) dialog.showModal();
  dialog.querySelector("input")?.select();
}
