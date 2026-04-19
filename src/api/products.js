// Mock product data mirroring the real Bluum Peptides store
// Replace with Shopify Storefront API calls when ready

export const products = [
  {
    id: "gid://shopify/Product/1",
    handle: "bpc-157",
    title: "BPC-157",
    description:
      "Body Protection Compound-157 is a synthetic peptide consisting of 15 amino acids. It is a partial sequence of body protection compound (BPC) that is found in human gastric juice.",
    descriptionHtml:
      "<p>Body Protection Compound-157 is a synthetic peptide consisting of 15 amino acids. It is a partial sequence of body protection compound (BPC) that is found in human gastric juice.</p><p>Research indicates BPC-157 has been shown to accelerate wound healing, including tendon-to-bone healing and superior healing of damaged ligaments.</p>",
    vendor: "Bluum Peptides",
    productType: "Peptide",
    tags: ["peptide", "research", "bpc", "healing"],
    availableForSale: true,
    priceRange: {
      minVariantPrice: { amount: "40.00", currencyCode: "USD" },
      maxVariantPrice: { amount: "65.00", currencyCode: "USD" },
    },
    compareAtPriceRange: { minVariantPrice: null, maxVariantPrice: null },
    images: [
      {
        url: "https://placehold.co/600x600/F0EFEB/24201F?text=BPC-157+5mg",
        altText: "BPC-157 5mg vial",
        width: 600,
        height: 600,
      },
      {
        url: "https://placehold.co/600x600/E8E7E3/24201F?text=BPC-157+Box",
        altText: "BPC-157 packaging",
        width: 600,
        height: 600,
      },
    ],
    variants: [
      {
        id: "v1-1",
        title: "5mg",
        price: { amount: "40.00", currencyCode: "USD" },
        compareAtPrice: null,
        availableForSale: true,
        quantityAvailable: 50,
        selectedOptions: [{ name: "Size", value: "5mg" }],
      },
      {
        id: "v1-2",
        title: "10mg",
        price: { amount: "65.00", currencyCode: "USD" },
        compareAtPrice: null,
        availableForSale: true,
        quantityAvailable: 30,
        selectedOptions: [{ name: "Size", value: "10mg" }],
      },
    ],
    specs: {
      sequence: "Gly-Glu-Pro-Pro-Pro-Gly-Lys-Pro-Ala-Asp-Asp-Ala-Gly-Leu-Val",
      molecularFormula: "C62H98N16O22",
      molecularWeight: "1419.53 g/mol",
      cas: "137525-51-0",
      purity: "≥98%",
      storage: "Lyophilized, store at -20°C",
      appearance: "White lyophilized powder",
    },
    coa: {
      batchNumber: "BPC-2024-0847",
      reportNumber: "JA-2024-1192",
      purity: "99.2%",
      testDate: "2024-03-15",
      lab: "Janoshik Analytical",
    },
  },
  {
    id: "gid://shopify/Product/2",
    handle: "tb-500",
    title: "TB-500",
    description:
      "Thymosin Beta-4 (TB-500) is a naturally occurring peptide present in almost all animal and human cells. TB-500 is a synthetic version of the naturally occurring peptide.",
    descriptionHtml:
      "<p>Thymosin Beta-4 (TB-500) is a naturally occurring peptide present in almost all animal and human cells.</p>",
    vendor: "Bluum Peptides",
    productType: "Peptide",
    tags: ["peptide", "research", "thymosin"],
    availableForSale: true,
    priceRange: {
      minVariantPrice: { amount: "45.00", currencyCode: "USD" },
      maxVariantPrice: { amount: "75.00", currencyCode: "USD" },
    },
    compareAtPriceRange: { minVariantPrice: null, maxVariantPrice: null },
    images: [
      {
        url: "https://placehold.co/600x600/F0EFEB/24201F?text=TB-500+5mg",
        altText: "TB-500 5mg vial",
        width: 600,
        height: 600,
      },
      {
        url: "https://placehold.co/600x600/E8E7E3/24201F?text=TB-500+Box",
        altText: "TB-500 packaging",
        width: 600,
        height: 600,
      },
    ],
    variants: [
      {
        id: "v2-1",
        title: "5mg",
        price: { amount: "45.00", currencyCode: "USD" },
        compareAtPrice: null,
        availableForSale: true,
        quantityAvailable: 40,
        selectedOptions: [{ name: "Size", value: "5mg" }],
      },
      {
        id: "v2-2",
        title: "10mg",
        price: { amount: "75.00", currencyCode: "USD" },
        compareAtPrice: null,
        availableForSale: true,
        quantityAvailable: 25,
        selectedOptions: [{ name: "Size", value: "10mg" }],
      },
    ],
    specs: {
      sequence: "Ac-Ser-Asp-Lys-Pro",
      molecularFormula: "C212H350N56O78S",
      molecularWeight: "4963.44 g/mol",
      cas: "77591-33-4",
      purity: "≥98%",
      storage: "Lyophilized, store at -20°C",
      appearance: "White lyophilized powder",
    },
    coa: {
      batchNumber: "TB5-2024-0623",
      reportNumber: "JA-2024-1204",
      purity: "98.7%",
      testDate: "2024-03-20",
      lab: "Janoshik Analytical",
    },
  },
  {
    id: "gid://shopify/Product/3",
    handle: "bpc-157-tb-500-blend",
    title: "BPC-157 / TB-500 Blend",
    description:
      "A synergistic blend combining BPC-157 and TB-500 for enhanced research applications. This combination has been studied for its complementary mechanisms of action.",
    descriptionHtml:
      "<p>A synergistic blend combining BPC-157 and TB-500 for enhanced research applications.</p>",
    vendor: "Bluum Peptides",
    productType: "Blend",
    tags: ["peptide", "blend", "bpc", "thymosin"],
    availableForSale: true,
    priceRange: {
      minVariantPrice: { amount: "100.00", currencyCode: "USD" },
      maxVariantPrice: { amount: "160.00", currencyCode: "USD" },
    },
    compareAtPriceRange: { minVariantPrice: null, maxVariantPrice: null },
    images: [
      {
        url: "https://placehold.co/600x600/F0EFEB/24201F?text=BPC+TB+Blend",
        altText: "BPC-157 / TB-500 Blend",
        width: 600,
        height: 600,
      },
      {
        url: "https://placehold.co/600x600/E8E7E3/24201F?text=Blend+Box",
        altText: "BPC-157 / TB-500 Blend packaging",
        width: 600,
        height: 600,
      },
    ],
    variants: [
      {
        id: "v3-1",
        title: "10mg (5mg/5mg)",
        price: { amount: "100.00", currencyCode: "USD" },
        compareAtPrice: null,
        availableForSale: true,
        quantityAvailable: 20,
        selectedOptions: [{ name: "Size", value: "10mg (5mg/5mg)" }],
      },
      {
        id: "v3-2",
        title: "20mg (10mg/10mg)",
        price: { amount: "160.00", currencyCode: "USD" },
        compareAtPrice: null,
        availableForSale: true,
        quantityAvailable: 15,
        selectedOptions: [{ name: "Size", value: "20mg (10mg/10mg)" }],
      },
    ],
    specs: {
      molecularFormula: "BPC-157 + TB-500 blend",
      purity: "≥98%",
      storage: "Lyophilized, store at -20°C",
      appearance: "White lyophilized powder",
    },
    coa: {
      batchNumber: "BT-2024-0412",
      reportNumber: "JA-2024-1210",
      purity: "99.0%",
      testDate: "2024-04-01",
      lab: "Janoshik Analytical",
    },
  },
  {
    id: "gid://shopify/Product/4",
    handle: "5-amino-1mq",
    title: "5-Amino-1MQ",
    description:
      "5-Amino-1-methylquinolinium is a small molecule that blocks the activity of NNMT (nicotinamide N-methyltransferase), an enzyme involved in energy metabolism.",
    descriptionHtml:
      "<p>5-Amino-1-methylquinolinium is a small molecule that blocks the activity of NNMT.</p>",
    vendor: "Bluum Peptides",
    productType: "Small Molecule",
    tags: ["small-molecule", "research", "metabolism"],
    availableForSale: true,
    priceRange: {
      minVariantPrice: { amount: "65.00", currencyCode: "USD" },
      maxVariantPrice: { amount: "65.00", currencyCode: "USD" },
    },
    compareAtPriceRange: { minVariantPrice: null, maxVariantPrice: null },
    images: [
      {
        url: "https://placehold.co/600x600/F0EFEB/24201F?text=5-Amino-1MQ",
        altText: "5-Amino-1MQ",
        width: 600,
        height: 600,
      },
    ],
    variants: [
      {
        id: "v4-1",
        title: "50mg",
        price: { amount: "65.00", currencyCode: "USD" },
        compareAtPrice: null,
        availableForSale: true,
        quantityAvailable: 35,
        selectedOptions: [{ name: "Size", value: "50mg" }],
      },
    ],
    specs: {
      molecularFormula: "C10H13N2O·Cl",
      molecularWeight: "212.68 g/mol",
      cas: "42816-53-3",
      purity: "≥98%",
      storage: "Store at room temperature",
      appearance: "Off-white powder",
    },
    coa: {
      batchNumber: "AMQ-2024-0331",
      reportNumber: "BR-2024-0089",
      purity: "99.1%",
      testDate: "2024-02-28",
      lab: "BioRegen",
    },
  },
  {
    id: "gid://shopify/Product/5",
    handle: "ahk-cu",
    title: "AHK-Cu",
    description:
      "AHK-Cu (Copper peptide Alanine-Histidine-Lysine) is a tripeptide complex with copper. Research suggests it may play a role in tissue remodeling.",
    descriptionHtml:
      "<p>AHK-Cu (Copper peptide Alanine-Histidine-Lysine) is a tripeptide complex with copper.</p>",
    vendor: "Bluum Peptides",
    productType: "Peptide",
    tags: ["peptide", "copper", "research"],
    availableForSale: true,
    priceRange: {
      minVariantPrice: { amount: "55.00", currencyCode: "USD" },
      maxVariantPrice: { amount: "55.00", currencyCode: "USD" },
    },
    compareAtPriceRange: { minVariantPrice: null, maxVariantPrice: null },
    images: [
      {
        url: "https://placehold.co/600x600/F0EFEB/24201F?text=AHK-Cu",
        altText: "AHK-Cu vial",
        width: 600,
        height: 600,
      },
    ],
    variants: [
      {
        id: "v5-1",
        title: "50mg",
        price: { amount: "55.00", currencyCode: "USD" },
        compareAtPrice: null,
        availableForSale: true,
        quantityAvailable: 45,
        selectedOptions: [{ name: "Size", value: "50mg" }],
      },
    ],
    specs: {
      molecularFormula: "C12H21CuN5O4",
      molecularWeight: "378.87 g/mol",
      purity: "≥98%",
      storage: "Lyophilized, store at -20°C",
      appearance: "Blue lyophilized powder",
    },
    coa: {
      batchNumber: "AHK-2024-0215",
      reportNumber: "JA-2024-1156",
      purity: "98.9%",
      testDate: "2024-02-15",
      lab: "Janoshik Analytical",
    },
  },
  {
    id: "gid://shopify/Product/6",
    handle: "ghk-cu",
    title: "GHK-Cu",
    description:
      "GHK-Cu (Copper peptide Glycyl-L-Histidyl-L-Lysine) is a naturally occurring copper complex found in human plasma and saliva.",
    descriptionHtml:
      "<p>GHK-Cu is a naturally occurring copper complex found in human plasma and saliva.</p>",
    vendor: "Bluum Peptides",
    productType: "Peptide",
    tags: ["peptide", "copper", "research", "skin"],
    availableForSale: true,
    priceRange: {
      minVariantPrice: { amount: "50.00", currencyCode: "USD" },
      maxVariantPrice: { amount: "85.00", currencyCode: "USD" },
    },
    compareAtPriceRange: { minVariantPrice: null, maxVariantPrice: null },
    images: [
      {
        url: "https://placehold.co/600x600/F0EFEB/24201F?text=GHK-Cu+5mg",
        altText: "GHK-Cu vial",
        width: 600,
        height: 600,
      },
    ],
    variants: [
      {
        id: "v6-1",
        title: "50mg",
        price: { amount: "50.00", currencyCode: "USD" },
        compareAtPrice: null,
        availableForSale: true,
        quantityAvailable: 30,
        selectedOptions: [{ name: "Size", value: "50mg" }],
      },
      {
        id: "v6-2",
        title: "100mg",
        price: { amount: "85.00", currencyCode: "USD" },
        compareAtPrice: null,
        availableForSale: true,
        quantityAvailable: 18,
        selectedOptions: [{ name: "Size", value: "100mg" }],
      },
    ],
    specs: {
      molecularFormula: "C14H23CuN5O4",
      molecularWeight: "404.92 g/mol",
      cas: "49557-75-7",
      purity: "≥98%",
      storage: "Lyophilized, store at -20°C",
      appearance: "Blue lyophilized powder",
    },
    coa: {
      batchNumber: "GHK-2024-0518",
      reportNumber: "JA-2024-1267",
      purity: "99.3%",
      testDate: "2024-05-18",
      lab: "Janoshik Analytical",
    },
  },
  {
    id: "gid://shopify/Product/7",
    handle: "cjc-1295-no-dac",
    title: "CJC-1295 (No DAC)",
    description:
      "CJC-1295 without DAC (also known as Modified GRF 1-29) is a synthetic analog of growth hormone-releasing hormone (GHRH).",
    descriptionHtml:
      "<p>CJC-1295 without DAC is a synthetic analog of growth hormone-releasing hormone (GHRH).</p>",
    vendor: "Bluum Peptides",
    productType: "Peptide",
    tags: ["peptide", "research", "ghrh"],
    availableForSale: true,
    priceRange: {
      minVariantPrice: { amount: "35.00", currencyCode: "USD" },
      maxVariantPrice: { amount: "55.00", currencyCode: "USD" },
    },
    compareAtPriceRange: { minVariantPrice: null, maxVariantPrice: null },
    images: [
      {
        url: "https://placehold.co/600x600/F0EFEB/24201F?text=CJC-1295",
        altText: "CJC-1295 vial",
        width: 600,
        height: 600,
      },
    ],
    variants: [
      {
        id: "v7-1",
        title: "2mg",
        price: { amount: "35.00", currencyCode: "USD" },
        compareAtPrice: null,
        availableForSale: true,
        quantityAvailable: 55,
        selectedOptions: [{ name: "Size", value: "2mg" }],
      },
      {
        id: "v7-2",
        title: "5mg",
        price: { amount: "55.00", currencyCode: "USD" },
        compareAtPrice: null,
        availableForSale: true,
        quantityAvailable: 35,
        selectedOptions: [{ name: "Size", value: "5mg" }],
      },
    ],
    specs: {
      molecularFormula: "C152H252N44O42",
      molecularWeight: "3367.9 g/mol",
      cas: "863288-34-0",
      purity: "≥98%",
      storage: "Lyophilized, store at -20°C",
      appearance: "White lyophilized powder",
    },
    coa: {
      batchNumber: "CJC-2024-0401",
      reportNumber: "JA-2024-1280",
      purity: "98.5%",
      testDate: "2024-04-01",
      lab: "Janoshik Analytical",
    },
  },
  {
    id: "gid://shopify/Product/8",
    handle: "ipamorelin",
    title: "Ipamorelin",
    description:
      "Ipamorelin is a synthetic pentapeptide that acts as a growth hormone secretagogue. It selectively mimics ghrelin at the growth hormone secretagogue receptor.",
    descriptionHtml:
      "<p>Ipamorelin is a synthetic pentapeptide that acts as a growth hormone secretagogue.</p>",
    vendor: "Bluum Peptides",
    productType: "Peptide",
    tags: ["peptide", "research", "ghrelin"],
    availableForSale: true,
    priceRange: {
      minVariantPrice: { amount: "35.00", currencyCode: "USD" },
      maxVariantPrice: { amount: "55.00", currencyCode: "USD" },
    },
    compareAtPriceRange: { minVariantPrice: null, maxVariantPrice: null },
    images: [
      {
        url: "https://placehold.co/600x600/F0EFEB/24201F?text=Ipamorelin",
        altText: "Ipamorelin vial",
        width: 600,
        height: 600,
      },
    ],
    variants: [
      {
        id: "v8-1",
        title: "2mg",
        price: { amount: "35.00", currencyCode: "USD" },
        compareAtPrice: null,
        availableForSale: true,
        quantityAvailable: 60,
        selectedOptions: [{ name: "Size", value: "2mg" }],
      },
      {
        id: "v8-2",
        title: "5mg",
        price: { amount: "55.00", currencyCode: "USD" },
        compareAtPrice: null,
        availableForSale: true,
        quantityAvailable: 40,
        selectedOptions: [{ name: "Size", value: "5mg" }],
      },
    ],
    specs: {
      molecularFormula: "C38H49N9O5",
      molecularWeight: "711.85 g/mol",
      cas: "170851-70-4",
      purity: "≥98%",
      storage: "Lyophilized, store at -20°C",
      appearance: "White lyophilized powder",
    },
    coa: {
      batchNumber: "IPA-2024-0322",
      reportNumber: "JA-2024-1275",
      purity: "99.0%",
      testDate: "2024-03-22",
      lab: "Janoshik Analytical",
    },
  },
  {
    id: "gid://shopify/Product/9",
    handle: "cjc-1295-ipamorelin-blend",
    title: "CJC-1295 / Ipamorelin Blend",
    description:
      "A combination of CJC-1295 (No DAC) and Ipamorelin for synergistic growth hormone research.",
    descriptionHtml:
      "<p>A combination of CJC-1295 (No DAC) and Ipamorelin for synergistic growth hormone research.</p>",
    vendor: "Bluum Peptides",
    productType: "Blend",
    tags: ["peptide", "blend", "research"],
    availableForSale: true,
    priceRange: {
      minVariantPrice: { amount: "65.00", currencyCode: "USD" },
      maxVariantPrice: { amount: "110.00", currencyCode: "USD" },
    },
    compareAtPriceRange: { minVariantPrice: null, maxVariantPrice: null },
    images: [
      {
        url: "https://placehold.co/600x600/F0EFEB/24201F?text=CJC+IPA+Blend",
        altText: "CJC/Ipamorelin Blend",
        width: 600,
        height: 600,
      },
    ],
    variants: [
      {
        id: "v9-1",
        title: "5mg Blend",
        price: { amount: "65.00", currencyCode: "USD" },
        compareAtPrice: null,
        availableForSale: true,
        quantityAvailable: 25,
        selectedOptions: [{ name: "Size", value: "5mg Blend" }],
      },
      {
        id: "v9-2",
        title: "10mg Blend",
        price: { amount: "110.00", currencyCode: "USD" },
        compareAtPrice: null,
        availableForSale: true,
        quantityAvailable: 18,
        selectedOptions: [{ name: "Size", value: "10mg Blend" }],
      },
    ],
    specs: {
      purity: "≥98%",
      storage: "Lyophilized, store at -20°C",
      appearance: "White lyophilized powder",
    },
    coa: {
      batchNumber: "CI-2024-0410",
      reportNumber: "JA-2024-1282",
      purity: "98.8%",
      testDate: "2024-04-10",
      lab: "Janoshik Analytical",
    },
  },
  {
    id: "gid://shopify/Product/10",
    handle: "pt-141",
    title: "PT-141 (Bremelanotide)",
    description:
      "PT-141, also known as Bremelanotide, is a synthetic peptide analog of alpha-melanocyte-stimulating hormone.",
    descriptionHtml:
      "<p>PT-141 is a synthetic peptide analog of alpha-melanocyte-stimulating hormone.</p>",
    vendor: "Bluum Peptides",
    productType: "Peptide",
    tags: ["peptide", "research"],
    availableForSale: true,
    priceRange: {
      minVariantPrice: { amount: "40.00", currencyCode: "USD" },
      maxVariantPrice: { amount: "40.00", currencyCode: "USD" },
    },
    compareAtPriceRange: { minVariantPrice: null, maxVariantPrice: null },
    images: [
      {
        url: "https://placehold.co/600x600/F0EFEB/24201F?text=PT-141",
        altText: "PT-141 vial",
        width: 600,
        height: 600,
      },
    ],
    variants: [
      {
        id: "v10-1",
        title: "10mg",
        price: { amount: "40.00", currencyCode: "USD" },
        compareAtPrice: null,
        availableForSale: true,
        quantityAvailable: 45,
        selectedOptions: [{ name: "Size", value: "10mg" }],
      },
    ],
    specs: {
      molecularFormula: "C50H68N14O10",
      molecularWeight: "1025.17 g/mol",
      cas: "189691-06-3",
      purity: "≥98%",
      storage: "Lyophilized, store at -20°C",
      appearance: "White lyophilized powder",
    },
    coa: {
      batchNumber: "PT1-2024-0505",
      reportNumber: "JA-2024-1301",
      purity: "99.1%",
      testDate: "2024-05-05",
      lab: "Janoshik Analytical",
    },
  },
  {
    id: "gid://shopify/Product/11",
    handle: "mots-c",
    title: "MOTS-c",
    description:
      "MOTS-c is a mitochondrial-derived peptide (MDP) that is encoded within the mitochondrial genome. Research suggests it plays a role in metabolic homeostasis.",
    descriptionHtml:
      "<p>MOTS-c is a mitochondrial-derived peptide that plays a role in metabolic homeostasis.</p>",
    vendor: "Bluum Peptides",
    productType: "Peptide",
    tags: ["peptide", "research", "mitochondrial"],
    availableForSale: true,
    priceRange: {
      minVariantPrice: { amount: "85.00", currencyCode: "USD" },
      maxVariantPrice: { amount: "85.00", currencyCode: "USD" },
    },
    compareAtPriceRange: { minVariantPrice: null, maxVariantPrice: null },
    images: [
      {
        url: "https://placehold.co/600x600/F0EFEB/24201F?text=MOTS-c",
        altText: "MOTS-c vial",
        width: 600,
        height: 600,
      },
    ],
    variants: [
      {
        id: "v11-1",
        title: "10mg",
        price: { amount: "85.00", currencyCode: "USD" },
        compareAtPrice: null,
        availableForSale: true,
        quantityAvailable: 20,
        selectedOptions: [{ name: "Size", value: "10mg" }],
      },
    ],
    specs: {
      molecularWeight: "2174.6 g/mol",
      purity: "≥98%",
      storage: "Lyophilized, store at -20°C",
      appearance: "White lyophilized powder",
    },
    coa: {
      batchNumber: "MOT-2024-0601",
      reportNumber: "BR-2024-0102",
      purity: "98.6%",
      testDate: "2024-06-01",
      lab: "BioRegen",
    },
  },
  {
    id: "gid://shopify/Product/12",
    handle: "selank",
    title: "Selank",
    description:
      "Selank is a synthetic analog of the immunomodulatory peptide tuftsin. It has been studied for its anxiolytic and nootropic properties.",
    descriptionHtml:
      "<p>Selank is a synthetic analog of tuftsin with studied anxiolytic and nootropic properties.</p>",
    vendor: "Bluum Peptides",
    productType: "Peptide",
    tags: ["peptide", "research", "nootropic"],
    availableForSale: true,
    priceRange: {
      minVariantPrice: { amount: "45.00", currencyCode: "USD" },
      maxVariantPrice: { amount: "45.00", currencyCode: "USD" },
    },
    compareAtPriceRange: { minVariantPrice: null, maxVariantPrice: null },
    images: [
      {
        url: "https://placehold.co/600x600/F0EFEB/24201F?text=Selank",
        altText: "Selank vial",
        width: 600,
        height: 600,
      },
    ],
    variants: [
      {
        id: "v12-1",
        title: "5mg",
        price: { amount: "45.00", currencyCode: "USD" },
        compareAtPrice: null,
        availableForSale: true,
        quantityAvailable: 50,
        selectedOptions: [{ name: "Size", value: "5mg" }],
      },
    ],
    specs: {
      molecularFormula: "C33H57N11O9",
      molecularWeight: "751.87 g/mol",
      cas: "129954-34-3",
      purity: "≥98%",
      storage: "Lyophilized, store at -20°C",
      appearance: "White lyophilized powder",
    },
    coa: {
      batchNumber: "SEL-2024-0415",
      reportNumber: "JA-2024-1290",
      purity: "99.4%",
      testDate: "2024-04-15",
      lab: "Janoshik Analytical",
    },
  },
  {
    id: "gid://shopify/Product/13",
    handle: "semax",
    title: "Semax",
    description:
      "Semax is a synthetic peptide analog of adrenocorticotropic hormone (ACTH). Research has studied its potential nootropic and neuroprotective effects.",
    descriptionHtml:
      "<p>Semax is a synthetic peptide analog of ACTH with studied nootropic effects.</p>",
    vendor: "Bluum Peptides",
    productType: "Peptide",
    tags: ["peptide", "research", "nootropic"],
    availableForSale: false,
    priceRange: {
      minVariantPrice: { amount: "50.00", currencyCode: "USD" },
      maxVariantPrice: { amount: "50.00", currencyCode: "USD" },
    },
    compareAtPriceRange: { minVariantPrice: null, maxVariantPrice: null },
    images: [
      {
        url: "https://placehold.co/600x600/F0EFEB/24201F?text=Semax",
        altText: "Semax vial",
        width: 600,
        height: 600,
      },
    ],
    variants: [
      {
        id: "v13-1",
        title: "5mg",
        price: { amount: "50.00", currencyCode: "USD" },
        compareAtPrice: null,
        availableForSale: false,
        quantityAvailable: 0,
        selectedOptions: [{ name: "Size", value: "5mg" }],
      },
    ],
    specs: {
      molecularFormula: "C37H51N9O10S",
      molecularWeight: "813.91 g/mol",
      cas: "80714-61-0",
      purity: "≥98%",
      storage: "Lyophilized, store at -20°C",
      appearance: "White lyophilized powder",
    },
    coa: null,
  },
  {
    id: "gid://shopify/Product/14",
    handle: "kisspeptin-10",
    title: "Kisspeptin-10",
    description:
      "Kisspeptin-10 is a truncated form of the kisspeptin neuropeptide. Research has studied its role in reproductive endocrinology.",
    descriptionHtml:
      "<p>Kisspeptin-10 is a truncated form of the kisspeptin neuropeptide.</p>",
    vendor: "Bluum Peptides",
    productType: "Peptide",
    tags: ["peptide", "research"],
    availableForSale: true,
    priceRange: {
      minVariantPrice: { amount: "55.00", currencyCode: "USD" },
      maxVariantPrice: { amount: "55.00", currencyCode: "USD" },
    },
    compareAtPriceRange: { minVariantPrice: null, maxVariantPrice: null },
    images: [
      {
        url: "https://placehold.co/600x600/F0EFEB/24201F?text=Kisspeptin",
        altText: "Kisspeptin-10 vial",
        width: 600,
        height: 600,
      },
    ],
    variants: [
      {
        id: "v14-1",
        title: "5mg",
        price: { amount: "55.00", currencyCode: "USD" },
        compareAtPrice: null,
        availableForSale: true,
        quantityAvailable: 30,
        selectedOptions: [{ name: "Size", value: "5mg" }],
      },
    ],
    specs: {
      molecularWeight: "1302.44 g/mol",
      cas: "374675-21-5",
      purity: "≥98%",
      storage: "Lyophilized, store at -20°C",
      appearance: "White lyophilized powder",
    },
    coa: {
      batchNumber: "KIS-2024-0520",
      reportNumber: "BR-2024-0115",
      purity: "98.9%",
      testDate: "2024-05-20",
      lab: "BioRegen",
    },
  },
  {
    id: "gid://shopify/Product/15",
    handle: "lla-13",
    title: "LL-37",
    description:
      "LL-37 is the only human cathelicidin-derived antimicrobial peptide. It plays a crucial role in the innate immune system.",
    descriptionHtml:
      "<p>LL-37 is a human cathelicidin-derived antimicrobial peptide.</p>",
    vendor: "Bluum Peptides",
    productType: "Peptide",
    tags: ["peptide", "research", "antimicrobial"],
    availableForSale: true,
    priceRange: {
      minVariantPrice: { amount: "70.00", currencyCode: "USD" },
      maxVariantPrice: { amount: "70.00", currencyCode: "USD" },
    },
    compareAtPriceRange: { minVariantPrice: null, maxVariantPrice: null },
    images: [
      {
        url: "https://placehold.co/600x600/F0EFEB/24201F?text=LL-37",
        altText: "LL-37 vial",
        width: 600,
        height: 600,
      },
    ],
    variants: [
      {
        id: "v15-1",
        title: "5mg",
        price: { amount: "70.00", currencyCode: "USD" },
        compareAtPrice: null,
        availableForSale: true,
        quantityAvailable: 25,
        selectedOptions: [{ name: "Size", value: "5mg" }],
      },
    ],
    specs: {
      molecularWeight: "4493.33 g/mol",
      cas: "154947-66-7",
      purity: "≥95%",
      storage: "Lyophilized, store at -20°C",
      appearance: "White lyophilized powder",
    },
    coa: {
      batchNumber: "LL3-2024-0610",
      reportNumber: "JA-2024-1320",
      purity: "96.8%",
      testDate: "2024-06-10",
      lab: "Janoshik Analytical",
    },
  },
  {
    id: "gid://shopify/Product/16",
    handle: "nad-plus",
    title: "NAD+",
    description:
      "Nicotinamide Adenine Dinucleotide (NAD+) is a coenzyme central to metabolism. Research has studied its role in cellular energy production and aging.",
    descriptionHtml:
      "<p>NAD+ is a coenzyme central to metabolism and cellular energy production.</p>",
    vendor: "Bluum Peptides",
    productType: "Small Molecule",
    tags: ["small-molecule", "research", "nad"],
    availableForSale: true,
    priceRange: {
      minVariantPrice: { amount: "120.00", currencyCode: "USD" },
      maxVariantPrice: { amount: "120.00", currencyCode: "USD" },
    },
    compareAtPriceRange: { minVariantPrice: null, maxVariantPrice: null },
    images: [
      {
        url: "https://placehold.co/600x600/F0EFEB/24201F?text=NAD%2B",
        altText: "NAD+ vial",
        width: 600,
        height: 600,
      },
    ],
    variants: [
      {
        id: "v16-1",
        title: "500mg",
        price: { amount: "120.00", currencyCode: "USD" },
        compareAtPrice: null,
        availableForSale: true,
        quantityAvailable: 15,
        selectedOptions: [{ name: "Size", value: "500mg" }],
      },
    ],
    specs: {
      molecularFormula: "C21H27N7O14P2",
      molecularWeight: "663.43 g/mol",
      cas: "53-84-9",
      purity: "≥98%",
      storage: "Store at -20°C, desiccate",
      appearance: "White crystalline powder",
    },
    coa: {
      batchNumber: "NAD-2024-0520",
      reportNumber: "BR-2024-0120",
      purity: "99.5%",
      testDate: "2024-05-20",
      lab: "BioRegen",
    },
  },
];

