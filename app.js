const sources = [
  {
    title: "Dairy and Food Process and Products Technology - syllabus",
    org: "IIT Kharagpur / NPTEL",
    type: "Public university course PDF",
    url: "https://archive.nptel.ac.in/content/syllabus_pdf/126105013.pdf"
  },
  {
    title: "Dairy and Food Process and Products Technology",
    org: "IIT Kharagpur / NPTEL",
    type: "60 lesson university course",
    url: "https://nptel.ac.in/courses/126105013"
  },
  {
    title: "Wageningen University - Food Process Engineering",
    org: "Wageningen University & Research",
    type: "Course programme",
    url: "https://www.wur.nl/en/education-programmes/master/msc-programmes/msc-food-technology/specialisations/food-process-engineering.htm"
  },
  {
    title: "Food and Biobased Research",
    org: "Wageningen University & Research",
    type: "Fermentation and bioprocess expertise",
    url: "https://www.wur.nl/en/research/food-and-biobased"
  },
  {
    title: "AgroParisTech - Food Engineering",
    org: "AgroParisTech / Universite Paris-Saclay",
    type: "University course area",
    url: "https://www.agroparistech.fr/en/training/engineering-curriculum/"
  },
  {
    title: "Food Science and Technology",
    org: "University of Reading",
    type: "University programme",
    url: "https://www.reading.ac.uk/food"
  },
  {
    title: "Food Systems and Management",
    org: "Cranfield University",
    type: "Food process engineering programme",
    url: "https://www.cranfield.ac.uk/courses/taught/food-systems-and-management"
  },
  {
    title: "Chemical and Process Engineering",
    org: "University of Leeds",
    type: "Engineering programme",
    url: "https://courses.leeds.ac.uk/i546/chemical-and-process-engineering-meng-beng"
  },
  {
    title: "Advanced Chemical Engineering",
    org: "University of Manchester",
    type: "Process engineering programme",
    url: "https://www.manchester.ac.uk/study/masters/courses/list/09831/msc-advanced-chemical-engineering/"
  },
  {
    title: "Food Science and Engineering",
    org: "Politecnico di Milano",
    type: "University programmes",
    url: "https://www.polimi.it/en/education"
  },
  {
    title: "Biotechnology",
    org: "TU Delft",
    type: "Bioprocess and reactor programme",
    url: "https://www.tudelft.nl/en/education/programmes/masters/biotechnology"
  },
  {
    title: "Food Science",
    org: "ETH Zurich",
    type: "University programme",
    url: "https://ethz.ch/en/studies/master/application/food-science.html"
  }
];

const feedstocks = {
  pea: { label: "Yellow pea protein isolate", baseYield: 0.82, protein: 82, solids: 90 },
  soy: { label: "Soy flour", baseYield: 0.78, protein: 55, solids: 88 },
  oat: { label: "Oat protein concentrate", baseYield: 0.74, protein: 68, solids: 86 },
  mycoprotein: { label: "Fungal mycoprotein substrate", baseYield: 0.88, protein: 45, solids: 92 }
};

const routeNames = {
  fermentation: "Fermentation",
  texturization: "Texturization"
};

function getRouteName(route) {
  return route === "fermentation" ? t("fermentation") : t("texturization");
}

let generated = null;
let language = "en";
let helpMode = false;

const translations = {
  en: {
    "nav.simulator": "Simulator", "nav.library": "Process library", "nav.sources": "Sources",
    "inputs": "INPUTS", "factoryParams": "Factory parameters", "output": "OUTPUT",
    "generatedWorkflow": "Generated process workflow", "projectedYield": "Projected yield",
    "proteinContent": "Protein content", "batchTime": "Batch time", "workflow": "Workflow",
    "hypotheses": "Hypotheses", "improvements": "Improvements", "sources": "Sources",
    "fermentation": "Fermentation", "texturization": "Texturization", "draft": "Draft",
    "generated": "Generated", "steps": "steps", "unitOperation": "Unit operation",
    "release": "Release", "hypothesis": "Hypothesis", "calculations": "Calculations",
    "formula": "Formula / assumption", "relatedSource": "Related source",
    "priority": "Priority", "impact": "Estimated impact", "high": "HIGH",
    "medium": "MEDIUM", "low": "LOW", "rawMaterial": "Raw material",
    "productionRoute": "Production route", "temperature": "Temperature", "processPh": "Process pH",
    "batchScale": "Batch scale", "targetMoisture": "Target moisture", "unitOperations": "Unit operations",
    "heatTreatment": "Heat treatment", "separation": "Separation", "drying": "Drying", "extrusion": "Extrusion"
    , "helpMode": "Help", "substrate": "Substrate concentration", "dissolvedOxygen": "Dissolved O₂",
    "nitrogenSource": "Nitrogen source", "residenceTime": "Residence time",
    "screwSpeed": "Screw speed", "barrelPressure": "Barrel pressure", "sensitivity": "Sensitivity",
    "parameterImpact": "PARAMETER IMPACT", "yieldSensitivity": "Projected yield sensitivity",
    "responseSurface": "RESPONSE SURFACE", "temperaturePhYield": "Temperature × pH × yield",
    "lowerYield": "Lower yield", "higherYield": "Higher yield"
  },
  fr: {
    "nav.simulator": "Simulateur", "nav.library": "Bibliothèque des procédés", "nav.sources": "Sources",
    "inputs": "PARAMÈTRES", "factoryParams": "Paramètres d'usine", "output": "RÉSULTAT",
    "generatedWorkflow": "Flux de procédé généré", "projectedYield": "Rendement projeté",
    "proteinContent": "Teneur en protéines", "batchTime": "Durée du lot", "workflow": "Flux",
    "hypotheses": "Hypothèses", "improvements": "Améliorations", "sources": "Sources",
    "fermentation": "Fermentation", "texturization": "Texturisation", "draft": "Brouillon",
    "generated": "Généré", "steps": "étapes", "unitOperation": "Opération",
    "release": "Libération", "hypothesis": "Hypothèse", "calculations": "Calculs",
    "formula": "Formule / hypothèse", "relatedSource": "Source associée",
    "priority": "Priorité", "impact": "Impact estimé", "high": "ÉLEVÉ",
    "medium": "MOYEN", "low": "FAIBLE", "rawMaterial": "Matière première",
    "productionRoute": "Voie de production", "temperature": "Température", "processPh": "pH du procédé",
    "batchScale": "Échelle du lot", "targetMoisture": "Humidité cible", "unitOperations": "Opérations unitaires",
    "heatTreatment": "Traitement thermique", "separation": "Séparation", "drying": "Séchage", "extrusion": "Extrusion"
    , "helpMode": "Aide", "substrate": "Concentration du substrat", "dissolvedOxygen": "O₂ dissous",
    "nitrogenSource": "Source d'azote", "residenceTime": "Temps de séjour",
    "screwSpeed": "Vitesse de vis", "barrelPressure": "Pression du fourreau", "sensitivity": "Sensibilité",
    "parameterImpact": "IMPACT DES PARAMÈTRES", "yieldSensitivity": "Sensibilité du rendement projeté",
    "responseSurface": "SURFACE DE RÉPONSE", "temperaturePhYield": "Température × pH × rendement",
    "lowerYield": "Rendement faible", "higherYield": "Rendement élevé"
  }
};

