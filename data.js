// Shared catalogue. External actions are ordinary HTTPS links, never a simulated transaction.
const ROCKSTAR = 'https://www.rockstargames.com';
const STORE = 'https://store.rockstargames.com';
const SUPPORT = 'https://support.rockstargames.com/';
const GAMES = [

  {
    id:'vi', title:'Grand Theft Auto VI', label:'GTA VI', logo:'gta-vi.png',
    website:ROCKSTAR + '/VI', shop:STORE + '/game/buy-gta-vi', clip:'vi',
    platforms:'PlayStation 5 · Xbox Series X|S',
    story:'A job goes wrong in Vice City. Jason and Lucia have to trust each other as a conspiracy draws them across Leonida.'
  },
 {id:"v",title:"Grand Theft Auto V",label:"GTA V",logo:"gta-v.png",website:ROCKSTAR+"/gta-v",shop:STORE+"/game/buy-gta-v",trailer:ROCKSTAR+"/gta-v",platforms:"PC · PlayStation · Xbox",story:"Explore Los Santos and Blaine County through the intertwined stories of Michael, Franklin and Trevor."},
  {
    id:'rdr', title:'Red Dead Redemption 2', label:'Red Dead', logo:'red-dead.svg',
    website:ROCKSTAR + '/reddeadredemption2/', shop:STORE + '/game/buy-red-dead-redemption-2', clip:'rdr',
    platforms:'PlayStation 4 · Xbox One · PC',
    story:'In 1899, a failed robbery forces Arthur Morgan and the Van der Linde gang to flee Blackwater. Their pursuers are closing in.'
  },
  {
    id:'online', title:'GTA Online', label:'GTA Online', logo:'gta-online.svg',
    website:ROCKSTAR + '/gta-online', shop:STORE + '/game/buy-gta-v', clip:'online',
    platforms:'PlayStation · Xbox · PC',
    story:'Put together a crew for a heist, race across Los Santos or run a business in Blaine County.'
  },
  {
    id:'iv', title:'Grand Theft Auto IV', label:'GTA IV', logo:'gta-iv.svg',
    website:ROCKSTAR + '/games/IV', shop:STORE + '/game/buy-grand-theft-auto-iv',
    trailer:'https://www.youtube.com/watch?v=M80K51DosFo',
    platforms:'PlayStation 3 · Xbox 360 · PC',
    story:'Niko Bellic arrives in Liberty City looking for a fresh start. His cousin Roman’s debts soon pull him into the city’s underworld.'
  },
  {
    id:'max3', title:'Max Payne 3', label:'Max Payne', logo:'max-payne-3.png',
    website:ROCKSTAR + '/games/maxpayne3', shop:STORE + '/game/buy-max-payne-3',
    trailer:ROCKSTAR + '/videos/4acr4ks5',
    platforms:'PlayStation 3 · Xbox 360 · PC',
    story:'Max takes a private security job in São Paulo. When a kidnapping tears the family apart, he sets out to find the people behind it.'
  }
];

const VIDEOS = [
  {id:'vi', game:'Grand Theft Auto VI', name:'Trailer 1', file:'gta6_trailer_1', image:'images/gta-6-firstimage.webp',
    time:'1:30', youtube:'QdBZY2fkU-0', chapters:[[0,'Opening'],[15,'Vice City'],[35,'Nightlife'],[73,'Trust']]},
  {id:'rdr', game:'Red Dead Redemption 2', name:'First trailer', file:'rdr2_trailer_1', image:'art/rdr.webp',
    time:'1:08', youtube:'gmA6MrX81z4', chapters:[[0,'Opening'],[15,'The frontier'],[35,'The herd'],[53,'The gang']]},
  {id:'rdr3', game:'Red Dead Redemption 2', name:'Official trailer 3', file:'rdr2_trailer_3', image:'images/rdr2_ride.webp',
    time:'2:09', youtube:'eaW0tYpxyp0', chapters:[[0,'Opening'],[44,'Campfire'],[74,'The law'],[94,'Arthur']]},
  {id:'online', game:'GTA Online', name:'Gameplay video', file:'gtao_gameplay', image:'images/gtao_keyart.webp',
    time:'3:03', youtube:'olEGtoYs_8A', chapters:[[0,'Opening'],[25,'Exploration'],[70,'Jobs'],[160,'Races']]},
  {id:'max', game:'Max Payne', name:'Original 2001 trailer', file:'max_payne_trailer', image:'images/max_payne.webp',
    time:'2:39', website:ROCKSTAR + '/games/maxpayne', chapters:[[0,'Opening'],[23,'Max Payne'],[62,'New York'],[87,'Bullet Time']]}
];

