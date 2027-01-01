import { Experience } from "../intro/Experience";
import { Portrait } from "./Portrait";
import { useRef, useState } from "react";
import { ThemePicker } from "./ThemePicker";
const items = [
  "Home",
  "About",
  "Skills",
  "Projects",
  "Education",
  "Certifications",
  "Lab",
  "Contact",
];
export function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);
  return (
    <header
      className="sticky top-0 z-50 border-b border-line bg-canvas"
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          close();
          toggle.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) close();
      }}
    >
      <div className="mx-auto flex h-18 w-[90%] max-w-[1150px] items-center gap-3">
        <a className="logo mr-auto" href="#home" onClick={close}>
          <Portrait />
          <span className="sr-only sm:hidden">Elankathir K.</span>
          <span className="hidden sm:inline">
            Elankathir K<b>.</b>
          </span>
          <span className="sr-only">home</span>
        </a>
        <div className="flex items-center gap-2 lg:order-last lg:ml-auto">
          <Experience />
          <ThemePicker />
        </div>
        <button
          className="rounded-lg border border-line px-3 py-2 text-sm lg:hidden"
          type="button"
          ref={toggle}
          aria-controls="navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav
          id="navigation"
          aria-label="Primary"
          className={
            (open ? "flex" : "hidden") +
            " absolute inset-x-0 top-full max-h-[calc(100dvh-73px)] flex-col overflow-auto border-b border-line bg-canvas px-[5%] py-3 lg:static lg:flex lg:flex-row lg:gap-3 xl:gap-5 lg:border-0 lg:p-0"
          }
        >
          {items.map((item) => (
            <a
              key={item}
              href={"#" + item.toLowerCase()}
              className="py-3 text-sm font-medium hover:text-accent"
              onClick={close}
            >
              {item}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
