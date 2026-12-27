import {
  Component,
  InjectionToken,
  inject,
  afterEveryRender,
} from "@angular/core";
import { NgStyle } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { bootstrapApplication } from "@angular/platform-browser";

type Product = Omit<
  (typeof import("../config/products.json"))[number],
  "position"
> & { position?: string };
interface Content {
  site: typeof import("../config/site.json");
  products: Product[];
  sections: typeof import("../config/sections.json");
}
const CONTENT = new InjectionToken<Content>("Runtime content");

@Component({
  selector: "app-root",
  imports: [FormsModule, NgStyle],
  templateUrl: "./app.html",
  host: { "(window:hashchange)": "navigate()" },
})
class App {
  private readonly content = inject(CONTENT);
  readonly site = this.content.site;
  readonly products = this.content.products;
  readonly sections = this.content.sections;
  readonly year = new Date().getFullYear();
  readonly options = [
    ...this.products.map((p) => p.name),
    ...this.sections.flatMap((s) => s.items.map((item) => item[0])),
    this.site.contact.other,
  ];
  readonly form = {
    name: "",
    company: "",
    phone: "",
    city: "",
    email: "",
    message: "",
    interest: "",
  };
  menu = false;
  home = true;
  product?: Product;
  private scrollTarget?: string;

  constructor() {
    this.navigate();
    afterEveryRender(() => {
      if (this.scrollTarget === undefined) return;
      const target = document.getElementById(this.scrollTarget);
      if (target) target.scrollIntoView();
      else window.scrollTo(0, 0);
      this.scrollTarget = undefined;
    });
  }

  navigate() {
    const path = location.hash.slice(3);
    this.menu = false;
    this.product = this.products.find((p) => path === "products/" + p.id);
    this.home = !this.product && path !== "products";
    this.scrollTarget = this.home ? path : "";
    document.title =
      (this.product?.name ??
        (this.home ? this.site.tagline : this.site.catalog.title)) +
      " | " +
      this.site.brand;
  }

  photo(p: { image: string; position?: string }) {
    return {
      backgroundImage: 'url("' + p.image + '")',
      backgroundPosition: p.position || "center",
      backgroundSize: p.position ? "200% 200%" : "cover",
    };
  }

  send() {
    const f = this.form;
    const body = [f.message, f.name, f.company, f.city, f.phone, f.email]
      .filter(Boolean)
      .join("\r\n");
    location.href =
      "mailto:" +
      this.site.email +
      "?subject=" +
      encodeURIComponent("Quote request - " + f.interest) +
      "&body=" +
      encodeURIComponent(body);
  }
}

async function load<K extends keyof Content>(key: K): Promise<Content[K]> {
  const response = await fetch("config/" + key + ".json", {
    cache: "no-cache",
  });
  if (!response.ok) throw new Error("Cannot load " + key);
  return response.json();
}

Promise.all([load("site"), load("products"), load("sections")])
  .then(([site, products, sections]) =>
    bootstrapApplication(App, {
      providers: [{ provide: CONTENT, useValue: { site, products, sections } }],
    }),
  )
  .catch((error) => {
    console.error(error);
    document.querySelector("app-root")!.textContent =
      "Unable to load site content. Check the configuration and reload.";
  });
