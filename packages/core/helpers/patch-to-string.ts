import type { Patch } from "../lib/sm-rando";

export const patchToString = (patch: Patch) => {
  const arrayToString = (array: Uint8Array) => {
    return Array.from(array)
      .map((byte) => byte.toString(16).padStart(2, "0"))
      .join("");
  };
  return patch
    .map((p) => {
      const addr = p[0].toString(16).padStart(6, "0");
      const len = p[1] === 1 ? "" : ` ${p[1]}`;
      return `${addr}${len} ${arrayToString(p[2])}`;
    })
    .join("\n");
};
