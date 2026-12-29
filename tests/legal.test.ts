import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import astana from "@/config/cities/astana";
import { typeset } from "@/lib/i18n/typeset";
import { fillTemplate, legalVariables, prepareLegal } from "@/lib/legal/prepare";

const DOCS = ["terms", "privacy"] as const;
const read = (doc: string) => readFileSync(`content/legal/en/${doc}.md`, "utf8");

describe("legal drafts", () => {
  it("only use known placeholders and name the company that runs the site", () => {
    for (const doc of DOCS) {
      const { title, body } = prepareLegal(read(doc), astana, doc);
      expect(title).toBeTruthy();
      expect(body).not.toMatch(/\{\{/);
      expect(body).toContain("**XYZ Lab Pte. Ltd.** (UEN 202210553G)");
    }
  });

  it("give the company's address and email to reach us", () => {
    expect(legalVariables(astana)).toMatchObject({ entityAddress: typeset(astana.legalEntity.address), entityEmail: "hello@xyzlab.com" });
    for (const doc of DOCS) {
      const { body } = prepareLegal(read(doc), astana, doc);
      expect(body).toContain(`${typeset(astana.legalEntity.address)}. Email: hello@xyzlab.com.`);
    }
  });

  it("say what YouTube asks of every site that uses its API", () => {
    expect(read("terms")).toContain("agree to be bound by the [YouTube Terms of Service](https://www.youtube.com/t/terms)");
    expect(read("privacy")).toContain("uses YouTube API Services");
    expect(read("privacy")).toContain("[Google Privacy Policy](https://www.google.com/policies/privacy)");
  });

  it("fail loudly on unknown placeholders", () => {
    expect(() => fillTemplate("{{nope}}", {})).toThrow(/Unknown legal placeholder/);
  });

  it("block publishing approved texts that still hold lawyer notes", () => {
    expect(() => prepareLegal(read("privacy"), { ...astana, legalDraft: false }, "privacy")).toThrow(/lawyer notes/);
    expect(() => prepareLegal("# T\n\nClean text.", { ...astana, legalDraft: false }, "x")).not.toThrow();
  });

  it("privacy policy covers cookies under their own heading", () => {
    const html = read("privacy");
    expect(html).toContain('<h2 id="cookies">');
    expect(html).toContain("bia_consent");
  });

  it("privacy policy follows Singapore's personal data law, the terms Singapore law", () => {
    expect(read("privacy")).toContain("Personal Data Protection Act 2012");
    expect(read("terms")).toContain("governed by the laws of the Republic of Singapore");
  });
});