const bilingualText = {
  "Receive & hydrate": ["Receive & hydrate", "Réception & hydratation"],
  "Prepare culture": ["Prepare culture", "Préparer la culture"],
  "Condition feed": ["Condition feed", "Conditionner la charge"],
  "Heat treatment": ["Heat treatment", "Traitement thermique"],
  "Bioreactor conversion": ["Bioreactor conversion", "Conversion en bioréacteur"],
  "Extrude & texturize": ["Extrude & texturize", "Extrusion & texturisation"],
  "Separate & recover": ["Separate & recover", "Séparer & récupérer"],
  "Dry & finish": ["Dry & finish", "Sécher & finaliser"],
  "Pack & quality release": ["Pack & quality release", "Conditionner & libérer"],
  "Yellow pea protein isolate": ["Yellow pea protein isolate", "Isolat de protéine de pois"],
  "Soy flour": ["Soy flour", "Farine de soja"],
  "Oat protein concentrate": ["Oat protein concentrate", "Concentré protéique d'avoine"],
  "Fungal mycoprotein substrate": ["Fungal mycoprotein substrate", "Substrat de mycoprotéine fongique"]
};

const termDefinitions = {
  substrate: {
    en: ["Substrate concentration", "The amount of fermentable carbon material supplied per litre of broth, often including glucose or another sugar substrate. It affects growth rate, viscosity, oxygen demand, heat generation, and recovery yield."],
    fr: ["Concentration du substrat", "Quantité de source carbonée fermentescible par litre de bouillon, souvent du glucose ou un sucre. Elle influence la croissance, la viscosité, la demande en oxygène, la chaleur dégagée et le rendement."]
  },
  dissolvedOxygen: {
    en: ["Dissolved oxygen", "The oxygen available in the culture broth, normally controlled as a percentage of saturation. It is critical for aerobic fungal or microbial growth and can become a scale-up limitation."],
    fr: ["Oxygène dissous", "Oxygène disponible dans le bouillon, contrôlé comme pourcentage de saturation. Il est essentiel pour la croissance aérobie et peut devenir limitant lors du passage à l'échelle."]
  },
  nitrogen: {
    en: ["Nitrogen source", "A nutrient supply for biomass growth, commonly ammonium salts, urea, or nitrate. It is linked to cellular protein formation and may affect pH and by-product formation."],
    fr: ["Source d'azote", "Apport nutritif pour la croissance, souvent des sels d'ammonium, de l'urée ou des nitrates. Il influence la formation des protéines cellulaires, le pH et les sous-produits."]
  },
  residenceTime: {
    en: ["Residence time", "The average time feed remains in a reactor or unit operation. It is used together with growth rate or conversion kinetics and must also account for mixing and non-ideal flow."],
    fr: ["Temps de séjour", "Temps moyen où la charge reste dans un réacteur ou une opération. Il s'utilise avec la cinétique de croissance ou de conversion et doit tenir compte du mélange et des écarts au modèle idéal."]
  },
  screwSpeed: {
    en: ["Screw speed", "Rotational speed of the extrusion screw. It affects mixing, residence time, pressure, shear, mechanical energy, and texture."],
    fr: ["Vitesse de vis", "Vitesse de rotation de la vis d'extrusion. Elle influence le mélange, le temps de séjour, la pression, le cisaillement, l'énergie mécanique et la texture."]
  },
  barrelPressure: {
    en: ["Barrel pressure", "Pressure measured in the extrusion barrel or before the die. It reflects melt or dough resistance and helps indicate filling, flow stability, and die load."],
    fr: ["Pression du fourreau", "Pression mesurée dans le fourreau ou avant la filière. Elle traduit la résistance du mélange fondu ou pâteux et renseigne sur le remplissage, la stabilité d'écoulement et la charge."]
  },
  feedstock: {
    en: ["Raw material", "The plant-based input supplied to the process, such as pea protein, soy flour, oat concentrate, or fungal substrate."],
    fr: ["Matière première", "La matière d'origine végétale introduite dans le procédé, comme le pois, le soja, l'avoine ou un substrat fongique."]
  },
  route: {
    en: ["Production route", "The main conversion strategy: fermentation uses microorganisms to transform or grow biomass; texturization physically restructures existing protein."],
    fr: ["Voie de production", "La principale stratégie de conversion : la fermentation utilise des microorganismes, tandis que la texturisation restructure physiquement les protéines existantes."]
  },
  fermentation: {
    en: ["Fermentation", "A controlled microbial or fungal conversion process in a bioreactor. Microorganisms consume a substrate and can grow biomass or form metabolites. Operating factors include temperature, pH, aeration, mixing, nutrient balance, residence time, and contamination control. Scale-up may make oxygen transfer and heat removal limiting."],
    fr: ["Fermentation", "Procédé de conversion microbienne ou fongique contrôlé en bioréacteur. Les microorganismes consomment un substrat et peuvent produire de la biomasse ou des métabolites. Les paramètres sont la température, le pH, l'aération, le mélange, les nutriments, le temps de séjour et le contrôle des contaminations. À l'échelle industrielle, l'apport d'oxygène et l'évacuation de chaleur peuvent devenir limitants."]
  },
  texturization: {
    en: ["Texturization", "A physical process that restructures an existing protein feed into a fibrous or meat-like matrix. It commonly combines moisture, heat, pressure, shear, and cooling. The main variables are barrel temperature, screw profile, residence time, moisture, and die geometry."],
    fr: ["Texturisation", "Procédé physique restructurant des protéines existantes en matrice fibreuse ou viandeuse. Il combine généralement humidité, chaleur, pression, cisaillement et refroidissement. Les principales variables sont la température des zones, le profil de vis, le temps de séjour, l'humidité et la géométrie de filière."]
  },
  extrusion: {
    en: ["Extrusion", "A thermomechanical operation where hydrated protein is pushed through a heated screw and die. Shear, pressure, and temperature denature and align proteins, creating texture. Important controls include moisture, screw speed, barrel-zone temperatures, die pressure, mass flow, and specific mechanical energy."],
    fr: ["Extrusion", "Opération thermomécanique où une charge protéique hydratée traverse une vis chauffée puis une filière. Le cisaillement, la pression et la température dénaturent et alignent les protéines pour créer la texture. Les contrôles comprennent l'humidité, la vitesse de vis, les zones de température, la pression de filière, le débit massique et l'énergie mécanique spécifique."]
  },
  heat: {
    en: ["Heat treatment", "Thermal processing that improves safety and shelf life, inactivates enzymes or microbes, and may change protein structure. It requires a validated time-temperature profile and an estimate of heat duty: Q = m × Cp × ΔT, plus sensible and latent loads."],
    fr: ["Traitement thermique", "Opération thermique améliorant la sécurité et la conservation, inactivant les enzymes ou microbes et modifiant la structure des protéines. Elle exige un profil temps-température validé et une estimation de puissance : Q = m × Cp × ΔT, avec les besoins sensibles et latents."]
  },
  separation: {
    en: ["Separation", "A unit operation that divides the feed into protein-rich and discarded or reusable fractions. It may use centrifugation, filtration, decanting, or membrane systems. Recovery is the fraction of target protein retained in the product stream."],
    fr: ["Séparation", "Opération divisant la charge en fractions riches en protéines et en flux rejetés ou valorisables. Elle peut utiliser centrifugation, filtration, décantation ou membranes. La récupération représente la fraction des protéines conservée dans le produit."]
  },
  drying: {
    en: ["Drying", "Water removal by evaporation or hot-air/dehumidified systems. It improves storage stability but can cause thermal damage or change texture. Key outputs include final moisture, water removed, drying time, evaporative duty, and product temperature."],
    fr: ["Séchage", "Retrait de l'eau par évaporation ou systèmes à air chaud/déshydraté. Il améliore la stabilité au stockage mais peut endommager thermiquement le produit ou modifier sa texture. Les paramètres clés sont l'humidité finale, l'eau retirée, la durée, le besoin calorifique et la température."]
  },
  temperature: {
    en: ["Temperature", "The thermal condition controlling reaction rate, microbial activity, protein denaturation, texture, and safety."],
    fr: ["Température", "Condition thermique influant sur la vitesse de réaction, l'activité microbienne, la dénaturation des protéines, la texture et la sécurité."]
  },
  ph: {
    en: ["Process pH", "A measure of acidity or alkalinity that affects protein solubility, microbial growth, extraction, and separation."],
    fr: ["pH du procédé", "Mesure d'acidité ou d'alcalinité influant la solubilité des protéines, la croissance microbienne, l'extraction et la séparation."]
  },
  batchScale: {
    en: ["Batch scale", "The feed mass processed in one batch. Larger scale may introduce mixing, heat-transfer, and residence-time differences."],
    fr: ["Échelle du lot", "Quantité de matière traitée par lot. Une plus grande échelle peut modifier le mélange, les transferts thermiques et les temps de séjour."]
  },
  moisture: {
    en: ["Target moisture", "The desired water content of the product, which affects texture, drying duty, shelf life, and process flow."],
    fr: ["Humidité cible", "Teneur en eau souhaitée dans le produit, influant la texture, le séchage, la conservation et l'écoulement."]
  },
  unitOperations: {
    en: ["Unit operations", "Individual process steps such as heating, separation, drying, or extrusion combined into one workflow."],
    fr: ["Opérations unitaires", "Étapes individuelles comme le chauffage, la séparation, le séchage ou l'extrusion combinées dans un flux."]
  },
  yield: {
    en: ["Projected yield", "Estimated mass of finished protein stream divided by or derived from the modeled feed input."],
    fr: ["Rendement projeté", "Quantité estimée de produit protéique obtenue à partir de la charge initiale modélisée."]
  },
  protein: {
    en: ["Protein content", "Estimated proportion of protein in the finished product on the basis of the selected feed and modeled losses."],
    fr: ["Teneur en protéines", "Proportion estimée de protéines dans le produit fini selon la matière première et les pertes modélisées."]
  },
  batchTime: {
    en: ["Batch time", "Estimated total elapsed processing time, including route, unit operations, and scale allowances."],
    fr: ["Durée du lot", "Temps total estimé du procédé, incluant la voie, les opérations unitaires et les marges d'échelle."]
  }
};

