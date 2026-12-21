const data = "IA et Big Data";
export const team = [
  ["ADJEMINI", "Anouwardine", data],
  ["AFANGNIBO", "Dieudonné Marcel", data],
  ["AFANGNIDE", "Ahouangboè Alexis Daryl", "Informatique et systèmes"],
  ["AGBEDIGNI", "Mawuena Joseph", "Génie mécanique"],
  ["AGBOGAN", "Komlan Marcel", "Génie civil"],
  ["AGNAVE", "Mawussé Jason", data],
  ["AKABA", "Lydie Eyram", "Génie civil"],
  ["AKAKPO-NUMADO", "Manuely", data],
].map(([name, first, major]) => ({
  name,
  first,
  major,
  full: name + " " + first,
  file: (name + "_" + first)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ /g, "_"),
}));
export const speakers = [7, 3, 4];
export const sections = [
  "Ouverture",
  "Introduction à la diffraction",
  "Les cas de diffraction",
  "Réseaux de diffraction",
  "Conclusion",
];
export type Slide = {
  title: string;
  section: number;
  kind: string;
  id?: number;
  body?: string;
  formula?: string;
  caption?: string;
  seconds?: number;
};
const special = (
  title: string,
  kind: string,
  section = 0,
  id = 0,
  seconds = 0,
): Slide => ({ title, kind, section, id, seconds });
const topic =
  (section: number) =>
  (
    title: string,
    kind: string,
    body: string,
    formula = "",
    caption = "",
  ): Slide => ({ section, title, kind, body, formula, caption });
const intro = topic(1),
  cases = topic(2),
  grid = topic(3),
  eq = String.raw;
