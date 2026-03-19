import { gql } from '@apollo/client';

export const GET_ALL_CHAMPIONS = gql`
  query GetAllChampions {
    getAllChampions {
      id
      key
      name
      title
      blurb
      tags
      image {
        full
        sprite
      }
    }
  }
`;

export const GET_CHAMPION_DETAILS = gql`
  query GetChampionDetails($id: String!) {
    getChampion(id: $id) {
      id
      key
      name
      title
      blurb
      lore
      tags
      image {
        full
      }
      info {
        attack
        defense
        magic
        difficulty
      }
      stats {
        hp
        mp
        movespeed
        armor
        spellblock
        attackrange
        attackdamage
        attackspeed
      }
      skins {
        id
        num
        name
        chromas
        splashUrl
      }
      spells {
        id
        name
        description
        cooldownBurn
        costBurn
        image {
          full
        }
      }
      passive {
        name
        description
        image {
          full
        }
      }
    }
  }
`;
