/**
 * dsh-theme-brick — host half.
 *
 * Intentionally a no-op loader entry: the whole feature lives in the browser
 * half (`./client`), which dsh-client-modules picks up through the package's
 * `dsh.client` declaration — the same shape as the shipped ui-* packages.
 * The theme layer needs no host services and no persistence.
 */

export function apply() {}