const NEWS = [
  {game:'vi',year:2025,headline:'Jason and Lucia return in GTA VI Trailer 2',photo:'art/n-vi.webp',slug:'3928aaa9471o3a/grand-theft-auto-vi-watch-trailer-2-now'},
  {game:'iv',year:2020,headline:'GTA IV and Episodes from Liberty City come together on PC',photo:'art/n-iv.webp',slug:'75o94113117o24/GTAIV-Complete-Edition-Now-Available-on-the-Rockstar-Games-Launcher-an'},
  {game:'rdr',year:2018,headline:'Meet the Van der Linde gang',photo:'images/rdr2_gang.webp',slug:'398a45525k77oa/Red-Dead-Redemption-2-Gang-Gallery'},
  {game:'online',year:2015,headline:'The first heists arrive in GTA Online',photo:'art/heists.webp',slug:'ak14o883847k5o/gta-online-heists-now-available'},
  {game:'max3',year:2012,headline:'Max heads to São Paulo in the Max Payne 3 launch trailer',photo:'art/max3.webp',slug:'1748koo9o4o1aa/watch-the-max-payne-3-official-launch-trailer.html'}
];

// Titles describe the bundled images. Preserve source files and their native resolutions.
const GALLERY = [
 ['art/v.webp','Grand Theft Auto V','Los Santos promotional image','Art'],
  ['art/rooftop.webp','Grand Theft Auto VI','Above Vice City','Art'],
  ['art/rdr.webp','Red Dead Redemption 2','Arthur Morgan','Art'],
  ['art/iv.webp','Grand Theft Auto IV','Niko Bellic','Art'],
  ['art/online.webp','GTA Online','Off-road pursuit','Gameplay'],
  ['art/max3.webp','Max Payne 3','São Paulo','Art'],
  ['art/vi.webp','Grand Theft Auto VI','Jason and Lucia','Art'],
  ['images/gta6_sunset.webp','Grand Theft Auto VI','Sunset over Leonida','Trailers'],
  ['images/rdr2_valley.webp','Red Dead Redemption 2','Forest light','Trailers'],
  ['images/gtao_keyart.webp','GTA Online','The crew','Art'],
  ['images/gta-6-firstimage.webp','Grand Theft Auto VI','Vice City sunset','Art'],
  ['images/reddeadfirstimage.webp','Red Dead Redemption 2','Outlaws for life','Art'],
  ['images/max_payne.webp','Max Payne','New York winter','Art'],
  ['images/gta6_beach.webp','Grand Theft Auto VI','Speedboat','Trailers'],
  ['images/gta6_highway.webp','Grand Theft Auto VI','Flamingos in flight','Trailers'],
  ['images/gta6_lucia.webp','Grand Theft Auto VI','The getaway','Trailers'],
  ['images/gtao_supercar.webp','GTA Online','Street race','Gameplay'],
  ['images/gtao_chopper.webp','GTA Online','City flyover','Gameplay'],
  ['images/max_payne_noir.webp','Max Payne','An empty hallway','Gameplay'],
  ['images/max_payne_shootout.webp','Max Payne','Underground','Gameplay'],
  ['images/rdr2_frontier.webp','Red Dead Redemption 2','Dawn on the frontier','Trailers'],
  ['images/rdr2_campfire.webp','Red Dead Redemption 2','The age of outlaws','Trailers'],
  ['images/rdr2_horses.webp','Red Dead Redemption 2','Camp after dark','Trailers'],
  ['images/rdr2_gang.webp','Red Dead Redemption 2','A night at the saloon','Trailers'],
  ['images/rdr2_canoe.webp','Red Dead Redemption 2','A ride across the plains','Trailers'],
  ['images/rdr2_ride.webp','Red Dead Redemption 2','Into the fire','Trailers'],
  ['images/rdr2_sadie.webp','Red Dead Redemption 2','Through town','Trailers'],
  ['art/heists.webp','GTA Online','High-speed pursuit','Gameplay']
].map(([image,game,title,type],index)=>({image,game,title,type,index}));
