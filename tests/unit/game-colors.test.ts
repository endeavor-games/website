import { expect, it } from "vitest";
import { colorVars } from "../../src/lib/colors";

const dark = { bg: "#000000", fg: "#FFFFFF" };

it("usa as cores claras no tema claro e, sem elas, as mesmas nos dois", () => {
  expect(colorVars({ ...dark, light: { bg: "#EEEEEE", fg: "#111111" } }, "--b", "--f")).toBe(
    "--b:light-dark(#EEEEEE,#000000);--f:light-dark(#111111,#FFFFFF)",
  );
  expect(colorVars(dark, "--b", "--f")).toBe("--b:light-dark(#000000,#000000);--f:light-dark(#FFFFFF,#FFFFFF)");
  expect(colorVars(undefined, "--b", "--f")).toBe("");
});