function t(key) {
  return translations[language][key] || key;
}

function bt(text) {
  if (!bilingualText[text]) return text;
  return bilingualText[text][language === "fr" ? 1 : 0];
}

function getInputs() {
  return {
    feedstock: document.getElementById("feedstock").value,
    route: document.querySelector(".segment.active").dataset.route,
    temperature: Number(document.getElementById("temperature").value),
    ph: Number(document.getElementById("ph").value),
    scale: Number(document.getElementById("scale").value),
    moisture: Number(document.getElementById("moisture").value),
    substrate: Number(document.getElementById("substrate").value),
    dissolvedOxygen: Number(document.getElementById("dissolvedOxygen").value),
    nitrogenSource: document.getElementById("nitrogenSource").value,
    residenceTime: Number(document.getElementById("residenceTime").value),
    screwSpeed: Number(document.getElementById("screwSpeed").value),
    barrelPressure: Number(document.getElementById("barrelPressure").value),
    operations: [...document.querySelectorAll("#processType input:checked")].map(input => input.value)
  };
}

function calculateYieldFraction(input) {
  const stock = feedstocks[input.feedstock];
  const tempTarget = input.route === "fermentation" ? 30 : 70;
  const phTarget = input.route === "fermentation" ? 6.2 : 7.0;
  const tempPenalty = Math.abs(input.temperature - tempTarget) * (input.route === "fermentation" ? 0.004 : 0.003);
  const phPenalty = Math.abs(input.ph - phTarget) * 0.012;
  const moistureAdjustment = (65 - input.moisture) * 0.001;
  const oxygenPenalty = input.route === "fermentation" ? Math.abs(input.dissolvedOxygen - 30) * 0.002 : 0;
  const residencePenalty = input.route === "fermentation" ? Math.abs(input.residenceTime - 18) * 0.004 : 0;
  const substratePenalty = input.route === "fermentation" ? Math.abs(input.substrate - 40) * 0.0004 : 0;
  const nitrogenPenalty = input.route === "fermentation"
    ? ({ ammonium: 0, urea: 0.008, nitrate: 0.012 }[input.nitrogenSource] || 0)
    : 0;
  const pressurePenalty = input.route === "texturization" ? Math.abs(input.barrelPressure - 30) * 0.0005 : 0;
  const shearPenalty = input.route === "texturization" ? Math.max(0, 400 - input.screwSpeed) * 0.0001 : 0;
  return Math.max(0.55, stock.baseYield - tempPenalty - phPenalty + moistureAdjustment - oxygenPenalty - residencePenalty - substratePenalty - nitrogenPenalty - pressurePenalty - shearPenalty);
}

