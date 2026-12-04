import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { MemoryRouter } from "react-router-dom";
import NotFound from "./index";

describe("NotFound Sayfası", () => {
  it("404 başlığını, uyarı mesajını ve anasayfa linkini doğru render eder", () => {
    render(
      <MemoryRouter>
        <NotFound />
      </MemoryRouter>,
    );

    expect(screen.getByRole("heading", { name: "404" })).toBeInTheDocument();
    expect(screen.getByText("Aradığınız içerik bulunamadı")).toBeInTheDocument();

    const homeLink = screen.getByRole("link", { name: "Anasayfa'ya Dön" });
    expect(homeLink).toBeInTheDocument();
    expect(homeLink).toHaveAttribute("href", "/");
  });
});
