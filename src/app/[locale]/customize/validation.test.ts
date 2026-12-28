import { describe, it, expect } from "vitest";
import { isStepValid } from "./validation";
import type { Config } from "./data";

const emptyConfig: Config = {
  occasion: "", type: "", jacketCut: "", closure: "", lining: "",
  monogram: false, monogramPlacement: "", monogramInitials: "", monogramColor: "",
  colorType: "", colorFamily: "", color: "", pattern: "",
  jacketButtons: "", lapel: "", lapelWidth: "", jacketPocket: "",
  trouserCut: "", waistband: "", waistbandWidth: "", trouserButtons: "", pleats: "", hem: "", trouserLining: "",
  shirtFabric: "", shirtFit: "", shirtCollar: "", shirtCuff: "",
  height: "", weight: "", jacketSize: "", waistSize: "", neckSize: "", sleeveLength: "",
  hasTapeMeasure: "", shippingAddress: "", shippingCity: "", shippingZip: "",
  firstName: "", lastName: "", email: "", phone: "", visitPlace: "", availability: "", message: "", referredBy: "", promoCode: "",
};

describe("isStepValid — occasion step", () => {
  it("requires an occasion to be picked, the very first step", () => {
    expect(isStepValid("occasion", emptyConfig)).toBe(false);
    expect(isStepValid("occasion", { ...emptyConfig, occasion: "business" })).toBe(true);
  });
});

describe("isStepValid — color step", () => {
  it("requires family + shade + finish for a plain 'solid' choice", () => {
    expect(isStepValid("color", { ...emptyConfig, colorType: "solid" })).toBe(false);
    expect(isStepValid("color", { ...emptyConfig, colorType: "solid", colorFamily: "bleu", color: "navy" })).toBe(true);
  });

  it("also requires a pattern type when the finish is 'pattern'", () => {
    const base = { ...emptyConfig, colorType: "pattern" as const, colorFamily: "bleu", color: "navy" };
    expect(isStepValid("color", base)).toBe(false);
    expect(isStepValid("color", { ...base, pattern: "stripes" })).toBe(true);
  });

  it("the free-choice 'custom' option is valid on its own, no family/shade needed", () => {
    expect(isStepValid("color", { ...emptyConfig, colorType: "custom" })).toBe(true);
  });
});

describe("isStepValid — monogram step", () => {
  it("is valid by default (monogram off)", () => {
    expect(isStepValid("monogram", emptyConfig)).toBe(true);
  });

  it("requires placement, initials, and thread color once monogram is on", () => {
    expect(isStepValid("monogram", { ...emptyConfig, monogram: true })).toBe(false);
    expect(isStepValid("monogram", {
      ...emptyConfig, monogram: true, monogramPlacement: "inside", monogramInitials: "LG", monogramColor: "gold",
    })).toBe(true);
  });
});

describe("isStepValid — shirt steps", () => {
  it("requires the fabric, fit, collar, and cuff to each be picked", () => {
    expect(isStepValid("shirtColor", emptyConfig)).toBe(false);
    expect(isStepValid("shirtColor", { ...emptyConfig, shirtFabric: "blanc" })).toBe(true);
    expect(isStepValid("shirtColor", { ...emptyConfig, shirtFabric: "custom" })).toBe(true);
    expect(isStepValid("shirtFit", { ...emptyConfig, shirtFit: "classic" })).toBe(true);
    expect(isStepValid("shirtCollar", { ...emptyConfig, shirtCollar: "italien" })).toBe(true);
    expect(isStepValid("shirtCuff", { ...emptyConfig, shirtCuff: "simple" })).toBe(true);
  });

  it("shirtMonogram follows the same on/off + fields-when-on rule as the jacket monogram step", () => {
    expect(isStepValid("shirtMonogram", emptyConfig)).toBe(true);
    expect(isStepValid("shirtMonogram", { ...emptyConfig, monogram: true })).toBe(false);
    expect(isStepValid("shirtMonogram", {
      ...emptyConfig, monogram: true, monogramPlacement: "cuff", monogramInitials: "LG", monogramColor: "white",
    })).toBe(true);
  });
});

describe("isStepValid — visit step", () => {
  const ok = { ...emptyConfig, phone: "06 12 34 56 78", visitPlace: "home", shippingAddress: "12 rue de la Loge", shippingZip: "34000", shippingCity: "Montpellier" };

  it("needs a phone, a place type and a full address", () => {
    expect(isStepValid("visit", emptyConfig)).toBe(false);
    expect(isStepValid("visit", ok)).toBe(true);
    expect(isStepValid("visit", { ...ok, phone: "12" })).toBe(false);
    expect(isStepValid("visit", { ...ok, visitPlace: "" })).toBe(false);
    expect(isStepValid("visit", { ...ok, shippingCity: "" })).toBe(false);
  });
});

describe("isStepValid — simple required-field steps", () => {
  it("waistband needs both the style and a width", () => {
    expect(isStepValid("waistband", { ...emptyConfig, waistband: "standard" })).toBe(false);
    expect(isStepValid("waistband", { ...emptyConfig, waistband: "standard", waistbandWidth: "3,5 cm" })).toBe(true);
  });

  it("lapel needs both the style and a width", () => {
    expect(isStepValid("lapel", { ...emptyConfig, lapel: "notch" })).toBe(false);
    expect(isStepValid("lapel", { ...emptyConfig, lapel: "notch", lapelWidth: "11" })).toBe(true);
  });

  it("jacketPocket needs a style picked", () => {
    expect(isStepValid("jacketPocket", emptyConfig)).toBe(false);
    expect(isStepValid("jacketPocket", { ...emptyConfig, jacketPocket: "flap" })).toBe(true);
  });

  it("recap step have nothing to fill in — always valid", () => {
    expect(isStepValid("recap", emptyConfig)).toBe(true);
  });
});

describe("isStepValid — contact step", () => {
  it("requires a first name, last name, and a well-formed email", () => {
    expect(isStepValid("contact", emptyConfig)).toBe(false);
    expect(isStepValid("contact", { ...emptyConfig, firstName: "Jean" })).toBe(false);
    expect(isStepValid("contact", { ...emptyConfig, firstName: "Jean", lastName: "Dupont" })).toBe(false);
    expect(isStepValid("contact", { ...emptyConfig, firstName: "Jean", lastName: "Dupont", email: "not-an-email" })).toBe(false);
    expect(isStepValid("contact", { ...emptyConfig, firstName: "Jean", lastName: "Dupont", email: "jean@example.com" })).toBe(true);
  });

  it("jacketContact is the same check — the suit/blazer flow's contact step, positioned later", () => {
    expect(isStepValid("jacketContact", emptyConfig)).toBe(false);
    expect(isStepValid("jacketContact", { ...emptyConfig, firstName: "Jean", lastName: "Dupont", email: "jean@example.com" })).toBe(true);
  });
});

describe("isStepValid — summary step", () => {
  it("has nothing required — name/email are already collected earlier, at the contact step", () => {
    expect(isStepValid("summary", emptyConfig)).toBe(true);
  });
});