function generateWorkflow() {
  const input = getInputs();
  const stock = feedstocks[input.feedstock];
  const yieldFraction = calculateYieldFraction(input);
  const tempPenalty = Math.abs(input.temperature - (input.route === "fermentation" ? 30 : 70)) * (input.route === "fermentation" ? 0.004 : 0.003);
  const phPenalty = Math.abs(input.ph - (input.route === "fermentation" ? 6.2 : 7.0)) * 0.012;
  const oxygenPenalty = input.route === "fermentation" ? Math.abs(input.dissolvedOxygen - 30) * 0.002 : 0;
  const residencePenalty = input.route === "fermentation" ? Math.abs(input.residenceTime - 18) * 0.004 : 0;
  const substratePenalty = input.route === "fermentation" ? Math.abs(input.substrate - 40) * 0.0004 : 0;
  const nitrogenPenalty = input.route === "fermentation" ? ({ ammonium: 0, urea: 0.008, nitrate: 0.012 }[input.nitrogenSource] || 0) : 0;
  const pressurePenalty = input.route === "texturization" ? Math.abs(input.barrelPressure - 30) * 0.0005 : 0;
  const shearPenalty = input.route === "texturization" ? Math.max(0, 400 - input.screwSpeed) * 0.0001 : 0;
  const yieldTonnes = input.scale * yieldFraction;
  const proteinOutput = yieldTonnes * (stock.protein / 100);
  const processPenalty = oxygenPenalty + residencePenalty + substratePenalty + nitrogenPenalty + pressurePenalty + shearPenalty;
  const proteinPercent = Math.max(20, Math.min(88, stock.protein - phPenalty * 100 - tempPenalty * 100 - processPenalty * 100));
  const baseTime = input.route === "fermentation"
    ? input.residenceTime
    : 10;
  const operationTime = input.operations.length * 2.5;
  const totalHours = Math.round(baseTime + operationTime + (input.scale > 20 ? 4 : 0));

  const steps = [
    {
      title: "Receive & hydrate",
      short: "Receive stock and prepare the aqueous feed.",
      detail: "Screen the raw material, verify specification, and hydrate at the selected process conditions before mass transfer or biological conversion.",
      formula: "Hydration water = target solids - incoming solids",
      values: [
        ["Feed solids", `${stock.solids}%`],
        ["Batch input", `${input.scale} t`],
        ["Target moisture", `${input.moisture}%`]
      ],
      sourceIndex: 0
    },
    {
      title: input.route === "fermentation" ? "Prepare culture" : "Condition feed",
      short: input.route === "fermentation" ? "Adjust pH and inoculate the substrate." : "Homogenize and condition protein feed.",
      detail: input.route === "fermentation"
        ? "Blend the hydrated feed, control pH, add nutrients, and inoculate for a controlled biological conversion step."
        : "Homogenize the conditioned feed and adjust pH for controlled protein alignment and texturization.",
      formula: input.route === "fermentation"
        ? "Acid/base dose = C × V × ΔpH / neutralization factor"
        : "Shear duty = torque × rotational speed × time",
      values: [
        ["Set pH", input.ph.toFixed(1)],
        ["Temperature", `${input.temperature}°C`],
        ["Route", getRouteName(input.route)],
        ...(input.route === "fermentation"
          ? [["Nitrogen", input.nitrogenSource]]
          : [])
      ],
      sourceIndex: 0
    }
  ];

  if (input.operations.includes("heat")) {
    steps.push({
      title: "Heat treatment",
      short: "Control thermal lethality and inactivate enzymes.",
      detail: "Apply a time-temperature profile based on the target safety and functionality outcome. The calculation is a process estimate, not a validated lethality schedule.",
      formula: "Q = m × Cp × ΔT",
      values: [
        ["Heat duty", `${Math.round(input.scale * 4.1 * Math.abs(input.temperature - 20))} MJ`],
        ["Inlet", "20°C"],
        ["Target", `${input.temperature}°C`]
      ],
      sourceIndex: 0
    });
  }

  if (input.route === "fermentation") {
    steps.push({
      title: "Bioreactor conversion",
      short: "Convert substrate and build biomass.",
      detail: "Maintain temperature, pH, and mixing in the bioreactor. Model output assumes a homogeneous vessel and no unplanned oxygen or nutrient limitation.",
      formula: "X(t) = X0 × e^(μt); P yield = ΔP / Δsubstrate",
      values: [
        ["Residence", `${input.residenceTime} h`],
        ["Temperature", `${input.temperature}°C`],
        ["Dissolved O₂", `${input.dissolvedOxygen}%`],
        ["Substrate", `${input.substrate} g/L`],
        ["Nitrogen", input.nitrogenSource]
      ],
      sourceIndex: 0
    });
  } else {
    steps.push({
      title: "Extrude & texturize",
      short: "Create fibrous structure using mechanical energy.",
      detail: "Form the hydrated protein matrix through a high-moisture extrusion or texturization zone. Barrel temperature and shear determine protein alignment.",
      formula: "SME = specific mechanical energy = P / mass flow",
      values: [
        ["Barrel zone", `${input.temperature}°C`],
        ["Moisture", `${input.moisture}%`],
        ["Screw speed", `${input.screwSpeed} rpm`],
        ["Barrel pressure", `${input.barrelPressure} bar`]
      ],
      sourceIndex: 0
    });
  }

  if (input.operations.includes("separation")) {
    steps.push({
      title: "Separate & recover",
      short: "Remove liquid fractions and recover the protein stream.",
      detail: "Separate the protein-rich fraction using centrifugation or filtration assumptions. Recovery is modeled as a single ideal separation stage.",
      formula: "Recovery = protein in product / protein in feed",
      values: [
        ["Estimated recovery", `${Math.round(yieldFraction * 100)}%`],
        ["Stage type", "1-stage"],
        ["Protein stream", `${proteinOutput.toFixed(2)} t`]
      ],
      sourceIndex: 0
    });
  }

  if (input.operations.includes("drying")) {
    steps.push({
      title: "Dry & finish",
      short: "Remove water and stabilize the final material.",
      detail: "Use a drying step to reach the target moisture while limiting thermal damage. Evaporative duty is estimated from sensible and latent heat demand.",
      formula: "Water removed = feed mass × (Wi - Wf) / (1 - Wf)",
      values: [
        ["Target moisture", `${input.moisture}%`],
        ["Estimated yield", `${yieldTonnes.toFixed(2)} t`],
        ["Drying duty", "Moderate"]
      ],
      sourceIndex: 0
    });
  }

  steps.push({
    title: "Pack & quality release",
    short: "Measure final quality and route compliant product.",
    detail: "Measure moisture, protein, microbial indicators, and texture before packaging. This final gate is a fictional batch-release model.",
    formula: "Protein balance = Σ protein in + process gain - loss",
    values: [
      ["Protein", `${proteinPercent.toFixed(1)}%`],
      ["Final yield", `${yieldTonnes.toFixed(2)} t`],
      ["Batch time", `${totalHours} h`]
    ],
    sourceIndex: 0
  });

  generated = { input, stock, yieldFraction, yieldTonnes, proteinOutput, proteinPercent, totalHours, steps };
  renderWorkflow();
}

