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
      name
      title
      blurb
      tags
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
    }
  }
`;