export const faqData = [
  {
    question: "Are these peptides quality tested?",
    answer:
      "<p>Absolutely. Our analytical testing is conducted by Janoshik Analytical or BioRegen, independent third-party laboratories to verify the identity, purity, and composition of our research products. Each CoA includes purity analysis, peptide sequence confirmation, and date of analysis.</p>",
  },
  {
    question: "What are typical delivery times?",
    answer:
      "<p>Delivery for our free shipping option typically takes 3-5 business days. We ship from right here in the USA to all US addresses. We also provide an option for next day shipping for an extra charge. Please allow 24 hours for processing.<br /><br />Every package comes with professional packaging, tracking updates via email, and does not require a signature upon delivery.</p>",
  },
  {
    question: "How should these compounds be stored?",
    answer:
      "<p>Our peptides are shipping in lyophilized form, which is stable at room temperature during transit. Once received, store unopened vials in a cool, dry place.</p>",
  },
  {
    question: "Are products stable during shipping?",
    answer:
      "<p>Our peptides are shipped in lyophilized (freeze-dried) form, which ensures stability during transit. This powder form is highly stable at room temperature and resistant to temperature fluctuations that occur during shipping.<br /><br />Research has shown no significant degradation or loss of purity when lyophilized peptides are exposed to room temperature during typical shipping timeframes. Each batch is verified for purity upon production, and our stability testing confirms maintenance of product integrity during standard shipping conditions.</p>",
  },
  {
    question: "What are your bulk ordering options?",
    answer:
      "<p>For bulk inquiries and volume pricing, please <a href=\"/pages/contact\" title=\"Contact\">contact us</a>.</p>",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "<p>We accept credit/debit cards. After you place an order, we'll email you a secure payment link. Please complete payment within 48 hours. Unpaid orders are automatically canceled after that window.</p><p>If you don't see the email, check spam/promotion or contact support and we'll resend the link.</p>",
  },
  {
    question: "Are these peptides legal to buy for research in the USA?",
    answer:
      "<p>Yes. When purchased for laboratory/research use only and handled in compliance with all applicable federal, state, and local regulations. We sell reagents labeled “Not for human consumption,” not as drugs or supplements.</p><p>Some compounds may be restricted in certain jurisdictions. The buyer is responsible for knowing and following their local rules.</p>",
  },
  {
    question: "What is the shelf life/expiration of unopened vials?",
    answer:
      "<p>Each lot lists a best-by/expiration on the vial label and COA. As general guidance, lyophilized peptides stored as directed are typically stable 12–24 months (often longer at –20 °C). Short shipping periods at ambient temperature are normal. Actual stability depends on sequence and storage conditions.</p>",
  },
];

export const getProductByHandle = (handle) => {
  return products.find((p) => p.handle === handle) || null;
};

export const getFeaturedProducts = () => {
  return products.filter((p) => p.availableForSale).slice(0, 10);
};

export const getRelatedProducts = (currentHandle, limit = 4) => {
  return products
    .filter((p) => p.handle !== currentHandle && p.availableForSale)
    .slice(0, limit);
};

export const searchProducts = (query) => {
  const lower = query.toLowerCase();
  return products.filter(
    (p) =>
      p.title.toLowerCase().includes(lower) ||
      p.description.toLowerCase().includes(lower) ||
      p.tags.some((t) => t.includes(lower)),
  );
};