function getStepHelpKey(title) {
  if (title.includes("Extrude")) return "extrusion";
  if (title.includes("Heat")) return "heat";
  if (title.includes("Separate")) return "separation";
  if (title.includes("Dry")) return "drying";
  if (title.includes("Bioreactor") || title.includes("culture")) return "fermentation";
  if (title.includes("hydrate") || title.includes("Prepare")) return "feedstock";
  return "unitOperations";
}

function markWorkflowDirty() {
  if (!generated) return;
  const status = document.getElementById("workflowStatus");
  status.textContent = language === "fr" ? "À générer" : "Unsaved changes";
  status.style.background = "#fbe5d2";
  status.style.color = "#b85d18";
}

function renderWorkflow() {
  if (!generated) return;
  document.getElementById("workflowStatus").textContent = t("generated");
  document.getElementById("workflowStatus").style.background = "#dfeaf3";
  document.getElementById("workflowStatus").style.color = "#025292";
  document.getElementById("yieldValue").textContent = `${generated.yieldTonnes.toFixed(2)} t`;
  document.getElementById("proteinValue").textContent = `${generated.proteinPercent.toFixed(1)}%`;
  document.getElementById("timeValue").textContent = `${generated.totalHours} h`;
  document.getElementById("stepCount").textContent = `${generated.steps.length} ${t("steps")}`;

  const workflow = document.getElementById("workflow");
  workflow.innerHTML = generated.steps.map((step, index) => `
    <div class="workflow-step">
      <button class="step-card ${index === 3 ? "highlight" : ""}" type="button" data-step="${index}" data-help="${getStepHelpKey(step.title)}">
        <span class="step-number">${String(index + 1).padStart(2, "0")}</span>
        <h3>${bt(step.title)}</h3>
        <p>${translateDynamic(step.short)}</p>
        <span class="step-tag">${index === generated.steps.length - 1 ? t("release") : t("unitOperation")}</span>
      </button>
    </div>
  `).join("");

  workflow.querySelectorAll(".step-card").forEach(card => {
    card.addEventListener("click", () => openStep(Number(card.dataset.step)));
  });

  renderHypotheses();
  renderRecommendations();
  renderSensitivity();
  renderSources();
}

function translateDynamic(text) {
  const map = {
    "Receive stock and prepare the aqueous feed.": ["Receive stock and prepare the aqueous feed.", "Recevoir la matière première et préparer la charge aqueuse."],
    "Adjust pH and inoculate the substrate.": ["Adjust pH and inoculate the substrate.", "Ajuster le pH et inoculer le substrat."],
    "Homogenize and condition protein feed.": ["Homogenize and condition protein feed.", "Homogénéiser et conditionner la charge protéique."],
    "Control thermal lethality and inactivate enzymes.": ["Control thermal lethality and inactivate enzymes.", "Contrôler l'effet thermique et inactiver les enzymes."],
    "Convert substrate and build biomass.": ["Convert substrate and build biomass.", "Convertir le substrat et produire la biomasse."],
    "Create fibrous structure using mechanical energy.": ["Create fibrous structure using mechanical energy.", "Créer une structure fibreuse par apport mécanique."],
    "Remove liquid fractions and recover the protein stream.": ["Remove liquid fractions and recover the protein stream.", "Éliminer les fractions liquides et récupérer le flux protéique."],
    "Remove water and stabilize the final material.": ["Remove water and stabilize the final material.", "Retirer l'eau et stabiliser le produit final."],
    "Measure final quality and route compliant product.": ["Measure final quality and route compliant product.", "Mesurer la qualité finale et orienter le produit conforme."]
  };
  return map[text] ? map[text][language === "fr" ? 1 : 0] : text;
}

function openStep(index) {
  const step = generated.steps[index];
  const source = sources[step.sourceIndex];
  document.getElementById("drawerContent").innerHTML = `
    <p class="drawer-step-number">${language === "fr" ? "ÉTAPE" : "STEP"} ${String(index + 1).padStart(2, "0")}</p>
    <h2>${bt(step.title)}</h2>
    <p class="drawer-description">${translateDynamic(step.detail)}</p>
    <div class="drawer-section">
      <h3>${t("hypothesis")}</h3>
      <p class="drawer-description">${translateDynamic(getStepHypothesis(index, step))}</p>
    </div>
    <div class="drawer-section">
      <h3>${t("calculations")}</h3>
      <div class="calc-grid">
        ${step.values.map(([label, value]) => `<div class="calc-box"><span>${label}</span><strong>${value}</strong></div>`).join("")}
      </div>
    </div>
    <div class="drawer-section">
      <h3>${t("formula")}</h3>
      <div class="formula">${translateDynamic(step.formula)}</div>
    </div>
    <div class="drawer-section">
      <h3>${t("relatedSource")}</h3>
      <a class="source-card" href="${source.url}" target="_blank" rel="noopener">
        <div class="source-icon">PDF</div>
        <div><h3>${source.title}</h3><p>${source.org} · ${source.type}</p></div>
        <span>↗</span>
      </a>
    </div>
  `;
  document.getElementById("stepDrawer").classList.add("open");
  document.getElementById("stepDrawer").setAttribute("aria-hidden", "false");
  document.getElementById("drawerBackdrop").classList.add("open");
}

