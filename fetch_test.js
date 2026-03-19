import axios from 'axios';
axios.get('https://ddragon.leagueoflegends.com/cdn/13.24.1/data/en_US/champion/Aatrox.json')
  .then(res => {
     const champ = res.data.data.Aatrox;
     console.log(JSON.stringify(champ.passive, null, 2));
     console.log(JSON.stringify(champ.spells[0], null, 2));
  });