export const slides: Slide[] = [
  special("Présentation du Groupe 2", "home"),
  ...team.map((m, i) => special(m.full, "member", 0, i)),
  special("Le Groupe 2 vous présente", "group", 0, 0, 5),
  special("Diffraction de la lumière", "cover"),
  special("Déroulement de l’exposé", "plan"),
  special("Les trois intervenants", "speakers", 0, 0, 5),
  intro(
    "Qu’est-ce que la diffraction ?",
    "beam",
    "Lorsqu’une ouverture ou un obstacle limite une onde lumineuse, elle s’étale au-delà des limites prévues par l’optique géométrique.",
    "",
    "Cette signature ondulatoire explique pourquoi l’image d’un point n’est pas un point parfait.",
  ),
  intro(
    "Quand observe-t-on l’étalement ?",
    "angle",
    "À longueur d’onde fixée, réduire l’ouverture augmente l’angle caractéristique. L’effet devient marqué quand d est de l’ordre de λ.",
    eq`\alpha\sim\frac{\lambda}{d}`,
    "Ordre de grandeur, pas une égalité générale. α : angle en radians ; λ : longueur d’onde et d : dimension de l’ouverture ou de l’obstacle, en mètres.",
  ),
  intro(
    "La pupille diffractante",
    "mask",
    "Une pupille est une ouverture pratiquée dans un écran opaque. Sa transmittance en amplitude décrit l’action du diaphragme au point M.",
    eq`t(M)=\frac{E(M)}{E_i(M)}`,
    "E et Eᵢ : champs complexes transmis et incident (V/m), avec Eᵢ non nul. Sans déphasage : t = 1 dans l’ouverture idéale et 0 sur l’écran.",
  ),
  intro(
    "Principe de Huygens-Fresnel",
    "waves",
    "Chaque élément éclairé de la pupille agit comme une source secondaire fictive. Sous éclairage cohérent, les ondelettes émises interfèrent.",
    "",
    "Dans le modèle paraxial, près de l’axe, on additionne au point d’observation les amplitudes complexes, et non les intensités.",
  ),
  intro(
    "Fresnel ou Fraunhofer ?",
    "regimes",
    "Fresnel : en champ proche, à distance finie, la figure évolue avec la position de l’écran.",
    "",
    "Fraunhofer : en champ lointain, on observe une distribution angulaire. Une lentille convergente permet de la voir dans son plan focal image.",
  ),
  special("Relais vers Mawuena Joseph", "relay", 2, 1, 5),
  cases(
    "Observer à l’infini",
    "lens",
    "Une lentille convergente rassemble les rayons parallèles d’une direction donnée en un seul point du plan focal image.",
    "",
    "En régime de Fraunhofer, le champ est proportionnel, à un facteur de phase près, à la transformée de Fourier du champ dans la pupille. Sous onde plane normale, sa forme dépend de la transmittance.",
  ),
  cases(
    "Ouverture rectangulaire",
    "rectangle",
    "Une onde plane monochromatique arrive normalement sur un rectangle de largeur 2a et de hauteur 2b. La figure s’étale surtout selon la plus petite dimension.",
    "",
    "Dans le plan focal, les extinctions forment deux familles de lignes perpendiculaires. Modifiez la largeur à hauteur constante.",
  ),
  cases(
    "Intensité dans deux directions",
    "product",
    "Les profils selon les deux axes se multiplient. Chaque demi-dimension a ou b (m) règle séparément la largeur du profil associé.",
    eq`I(u,v)=I_0\,\mathrm{sinc}^2(kua)\,\mathrm{sinc}^2(kvb)`,
    "I₀ : intensité centrale ; u, v : cosinus directeurs transverses. k = 2π/λ (rad/m), λ : longueur d’onde (m). sinc(x) = sin(x)/x et sinc(0) = 1.",
  ),
  cases(
    "La fente fine",
    "slit",
    "Quand la largeur 2a est très petite devant la hauteur, l’étalement se fait essentiellement perpendiculairement à la fente.",
    "",
    "Plus la fente est étroite, plus la figure est étalée. Comparez les positions des premières extinctions de part et d’autre du centre.",
  ),
  cases(
    "Le maximum central",
    "single",
    "Entre ses deux premiers minima, le maximum central est deux fois plus large qu’un lobe secondaire en coordonnée u. Les lobes secondaires sont aussi beaucoup moins lumineux.",
    eq`I(u)=I_0\,\mathrm{sinc}^2(kau)`,
    "Coupe centrale : u = sin θ, θ angle à l’axe ; 2a : largeur (m), k = 2π/λ pour la longueur d’onde λ (m). I₀ : intensité maximale.",
  ),
  cases(
    "Ouverture circulaire",
    "airy",
    "Une pupille circulaire éclairée normalement donne une figure à symétrie de révolution : la tache centrale d’Airy est entourée d’anneaux sombres et brillants.",
    eq`I(\alpha)\propto\left[\frac{2J_1(Z)}{Z}\right]^2`,
    "Aux petits angles α (rad), Z = 2πRα/λ. R : rayon de la pupille ; λ : longueur d’onde, en mètres. J₁ : fonction de Bessel du premier type, d’ordre 1.",
  ),
  cases(
    "Rayon de la tache d’Airy",
    "radius",
    "Le premier anneau sombre délimite le disque central. À focale fixe, doubler le diamètre de la pupille divise son rayon par deux.",
    eq`\rho_1\simeq 1{,}22\,\frac{\lambda f}{2R}`,
    "En approximation paraxiale, dans le plan focal : ρ₁ rayon du disque, f distance focale, λ longueur d’onde, 2R diamètre de la pupille. Longueurs en mètres.",
  ),
  cases(
    "La qualité des images",
    "quality",
    "Chaque point lumineux donne une tache de diffraction. Si le diamètre de la pupille diminue, les taches s’élargissent et se recouvrent.",
    "",
    "À séparation fixe, deux sources ponctuelles incohérentes peuvent alors sembler n’en former qu’une.",
  ),
  cases(
    "Critère de Rayleigh",
    "rayleigh",
    "Deux points incohérents de même éclat sont juste résolus lorsque le maximum de l’une des figures d’Airy coïncide avec le premier minimum de l’autre.",
    "",
    "Pupille circulaire. Les courbes fines représentent les contributions individuelles ; la courbe blanche donne leur somme en intensité.",
  ),
  cases(
    "Deux fentes identiques",
    "double",
    "Deux fentes parallèles de largeur 2a, distantes de p entre leurs centres, reçoivent la même onde plane monochromatique en incidence normale.",
    "",
    "Les deux champs cohérents interfèrent. Les franges ne sont pas également lumineuses : leur intensité suit l’enveloppe de diffraction d’une seule fente.",
  ),
  cases(
    "Interférences et diffraction",
    "interference",
    "Le facteur en cosinus produit les franges rapides. Le facteur en sinus cardinal en fixe l’enveloppe.",
    eq`I(u)=4I_s\,\mathrm{sinc}^2(kau)\cos^2\!\left(\frac{kpu}{2}\right)`,
    "Iₛ : intensité centrale d’une fente seule. u = sin θ, θ angle à la normale ; k = 2π/λ. λ longueur d’onde, a demi-largeur et p entraxe en mètres.",
  ),
  cases(
    "De deux à N fentes",
    "many",
    "À largeur et éclairage par fente constants, les maxima principaux s’affinent et leur intensité de crête croît comme N².",
    "",
    "N est le nombre de fentes éclairées. Les tracés sont normalisés à leur propre maximum. La largeur de chaque fente règle l’enveloppe, indépendamment de N.",
  ),
  cases(
    "Entre deux ordres",
    "minima",
    "Pour N fentes équidistantes éclairées uniformément, le facteur d’interférence possède N − 1 minima nuls et N − 2 maxima secondaires entre deux maxima principaux.",
    "",
    "Les pics secondaires deviennent plus nombreux et restent faibles devant les pics principaux. Ici, l’enveloppe de diffraction est retirée pour isoler les interférences.",
  ),
  special("Relais vers Komlan Marcel", "relay", 3, 2, 5),
  grid(
    "Le réseau de diffraction",
    "period",
    "Un réseau présente une transmittance complexe périodique. Son pas p est la distance entre deux motifs consécutifs identiques.",
    eq`\nu=\frac{1}{p}`,
    "ν : fréquence spatiale. Si p est en millimètres, ν donne le nombre de périodes ou traits par millimètre.",
  ),
  grid(
    "Phase ou amplitude ?",
    "types",
    "Un réseau de phase modifie périodiquement le retard de l’onde, par exemple par variation d’épaisseur, sans changer son amplitude dans le cas idéal.",
    "",
    "Un réseau d’amplitude ou d’absorption atténue périodiquement le champ transmis, idéalement sans modifier la phase.",
  ),
  grid(
    "Mélangés et numériques",
    "digital",
    "Un réseau mélangé module à la fois l’amplitude et la phase du champ. Des régions plus absorbantes peuvent aussi retarder l’onde.",
    "",
    "Un réseau numérique code le motif par niveaux discrets. Exemple binaire : deux valeurs de transmission alternent à chaque période.",
  ),
  grid(
    "Relation du réseau",
    "orders",
    "Sous onde plane monochromatique, les contributions des motifs se renforcent quand leur différence de marche vaut un nombre entier de longueurs d’onde.",
    eq`p(\sin\theta_d-\sin\theta_i)=m\lambda`,
    "p = 2a : pas ; λ : longueur d’onde dans le milieu (mêmes unités). θᵢ et θd : angles orientés à la normale, en transmission dans le même milieu. m : ordre entier.",
  ),
  grid(
    "Les ordres de diffraction",
    "directions",
    "À incidence normale, l’ordre zéro continue tout droit. Les ordres opposés sont symétriques. À pas fixé, une onde plus longue est plus déviée pour un même ordre non nul.",
    eq`\sin\theta_d=\frac{m\lambda}{p}`,
    "θd : angle diffracté ; m : ordre entier. Seuls les ordres avec |mλ/p| ≤ 1 sont possibles. Ici, le pas p vaut 1 600 nm et λ est réglable.",
  ),
  grid(
    "Distinguer deux raies",
    "spectral",
    "Deux radiations proches, de longueurs d’onde λ et λ′ = λ + Δλ, peuvent produire des pics qui se confondent.",
    "",
    "À la limite de Rayleigh, le sommet d’une raie tombe sur le premier minimum de l’autre. Δλ désigne alors le plus petit écart discernable.",
  ),
  grid(
    "Pouvoir de résolution",
    "resolution",
    "Plus le nombre de motifs éclairés augmente, plus les raies sont étroites. Deux longueurs d’onde proches deviennent discernables.",
    eq`R=\frac{\lambda}{\Delta\lambda}=mN`,
    "R sans unité, pour un réseau idéal uniformément éclairé à l’ordre positif m. N : motifs éclairés ; λ et l’écart minimal Δλ dans la même unité. Simulation : m = 1, λ = 500 nm, seconde raie à 501 nm.",
  ),
  special("L’essentiel à retenir", "summary", 4),
  special("Merci pour votre attention", "end", 4),
];