function getStepHypothesis(index, step) {
  if (step.title.includes("Heat")) return "A controlled temperature profile will improve microbiological safety and enzyme inactivation without excessive protein damage.";
  if (step.title.includes("Bioreactor")) return "Operating near 30°C and pH 6.2 will support stable biomass conversion while avoiding a severe growth-limiting shift.";
  if (step.title.includes("Extrude")) return "Moderate moisture and barrel temperature will promote protein alignment and a fibrous, meat-like texture.";
  if (step.title.includes("Separate")) return "A single-stage recovery can retain most protein while removing excess liquid and soluble non-protein components.";
  if (step.title.includes("Dry")) return "Controlled drying will reach the target moisture while limiting thermal damage and preserving functional protein.";
  return "Feed handling, hydration, and final quality gates are assumed to remain stable across the selected batch scale.";
}

function renderRecommendations() {
  const input = generated.input;
  const recommendations = [];

  if (input.route === "fermentation") {
    const deviation = Math.abs(input.temperature - 30);
    if (deviation > 3) recommendations.push({
      level: "high",
      title: language === "fr" ? "Recentrer la température du bioréacteur" : "Recenter bioreactor temperature",
      text: language === "fr"
        ? `Passer de ${input.temperature}°C vers une plage proche de 30°C afin de réduire la dérive de croissance.`
        : `Move from ${input.temperature}°C toward a range near 30°C to reduce growth-rate drift.`,
      impact: language === "fr" ? "Rendement" : "Yield"
    });
    const phDeviation = Math.abs(input.ph - 6.2);
    if (phDeviation > 0.3) recommendations.push({
      level: "high",
      title: language === "fr" ? "Stabiliser le pH autour de 6,2" : "Stabilize pH near 6.2",
      text: language === "fr"
        ? `Piloter le pH à ±0,2 autour de 6,2 pour limiter les pertes de conversion.`
        : `Control pH within ±0.2 of 6.2 to limit conversion losses.`,
      impact: language === "fr" ? "Conversion" : "Conversion"
    });
  } else if (input.route === "texturization") {
    const tempDeviation = Math.abs(input.temperature - 70);
    if (tempDeviation > 5) recommendations.push({
      level: "high",
      title: language === "fr" ? "Optimiser la température de baril" : "Optimize barrel temperature",
      text: language === "fr"
        ? `Tester une plage de 65 à 75°C pour améliorer l'alignement protéique.`
        : `Test a 65–75°C zone to improve protein alignment.`,
      impact: language === "fr" ? "Texture" : "Texture"
    });
  }

  if (input.moisture < 55 || input.moisture > 75) recommendations.push({
    level: "medium",
    title: language === "fr" ? "Étalonner l'humidité cible" : "Calibrate target moisture",
    text: language === "fr"
      ? `Tester une humidité plus proche de 65% avant de confirmer le réglage actuel.`
      : `Trial a target closer to 65% before confirming the current setting.`,
    impact: language === "fr" ? "Qualité" : "Quality"
  });

  if (!input.operations.includes("separation")) recommendations.push({
    level: "high",
    title: language === "fr" ? "Ajouter une récupération protéique" : "Add protein recovery",
    text: language === "fr"
      ? "Introduire une séparation centrifuge ou membranaire pour concentrer le flux protéique."
      : "Introduce centrifugal or membrane separation to concentrate the protein stream.",
    impact: language === "fr" ? "Rendement" : "Yield"
  });

  if (!input.operations.includes("drying")) recommendations.push({
    level: "medium",
    title: language === "fr" ? "Évaluer une étape de séchage" : "Evaluate a drying step",
    text: language === "fr"
      ? "Sécher jusqu'à l'humidité cible pour améliorer la stabilité au stockage."
      : "Dry to the target moisture to improve storage stability.",
    impact: language === "fr" ? "Stabilité" : "Stability"
  });

  if (recommendations.length === 0) recommendations.push({
    level: "low",
    title: language === "fr" ? "Réaliser une campagne de confirmation" : "Run a confirmation campaign",
    text: language === "fr"
      ? "Les paramètres sont proches des cibles; confirmer la répétabilité sur trois lots pilotes."
      : "Parameters are near target; confirm repeatability across three pilot batches.",
    impact: language === "fr" ? "Fiabilité" : "Reliability"
  });

  document.getElementById("recommendations").innerHTML = recommendations.map((item, index) => `
    <article class="recommendation ${item.level}">
      <div class="priority">${String(index + 1).padStart(2, "0")}</div>
      <div>
        <h3>${item.title}</h3>
        <p>${item.text}</p>
      </div>
      <div class="impact"><span>${t("impact")}</span><strong>${item.impact}</strong></div>
    </article>
  `).join("");
}

