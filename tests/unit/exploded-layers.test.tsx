import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { NextIntlClientProvider } from "next-intl";
import { ExplodedLayers } from "@/features/work/ExplodedLayers";
import en from "@/messages/en.json";

vi.mock("next/image", () => ({
  // eslint-disable-next-line @next/next/no-img-element
  default: ({ src, alt }: { src: string; alt: string }) => <img src={src} alt={alt} />,
}));

const layers = (["cms-gold-rates", "cms-pricing", "cms-review-light", "jw-home-dark"] as const).map((media, i) => ({
  media,
  alt: `Layer ${i + 1}`,
  label: { title: `Title ${i + 1}`, body: `Body ${i + 1}` },
}));

function setup() {
  render(
    <NextIntlClientProvider locale="en" messages={en}>
      <ExplodedLayers layers={layers} idPrefix="test" />
    </NextIntlClientProvider>,
  );
  return screen.getAllByRole("radio");
}

describe("ExplodedLayers", () => {
  it("offers one choice per layer, the first selected", () => {
    const radios = setup();
    expect(radios).toHaveLength(4);
    expect(radios[0]).toHaveAttribute("aria-checked", "true");
    expect(radios[0]).toHaveAttribute("tabindex", "0");
    expect(radios[1]).toHaveAttribute("tabindex", "-1");
    expect(screen.getByRole("radiogroup", { name: en.work.layersLabel })).toBeInTheDocument();
  });

  it("moves the selection with the arrow keys, Home and End", async () => {
    const user = userEvent.setup();
    const radios = setup();
    radios[0]?.focus();
    await user.keyboard("{ArrowDown}");
    expect(radios[1]).toHaveAttribute("aria-checked", "true");
    expect(radios[1]).toHaveFocus();
    await user.keyboard("{End}");
    expect(radios[3]).toHaveFocus();
    await user.keyboard("{ArrowDown}");
    expect(radios[0]).toHaveFocus();
    await user.keyboard("{ArrowUp}");
    expect(radios[3]).toHaveAttribute("aria-checked", "true");
    await user.keyboard("{Home}");
    expect(radios[0]).toHaveAttribute("aria-checked", "true");
  });

  it("describes each choice with its explanation", () => {
    const radios = setup();
    expect(radios[2]).toHaveAccessibleDescription("Body 3");
  });
});
