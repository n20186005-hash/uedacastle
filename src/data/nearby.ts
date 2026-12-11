import records from "./nearby.json";
import chikumaRecords from "./nearby-chikuma.json";

export const areas = {
  central: { name: "上田の城下町と千曲川", stay: "上田駅周辺を拠点にすると、城下町散策と鉄道での移動を組み合わせやすくなります。" },
  chikuma: { name: "上田原古戦場と北国街道の蚕都遺産", stay: "上田駅周辺を拠点に、別所線で上田原へ、しなの鉄道で西上田へ。常田の産業遺産は上田駅から別の散策に組めます。" },
  bessho: { name: "別所温泉と塩田平", stay: "別所温泉に泊まると、門前の散策と湯めぐりを翌朝まで楽しめます。鉄道で各方面へ向かうなら上田駅周辺が便利です。" },
  sanada: { name: "真田の郷と菅平方面", stay: "真田の史跡をまとめて回るなら上田市街を出発拠点に。高原で過ごす時間を長く取りたい日は菅平での宿泊も候補です。" },
  maruko: { name: "丸子・鹿教湯・武石", stay: "鹿教湯温泉を拠点にすれば、温泉街の朝の散歩と丸子・武石方面の見学を別の時間帯に組めます。" },
} as const;

export type Area = keyof typeof areas;
export interface NearbyPlace {
  slug: string;
  area: Area;
  name: string;
  address: string;
  source: string;
  official?: string;
  image: string;
  width: number;
  height: number;
  imageSource: string;
  imageCredit?: string;
  alt: string;
  intro: string;
  feature: string;
  access: string;
  duration: string;
  hours: string;
  price: string;
  manager?: string;
  managerLabel?: string;
  managerSource?: string;
  arrival: string;
  tip: string;
  photo: string;
  faq: [string, string];
}

export const nearbyPlaces: NearbyPlace[] = [...records, ...chikumaRecords] as NearbyPlace[];
export const nearbyHref = (place: NearbyPlace) => `/nearby/${place.slug}/`;
export const nearbyMap = (place: NearbyPlace, name = place.name) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${name} ${place.address}`)}`;