function renderSensitivity() {
  if (!generated) return;
  const base = generated.input;
  const oneAtATime = [];

  const addSensitivity = (label, key, low, high) => {
    const lowInput = { ...base, [key]: low };
    const highInput = { ...base, [key]: high };
    const delta = Math.abs(calculateYieldFraction(highInput) - calculateYieldFraction(lowInput)) * base.scale;
    oneAtATime.push({ label, delta });
  };

  addSensitivity(language === "fr" ? "Température" : "Temperature", "temperature", base.route === "fermentation" ? 20 : 50, base.route === "fermentation" ? 45 : 90);
  addSensitivity("pH", "ph", 4.5, 8.5);
  addSensitivity(language === "fr" ? "Humidité" : "Moisture", "moisture", 20, 85);
  if (base.route === "fermentation") {
    addSensitivity(language === "fr" ? "Oxygène" : "Oxygen", "dissolvedOxygen", 10, 100);
    addSensitivity(language === "fr" ? "Substrat" : "Substrate", "substrate", 10, 150);
    addSensitivity(language === "fr" ? "Séjour" : "Residence", "residenceTime", 4, 72);
  } else {
    addSensitivity(language === "fr" ? "Vis" : "Screw", "screwSpeed", 100, 1000);
    addSensitivity(language === "fr" ? "Pression" : "Pressure", "barrelPressure", 5, 100);
  }

  oneAtATime.sort((a, b) => b.delta - a.delta);
  const maxDelta = Math.max(...oneAtATime.map(item => item.delta), 0.01);
  document.getElementById("sensitivityChart").innerHTML = oneAtATime.map(item => `
    <div class="sensitivity-row">
      <span>${item.label}</span>
      <div class="sensitivity-track"><div class="sensitivity-bar" style="width:${Math.max(3, item.delta / maxDelta * 100)}%"></div></div>
      <span>${item.delta.toFixed(2)} t</span>
    </div>
  `).join("");

  const svg = document.getElementById("responseSurface");
  const tempMin = base.route === "fermentation" ? 20 : 50;
  const tempMax = base.route === "fermentation" ? 45 : 90;
  const phMin = 4;
  const phMax = 9;
  const cols = 7;
  const rows = 7;
  const left = 42;
  const top = 18;
  const plotWidth = 300;
  const plotHeight = 210;
  const cellWidth = plotWidth / cols;
  const cellHeight = plotHeight / rows;
  const values = [];

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const temperature = tempMin + (tempMax - tempMin) * col / (cols - 1);
      const ph = phMax - (phMax - phMin) * row / (rows - 1);
      values.push({ row, col, temperature, ph, yieldFraction: calculateYieldFraction({ ...base, temperature, ph }) });
    }
  }

  const minYield = Math.min(...values.map(value => value.yieldFraction));
  const maxYield = Math.max(...values.map(value => value.yieldFraction));
  const cells = values.map(value => {
    const normalized = maxYield === minYield ? 1 : (value.yieldFraction - minYield) / (maxYield - minYield);
    const red = Math.round(223 + (234 - 223) * normalized);
    const green = Math.round(247 - (247 - 119) * normalized);
    const blue = Math.round(230 - (230 - 27) * normalized);
    return `<rect x="${left + value.col * cellWidth}" y="${top + value.row * cellHeight}" width="${cellWidth + 0.5}" height="${cellHeight + 0.5}" fill="rgb(${red},${green},${blue})"><title>${value.temperature.toFixed(0)}°C, pH ${value.ph.toFixed(1)}: ${(value.yieldFraction * base.scale).toFixed(2)} t</title></rect>`;
  }).join("");

  const xLabels = [0, 3, 6].map(col => {
    const value = tempMin + (tempMax - tempMin) * col / (cols - 1);
    return `<text x="${left + col * cellWidth + cellWidth / 2}" y="248" text-anchor="middle" fill="#68766f" font-size="9">${value.toFixed(0)}°C</text>`;
  }).join("");
  const yLabels = [0, 3, 6].map(row => {
    const value = phMax - (phMax - phMin) * row / (rows - 1);
    return `<text x="34" y="${top + row * cellHeight + cellHeight / 2 + 3}" text-anchor="end" fill="#68766f" font-size="9">${value.toFixed(1)}</text>`;
  }).join("");
  svg.innerHTML = `${cells}<text x="${left + plotWidth / 2}" y="258" text-anchor="middle" fill="#025292" font-size="9">${language === "fr" ? "Température" : "Temperature"}</text>${xLabels}${yLabels}`;
}

function renderHypotheses() {
  const hypothesisItems = language === "fr" ? [
    ["Température du procédé", `Une cible de ${generated.input.temperature}°C doit équilibrer vitesse de réaction, texture et dommage thermique pour la voie ${getRouteName(generated.input.route).toLowerCase()}.`],
    ["Récupération protéique", `La récupération modélisée est de ${Math.round(generated.yieldFraction * 100)} %; elle dépend de la composition et de l'efficacité de séparation.`],
    ["Montée en échelle", `Un lot de ${generated.input.scale} t est supposé sans pénalité majeure de transfert thermique ou de mélange.`],
    ["Cible qualité", `Une teneur finale de ${generated.proteinPercent.toFixed(1)} % suppose aucune perte non modélisée lors du séchage ou du conditionnement.`]
  ] : [
    ["Process temperature", `Targeting ${generated.input.temperature}°C is hypothesized to balance reaction rate, texture, and thermal damage for the ${getRouteName(generated.input.route).toLowerCase()} route.`],
    ["Protein recovery", `The modeled recovery is ${Math.round(generated.yieldFraction * 100)}%; yield is sensitive to feed composition and separation efficiency.`],
    ["Scale-up", `A ${generated.input.scale} t batch is assumed to have no major heat-transfer or mixing penalty beyond the added batch allowance.`],
    ["Quality target", `Final protein content of ${generated.proteinPercent.toFixed(1)}% assumes no unmodeled loss during drying or packing.`]
  ];
  document.getElementById("hypothesesDetail").innerHTML = hypothesisItems.map(([title, text], i) => `
    <div class="hypothesis">
      <span class="hypothesis-index">${i + 1}</span>
      <div><h3>${title}</h3><p>${text}</p></div>
    </div>
  `).join("");
}

function renderSources() {
  const sourceHeader = language === "fr"
    ? `<div class="source-note">Références universitaires publiques vérifiables · les paramètres de démonstration restent des hypothèses et non des spécifications industrielles.</div>`
    : `<div class="source-note">Public academic references · demonstration parameters remain assumptions, not validated industrial specifications.</div>`;
  document.getElementById("sourcesList").innerHTML = sourceHeader + sources.map((source, i) => `
    <a class="source-card" href="${source.url}" target="_blank" rel="noopener">
      <div class="source-icon">A${i + 1}</div>
      <div><h3>${source.title}</h3><p>${source.org} · ${source.type}</p></div>
      <span>↗</span>
    </a>
  `).join("");

  document.getElementById("allSources").innerHTML = document.getElementById("sourcesList").innerHTML;
}

document.getElementById("temperature").addEventListener("input", event => {
  document.getElementById("temperatureOut").textContent = `${event.target.value}°C`;
});
document.getElementById("ph").addEventListener("input", event => {
  document.getElementById("phOut").textContent = Number(event.target.value).toFixed(1);
});

document.getElementById("processForm").addEventListener("input", markWorkflowDirty);
document.getElementById("processForm").addEventListener("change", markWorkflowDirty);

