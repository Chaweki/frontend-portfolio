/**
 * Invoker commands (`commandfor` + `command="show-modal"`) let a button open a
 * <dialog> natively, so it works before React hydrates. Browsers without them
 * fall back to the button's click handler.
 */
export function invokes(dialogId: string): Record<string, string> {
  return { commandfor: dialogId, command: "show-modal" };
}

export function supportsInvokers(): boolean {
  return typeof HTMLButtonElement !== "undefined" && "command" in HTMLButtonElement.prototype;
}
