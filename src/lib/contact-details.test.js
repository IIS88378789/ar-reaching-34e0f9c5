import { describe, expect, test } from "bun:test";
import { contactDetails, contactLocations } from "./contact-details";

describe("current company contact details", () => {
  test("company phone is 03-3810658", () => {
    expect(contactDetails.phone).toBe("03-3810658");
    expect(contactDetails.phoneHref).toBe("tel:033810658");
  });

  test("company uses the supplied Taoyuan address", () => {
    expect(contactLocations).toHaveLength(2);
    expect(contactLocations[0].address.zh).toBe("桃園市桃園區大興西路二段139巷137號3樓");
    expect(contactLocations[0].address.en).toBe("3F., No. 137, Ln. 139, Sec. 2, Daxing W. Rd., Taoyuan Dist., Taoyuan City, Taiwan");
    expect(new URL(contactLocations[0].mapUrl).searchParams.get("q")).toBe("桃園市桃園區大興西路二段139巷137號3樓");
    expect(new URL(contactLocations[0].mapEmbedUrl).searchParams.get("q")).toBe("桃園市桃園區大興西路二段139巷137號3樓");
  });

  test("factory keeps the supplied Luzhu address and map", () => {
    const factory = contactLocations[1];
    expect(factory.address.zh).toBe("338桃園市蘆竹區福祿里六福路46之5號");
    expect(factory.address.en).toBe("No. 46-5, Liufu Rd., Fulu Village, Luzhu Dist., Taoyuan City 338, Taiwan");
    expect(factory.mapUrl).toBe("https://maps.app.goo.gl/Prut8Dey5WixajDq7?g_st=al");
    expect(new URL(factory.mapEmbedUrl).searchParams.get("q")).toBe("338桃園市蘆竹區福祿里六福路46之5號");
  });
});