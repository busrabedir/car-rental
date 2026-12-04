import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { MemoryRouter } from "react-router-dom";
import NotFound from "./index"; // Dosya adınız not-found.tsx ise "./not-found" yapın

describe("NotFound (404) Sayfası", () => {
  it("404 başlığını ve anasayfa linkini gösterir", () => {
    render(
      <MemoryRouter>
        <NotFound />
      </MemoryRouter>,
    );

    expect(screen.getByText("404")).toBeInTheDocument();
    expect(screen.getByText("Aradığınız içerik bulunamadı")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Anasayfa'ya Dön" })).toHaveAttribute("href", "/");
  });
});
