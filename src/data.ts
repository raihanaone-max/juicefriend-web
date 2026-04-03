import AmericanoImg from "./assets/photos/product/coffee/png/americano.png";
import AmericanoLycheImg from "./assets/photos/product/coffee/png/americano_lyche.png";
import BerryCanoImg from "./assets/photos/product/coffee/png/berry_cano.png";
import ButterscotchImg from "./assets/photos/product/coffee/png/butterscotch.png";
import KopiSusuGulaArenImg from "./assets/photos/product/coffee/png/kopi_susu_gula_aren.png";
import KopiSusuImg from "./assets/photos/product/coffee/png/kopi_susu.png";

export type MenuItem = {
  name: string;
  price: string;
  originalPrice?: string;
  image: string;
  tag?: string;
  category: "jus" | "kopi";
};

export const MENU_ITEMS: MenuItem[] = [
  {
    name: "Americano",
    price: "IDR 15K",
    image: AmericanoImg,
    category: "kopi",
  },
  {
    name: "Americano Lyche",
    price: "IDR 18K",
    image: AmericanoLycheImg,
    category: "kopi",
    tag: "Fresh",
  },
  {
    name: "Berry Cano",
    price: "IDR 18K",
    image: BerryCanoImg,
    category: "kopi",
  },
  {
    name: "Butterscotch",
    price: "IDR 20K",
    image: ButterscotchImg,
    category: "kopi",
    tag: "Sweet",
  },
  {
    name: "Kopi Susu Gula aren",
    price: "IDR 18K",
    image: KopiSusuGulaArenImg,
    category: "kopi",
    tag: "Best Seller",
  },
  {
    name: "kopi susu",
    price: "IDR 15K",
    image: KopiSusuImg,
    category: "kopi",
  },
];
