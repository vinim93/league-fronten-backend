import gql from "graphql-tag";
export const typeDefs = gql `
   type ChampionSkin {
    id: String
    num: Int
    name: String
    chromas: Boolean
    splashUrl: String
  }

  type ChampionInfo {
    attack: Int
    defense: Int
    magic: Int
    difficulty: Int
  }

  type ChampionImage {
    full: String
    sprite: String
    group: String
    x: Int
    y: Int
    w: Int
    h: Int
  }

  type ChampionStats {
    hp: Float
    hpperlevel: Float
    mp: Float
    mpperlevel: Float
    movespeed: Int
    armor: Float
    armorperlevel: Float
    spellblock: Float
    spellblockperlevel: Float
    attackrange: Int
    hpregen: Float
    hpregenperlevel: Float
    mpregen: Float
    mpregenperlevel: Float
    crit: Float
    critperlevel: Float
    attackdamage: Float
    attackdamageperlevel: Float
    attackspeedperlevel: Float
    attackspeed: Float
  }

  type Champion {
    id: String
    key: String
    name: String
    title: String
    blurb: String
    info: ChampionInfo
    image: ChampionImage
    tags: [String]
    partype: String
    stats: ChampionStats
    skins: [ChampionSkin] 
  }

  type Query {
    # Devuelve todos los campeones
    getAllChampions: [Champion]

    # Devuelve un campeón específico por ID (ejemplo: "Aatrox")
    getChampion(id: String!): Champion
  }
`;
//# sourceMappingURL=typeDefs.js.map