document.querySelectorAll(".segment").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".segment").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const fermentation = button.dataset.route === "fermentation";
    document.getElementById("fermentationInputs").hidden = !fermentation;
    document.getElementById("texturizationInputs").hidden = fermentation;
    document.getElementById("temperature").min = fermentation ? "20" : "50";
    document.getElementById("temperature").max = fermentation ? "45" : "90";
    document.getElementById("temperature").value = fermentation ? "30" : "70";
    document.getElementById("temperatureMinLabel").textContent = fermentation ? "20°C" : "50°C";
    document.getElementById("temperatureMaxLabel").textContent = fermentation ? "45°C" : "90°C";
    document.getElementById("temperatureOut").textContent = fermentation ? "30°C" : "70°C";
    document.getElementById("ph").value = fermentation ? "6.2" : "7.0";
    document.getElementById("phOut").textContent = fermentation ? "6.2" : "7.0";
    markWorkflowDirty();
  });
});

document.querySelectorAll(".tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(item => item.classList.remove("active"));
    document.querySelectorAll(".tab-content").forEach(item => item.classList.remove("active"));
    tab.classList.add("active");
    document.getElementById(`${tab.dataset.tab}Tab`).classList.add("active");
  });
});

document.querySelectorAll(".nav-item").forEach(item => {
  item.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach(nav => nav.classList.remove("active"));
    document.querySelectorAll(".view").forEach(view => view.classList.remove("active"));
    item.classList.add("active");
    document.getElementById(`${item.dataset.view}View`).classList.add("active");
  });
});

document.getElementById("generateBtn").addEventListener("click", generateWorkflow);
document.getElementById("drawerClose").addEventListener("click", () => {
  document.getElementById("stepDrawer").classList.remove("open");
  document.getElementById("stepDrawer").setAttribute("aria-hidden", "true");
  document.getElementById("drawerBackdrop").classList.remove("open");
});
document.getElementById("drawerBackdrop").addEventListener("click", () => document.getElementById("drawerClose").click());

document.getElementById("resetBtn").addEventListener("click", () => {
  document.getElementById("processForm").reset();
  document.getElementById("temperatureOut").textContent = "30°C";
  document.getElementById("phOut").textContent = "6.2";
  document.getElementById("temperature").min = "20";
  document.getElementById("temperature").max = "45";
  document.getElementById("temperature").value = "30";
  document.getElementById("ph").value = "6.2";
  document.getElementById("temperatureMinLabel").textContent = "20°C";
  document.getElementById("temperatureMaxLabel").textContent = "45°C";
  document.getElementById("fermentationInputs").hidden = false;
  document.getElementById("texturizationInputs").hidden = true;
  document.querySelectorAll(".segment").forEach((item, i) => item.classList.toggle("active", i === 0));
  generateWorkflow();
});

document.getElementById("exportBtn").addEventListener("click", () => {
  if (!generated) return;
  const labels = language === "fr"
    ? ["Flux de procédé - Laboratoire protéines", "Matière première", "Voie", "Rendement projeté", "Protéines", "Durée du lot"]
    : ["Plant Lab - Generated Process Workflow", "Feedstock", "Route", "Projected yield", "Protein", "Batch time"];
  const text = [
    labels[0],
    `${labels[1]}: ${bt(generated.stock.label)}`,
    `${labels[2]}: ${getRouteName(generated.input.route)}`,
    `${labels[3]}: ${generated.yieldTonnes.toFixed(2)} t`,
    `${labels[4]}: ${generated.proteinPercent.toFixed(1)}%`,
    `${labels[5]}: ${generated.totalHours} h`,
    "",
    ...generated.steps.map((step, i) => `${i + 1}. ${step.title}: ${step.short}`)
  ].join("\n");
  const blob = new Blob([text], { type: "text/plain" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "protein-process-workflow.txt";
  link.click();
  URL.revokeObjectURL(link.href);
});

const libraryItems = [
  ["Hydration", "Controlled water addition and mixing for raw material preparation."],
  ["Heat treatment", "Thermal processing for safety, enzyme control, and protein functionality."],
  ["Fermentation", "Biological conversion using a controlled microorganism and substrate."],
  ["Separation", "Centrifugal or filtration recovery of the protein-rich stream."],
  ["Extrusion", "Thermomechanical shaping and texturization of hydrated protein."],
  ["Drying", "Water removal and stabilization for storage and packaging."]
];
document.getElementById("libraryGrid").innerHTML = libraryItems.map(([title, text]) => `
  <article class="library-card"><h3>${title}</h3><p>${text}</p></article>
`).join("");

function applyLanguage() {
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach(element => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll(".language-option").forEach(button => {
    button.classList.toggle("active", button.dataset.lang === language);
  });

  const feedstockSelect = document.getElementById("feedstock");
  [...feedstockSelect.options].forEach(option => {
    option.textContent = bt(feedstocks[option.value].label);
  });

  if (generated) renderWorkflow();
}

document.querySelectorAll(".language-option").forEach(button => {
  button.addEventListener("click", () => {
    language = button.dataset.lang;
    applyLanguage();
  });
});

const helpToggle = document.getElementById("helpToggle");
let termTooltip = null;

function showTermTooltip(element, event) {
  if (!helpMode) return;
  const definition = termDefinitions[element.dataset.help];
  if (!definition) return;

  termTooltip = document.createElement("div");
  termTooltip.className = "term-tooltip";
  termTooltip.innerHTML = `<strong>${definition[language][0]}</strong>${definition[language][1]}`;
  document.body.appendChild(termTooltip);

  const rect = element.getBoundingClientRect();
  const left = Math.min(window.innerWidth - 290, rect.left);
  const preferredTop = rect.bottom + 8;
  const top = preferredTop + 110 > window.innerHeight ? rect.top - 118 : preferredTop;
  termTooltip.style.left = `${Math.max(8, left)}px`;
  termTooltip.style.top = `${Math.max(8, top)}px`;
}

function hideTermTooltip() {
  if (termTooltip) {
    termTooltip.remove();
    termTooltip = null;
  }
}

document.addEventListener("mouseover", event => {
  const element = event.target.closest("[data-help]");
  if (!element) return;
  showTermTooltip(element, event);
});

document.addEventListener("mouseout", event => {
  if (event.target.closest("[data-help]")) hideTermTooltip();
});

helpToggle.addEventListener("click", () => {
  helpMode = !helpMode;
  helpToggle.classList.toggle("active", helpMode);
  helpToggle.setAttribute("aria-pressed", String(helpMode));
  document.body.classList.toggle("help-active", helpMode);
  if (!helpMode) hideTermTooltip();
});

generateWorkflow();
