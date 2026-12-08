import { describe, expect, test } from "bun:test";
import { contactDetails, contactLocations } from "./contact-details";

describe("current company contact details", () => {
  test("company phone is 03-3810658", () => {
    expect(contactDetails.phone).toBe("03-3810658");
    expect(contactDetails.phoneHref).toBe("tel:033810658");
  });

  test("company and factory share the supplied new address", () => {
    expect(contactLocations).toHaveLength(2);
    for (const location of contactLocations) {
      expect(location.address.zh).toBe("338桃園市蘆竹區福祿里六福路46之5號");
      expect(location.address.en).toContain("No. 46-5, Liufu Rd.");
    }
  });

  test("both locations use the supplied map link and the new embedded address", () => {
    for (const location of contactLocations) {
      expect(location.mapUrl).toBe("https://maps.app.goo.gl/Prut8Dey5WixajDq7?g_st=al");
      expect(new URL(location.mapEmbedUrl).searchParams.get("q")).toBe("338桃園市蘆竹區福祿里六福路46之5號");
    }
  });
});