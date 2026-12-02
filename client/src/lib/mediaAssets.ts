/**
 * Assets compilados del sitio y su ruta lógica estable.
 *
 * Vite renombra los assets con un hash al compilar (`/assets/hero-Dq7x.jpg`),
 * así que la URL del bundle no sirve como identidad estable. La **ruta
 * lógica** (`assets/hero.jpg`) sí: es la clave con la que el administrador
 * registra un reemplazo en Storage y la que el sitio usa para resolverlo.
 *
 * Este mapa es el único lugar donde se declara qué asset corresponde a qué
 * ruta lógica, de modo que el panel y el sitio público nunca se desincronicen.
 */

import heroImage from "@/assets/casoratti-hero.jpg";
import officeImage from "@/assets/equipo-reunion.jpg";
import teamImage from "@/assets/equipo-sala.jpg";
import detailImage from "@/assets/equipo-pasillo.jpg";
import justiceImage from "@/assets/justice-scale.jpg";
import audienceImage from "@/assets/equipo-audiencia-horizontal.jpg";
import teamRoomImage from "@/assets/team-room.jpg";
import resourcesImage from "@/assets/recursos-estudio.jpg";
import areaFamiliaImage from "@/assets/area-familia.jpg";
import areaSucesionesImage from "@/assets/area-sucesiones.jpg";
import areaDanosImage from "@/assets/area-danos-y-seguros.jpg";
import areaPrevisionalImage from "@/assets/area-previsional.jpg";
import areaCivilImage from "@/assets/area-civil-y-comercial.jpg";
import areaPropiedadImage from "@/assets/area-derecho-de-la-propiedad.jpg";
import areaLaboralImage from "@/assets/area-laboral.jpg";
import areaPenalImage from "@/assets/area-penal.jpg";
import areaAdminImage from "@/assets/area-gestiones-administrativas.jpg";
import areaConsumidorImage from "@/assets/area-consumidor.jpg";
import areaSocietarioImage from "@/assets/area-societario-y-empresarial.jpg";
import areaPenalEconomicoImage from "@/assets/area-penal-economico.jpg";
import areaMediacionImage from "@/assets/area-mediacion-y-negociacion.jpg";
import areaAutomotorImage from "@/assets/area-gestoria-automotor.jpg";

/** Ruta lógica → URL compilada por Vite. */
export const MEDIA_ASSETS: Record<string, string> = {
  "assets/casoratti-hero.jpg": heroImage,
  "assets/equipo-reunion.jpg": officeImage,
  "assets/equipo-sala.jpg": teamImage,
  "assets/equipo-pasillo.jpg": detailImage,
  "assets/justice-scale.jpg": justiceImage,
  "assets/equipo-audiencia-horizontal.jpg": audienceImage,
  "assets/team-room.jpg": teamRoomImage,
  "assets/recursos-estudio.jpg": resourcesImage,
  "assets/area-familia.jpg": areaFamiliaImage,
  "assets/area-sucesiones.jpg": areaSucesionesImage,
  "assets/area-danos-y-seguros.jpg": areaDanosImage,
  "assets/area-previsional.jpg": areaPrevisionalImage,
  "assets/area-civil-y-comercial.jpg": areaCivilImage,
  "assets/area-derecho-de-la-propiedad.jpg": areaPropiedadImage,
  "assets/area-laboral.jpg": areaLaboralImage,
  "assets/area-penal.jpg": areaPenalImage,
  "assets/area-gestiones-administrativas.jpg": areaAdminImage,
  "assets/area-consumidor.jpg": areaConsumidorImage,
  "assets/area-societario-y-empresarial.jpg": areaSocietarioImage,
  "assets/area-penal-economico.jpg": areaPenalEconomicoImage,
  "assets/area-mediacion-y-negociacion.jpg": areaMediacionImage,
  "assets/area-gestoria-automotor.jpg": areaAutomotorImage,
};

const byUrl = new Map<string, string>();
for (const [logicalPath, url] of Object.entries(MEDIA_ASSETS)) {
  byUrl.set(url, logicalPath);
}

/**
 * Ruta lógica de un asset del bundle, o `null` si la URL no corresponde a
 * ningún asset declarado.
 */
export function logicalPathForAsset(url: string): string | null {
  if (url.startsWith("/team/")) return url.slice(1);
  return byUrl.get(url) ?? null;
}
