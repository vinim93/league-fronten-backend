import fs from 'fs';

const urls = [
  'https://static.wikia.nocookie.net/leagueoflegends/images/1/13/Poro.png',
  'https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/assets/loadouts/companions/tooltip_poro_base.png',
  'https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/champ-emotes/50.png'
];

async function download() {
  for (const url of urls) {
    try {
      console.log('Trying', url);
      const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' } });
      if (res.ok) {
        const buffer = await res.arrayBuffer();
        fs.writeFileSync('src/assets/poro.png', Buffer.from(buffer));
        console.log('Success downloaded transparent Poro from:', url);
        return;
      }
    } catch (e) {
      console.log('Failed:', url);
    }
  }
}
download();
