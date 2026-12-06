import {blockSettings, imageFields, linkFields} from '../../sanity/fragments'

/**
 * The texts of the marketplace, plus its connections: integration documents with "marketplace" switched on
 * (the original add-ons and integrations are left out), in the order set in the Studio. The market and
 * category filters are worked out from these documents in the component.
 */
export const integrationMarketBlockFields = /* groq */ `
  _type == "integrationMarketBlock" => {
    eyebrow,
    heading,
    searchPlaceholder,
    searchLabel,
    searchInputLabel,
    requestLabel,
    requestLink{${linkFields}},
    marketsLabel,
    allMarkets,
    marketNames[]{_key, code, name},
    categoriesLabel,
    allCategories,
    countLabel,
    clearLabel,
    featuredTitle,
    featuredIntro,
    listTitle,
    listIntro,
    availability,
    viewLabel,
    emptyTitle,
    emptyText,
    note,
    detailNote,
    setupLabel,
    setupLink{${linkFields}},
    closeLabel,
    closeAriaLabel,
    partnerLabel,
    partnerTitle,
    partnerText,
    addLabel,
    addLink{${linkFields}},
    "categories": *[_type == "marketplaceCategory" && language == $language] | order(orderRank) {
      _id,
      title
    },
    "connections": *[_type == "integration" && language == $language && marketplace == true] | order(orderRank) {
      _id,
      name,
      provider,
      shortDescription,
      marketDetail,
      featured,
      availability,
      markets,
      "categoryId": marketCategory._ref,
      logo{${imageFields}}
    },
    ${blockSettings}
  }
`
