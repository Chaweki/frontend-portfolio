import type { ComponentType } from "react";
import type { ProjectSlug } from "@/content/types";
import { AltrnativScene } from "./scenes/AltrnativScene";
import { BeenajahScene } from "./scenes/BeenajahScene";
import { IndiaMahdaviScene } from "./scenes/IndiaMahdaviScene";
import { MaisonOndaineScene } from "./scenes/MaisonOndaineScene";
import { SanteDomScene } from "./scenes/SanteDomScene";
import { StoreManagerScene } from "./scenes/StoreManagerScene";
import type { SceneProps } from "./scenes/types";
import { ValerioScene } from "./scenes/ValerioScene";
import { VetErpScene } from "./scenes/VetErpScene";

/** Each project has its own composition, on the shared stage and tokens. */
export const scenes: Record<ProjectSlug, ComponentType<SceneProps>> = {
  "maison-ondaine": MaisonOndaineScene,
  "store-manager": StoreManagerScene,
  beenajah: BeenajahScene,
  "india-mahdavi-erp": IndiaMahdaviScene,
  "altrnativ-secure": AltrnativScene,
  santedom: SanteDomScene,
  "valerio-venturi": ValerioScene,
  veterp: VetErpScene,
};
