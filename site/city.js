(function (global) {
  'use strict';

  var USHL = { league: 'ushl', key: 'e828f89b243dc43f' };
  var TEAMS = [
    { slug: 'huskers', label: 'Huskers', name: 'Nebraska Cornhuskers', abbr: 'NEB', re: /nebraska (cornhuskers )?football|husker football/i, sport: 'football', venue: 'Memorial Stadium', colors: ['#e31937', '#ffffff'],
      espn: { sport: 'football', league: 'college-football', id: '158' }, season: { kind: 'espn' }, form: { kind: 'espn' },
      inject: { name: 'Nebraska Football', url: 'https://huskers.com/sports/football/schedule' },
      logo: 'https://a.espncdn.com/i/teamlogos/ncaa/500/158.png', schedule: 'https://huskers.com/sports/football/schedule',
      club: 'Nebraska Cornhuskers Football', opens: 'late August', wiki: { title: 'Nebraska Cornhuskers football', teamPage: true },
      news: [['https://huskers.com/rss?path=football', 'Huskers.com']] },
    { slug: 'huskersbasketball', label: 'Huskers Basketball', name: 'Nebraska Cornhuskers', abbr: 'NEB', re: /nebraska (cornhuskers )?men'?s basketball/i, sport: 'basketball', venue: 'Pinnacle Bank Arena', colors: ['#e31937', '#000000'],
      espn: { sport: 'basketball', league: 'mens-college-basketball', id: '158' }, season: { kind: 'espn' }, form: { kind: 'espn' },
      logo: 'https://a.espncdn.com/i/teamlogos/ncaa/500/158.png', schedule: 'https://huskers.com/sports/mens-basketball/schedule',
      club: "Nebraska Cornhuskers Men's Basketball", opens: 'early November', wiki: { title: "Nebraska Cornhuskers men's basketball", teamPage: true } },
    { slug: 'huskersvolleyball', label: 'Huskers Volleyball', name: 'Nebraska Cornhuskers', abbr: 'NEB', re: /nebraska (cornhuskers )?(women'?s )?volleyball|husker volleyball/i, sport: 'volleyball', venue: 'Bob Devaney Sports Center', colors: ['#e31937', '#ffffff'],
      espn: { sport: 'volleyball', league: 'womens-college-volleyball', id: '158' }, season: { kind: 'espn' }, form: { kind: 'espn' },
      inject: { name: 'Nebraska Volleyball', url: 'https://huskers.com/sports/volleyball/schedule' },
      logo: 'https://a.espncdn.com/i/teamlogos/ncaa/500/158.png', schedule: 'https://huskers.com/sports/volleyball/schedule',
      club: "Nebraska Cornhuskers Women's Volleyball", opens: 'late August', wiki: { title: "Nebraska Cornhuskers women's volleyball", teamPage: true } },
    { slug: 'stars', label: 'Stars', name: 'Lincoln Stars', abbr: 'LIN', re: /^lincoln stars/i, sport: 'hockey', venue: 'The Ice Box', colors: ['#0a2240', '#c8102e'],
      season: { kind: 'hockeytech', league: USHL.league, key: USHL.key, id: 16, leagueName: 'USHL' }, form: { kind: 'hockeytech', league: USHL.league, key: USHL.key, id: 16 },
      logo: 'https://assets.leaguestat.com/ushl/logos/16.png', schedule: 'https://lincolnstars.com/',
      club: 'Lincoln Stars', opens: 'late September', wiki: { title: 'Lincoln Stars' } },
  ];

  var VENUES = {
    'Memorial Stadium': {
      geo: [40.82059, -96.70556],
      capacity: 85458,
      type: 'sports',
      cssVar: '--v-memorial',
      color: '#d5ea86',
      url: 'https://huskers.com/sports/football/schedule',
      icon: 'marks/venues/huskers.com.png',
      tm: { id: 'KovZpZA1FnJA', match: 'memorial stadium', fallbackUrl: 'https://huskers.com/sports/football/schedule', exclude: /parking|tailgate|suite|\btours?\b|season tickets?/i },
      alias: /memorial stadium/i,
    },
    'Pinnacle Bank Arena': {
      geo: [40.81828, -96.70894],
      capacity: 15500,
      type: 'sports',
      cssVar: '--v-pinnacle',
      color: '#86b7ea',
      url: 'https://www.pinnaclebankarena.com/events',
      icon: 'marks/venues/pinnaclebankarena.com.png',
      tm: { id: 'KovZpZAJdEIA', match: 'pinnacle', fallbackUrl: 'https://www.pinnaclebankarena.com/events', exclude: /season tickets?|parking|suite|\btours?\b/i },
      alias: /pinnacle bank arena/i,
    },
    'Bob Devaney Sports Center': {
      geo: [40.82912, -96.69893],
      capacity: 7907,
      type: 'sports',
      cssVar: '--v-devaney',
      color: '#ea869a',
      url: 'https://huskers.com/sports/volleyball/schedule',
      icon: 'marks/venues/huskers.com.png',
      tm: { id: 'KovZpapy7e', match: 'devaney', fallbackUrl: 'https://huskers.com/sports/volleyball/schedule', exclude: /season tickets?|parking|suite/i },
      alias: /devaney/i,
    },
    'Lied Center for Performing Arts': {
      geo: [40.81635, -96.70471],
      capacity: 2200,
      type: 'arts',
      cssVar: '--v-lied',
      color: '#86ea8e',
      url: 'https://www.liedcenter.org/events',
      icon: 'marks/venues/liedcenter.org.png',
      tm: { id: 'KovZpZA1FtnA', match: 'lied', fallbackUrl: 'https://www.liedcenter.org/events', exclude: /parking|season (tickets?|package)/i },
      alias: /lied center/i,
    },
    'Bourbon Theatre': {
      geo: [40.81334, -96.70062],
      capacity: 1300,
      type: 'concert',
      cssVar: '--v-bourbon',
      color: '#ab86ea',
      url: 'https://www.bourbontheatre.com/calendar/',
      icon: 'marks/venues/bourbontheatre.com.png',
      tm: { id: 'KovZpZAEdaJA', secondary: true, match: 'bourbon', fallbackUrl: 'https://www.bourbontheatre.com/calendar/', exclude: /parking/i },
      feed: { kind: 'cards', url: 'https://www.bourbontheatre.com/calendar/', item: /<div id="tw-event-dialog-\d+"/,
        title: /(?=[\s\S]*?href="(https:\/\/www\.ticketweb\.com\/event\/[^"?]+|https:\/\/www\.bourbontheatre\.com\/tm-event\/[^"?]+)[^"]*" class="[^"]*tw-(?:buy-tix|more-info)-btn)<div class="tw-name">\s*<a[^>]*>([^<]+)<\/a>/,
        when: /tw-event-date">([^<]+)<\/span><\/span>\s*(?:<span class="tw-event-time-complete">([^<]*)<)?/ },
      alias: /bourbon theat(er|re)/i,
    },
    'Royal Grove': {
      geo: [40.83613, -96.72444],
      capacity: 1000,
      type: 'concert',
      cssVar: '--v-royalgrove',
      color: '#eac886',
      url: 'https://www.theroyalgrove.com/',
      icon: 'marks/venues/theroyalgrove.com.png',
      tm: { id: 'KovZpZA1Iv7A', match: 'royal grove', fallbackUrl: 'https://www.theroyalgrove.com/', exclude: /parking/i },
      alias: /royal grove/i,
    },
    'The Ice Box': {
      geo: [40.8165, -96.7074],
      capacity: 4500,
      type: 'sports',
      cssVar: '--v-icebox',
      color: '#86eae6',
      url: 'https://lincolnstars.com/',
      tm: { id: 'Z7r9jZa7ZX', match: 'ice box', fallbackUrl: 'https://lincolnstars.com/', exclude: /season tickets?|flex pack|parking|suite/i },
      alias: /ice box/i,
    },
  };

  var DEFAULT_ON = ['Memorial Stadium', 'Pinnacle Bank Arena', 'Bob Devaney Sports Center', 'Lied Center for Performing Arts', 'Bourbon Theatre', 'Royal Grove', 'The Ice Box'];
  var DEFAULT_OFF = [];
  var PREFS_KNOWN_FROM = null;

  var TYPES = [
    { key: 'concert', label: 'Concerts', title: 'Live music — the arena tours, the Bourbon, the Royal Grove and the Haymarket' },
    { key: 'sports', label: 'Sports', title: 'Husker football, basketball and volleyball, the Lincoln Stars, rodeo and monster trucks' },
    { key: 'arts', label: 'Arts & Theater', title: 'The Lied Center — Broadway tours, comedy, dance, the symphony' },
    { key: 'community', label: 'Community', title: 'Festivals, expos, family days' },
  ];
  var MOVIE_VENUE = null;

  var CODE_LENGTH = 4;
  var REGISTRY = [
    ['venue', 'Memorial Stadium'], ['venue', 'Pinnacle Bank Arena'], ['venue', 'Bob Devaney Sports Center'], ['venue', 'Lied Center for Performing Arts'], ['venue', 'Bourbon Theatre'], ['venue', 'Royal Grove'], ['venue', 'The Ice Box'],
    ['badge', 'concert'], ['badge', 'sports'], ['badge', 'arts'], ['badge', 'community'],
    ['team', 'huskers'], ['team', 'huskersbasketball'], ['team', 'huskersvolleyball'], ['team', 'stars'],
    ['cap', 'stadium'], ['cap', 'arena'], ['cap', 'hall'], ['cap', 'room'],
  ];

  var WORDS = {
    teamCity: 'Lincoln',
    presetDefault: 'Every venue — Memorial Stadium, Pinnacle Bank Arena, the Devaney Center, the Lied Center, the Haymarket clubs and the Ice Box — every team and type',
    presetNeighborhood: 'Lincoln proper only',
    presetBig: 'Only the places that hold 2,000 or more — Memorial Stadium, the arena, the Devaney Center, the Lied Center and the Ice Box',
    phrases: { all: 'Showing everything.', none: 'Showing nothing yet — open Filter and pick some venues.', neighborhood: 'Showing Lincoln proper only.', big: 'Showing the big venues only — Memorial Stadium, the arena, the Devaney Center, the Lied Center and the Ice Box.' },
  };

  global.LQACity = {
    key: 'lincoln',
    name: 'Lincoln',
    site: 'https://lincoln.here.events/',
    userAgent: 'Mozilla/5.0 (compatible; lincoln-events/1.0; +https://lincoln.here.events/)',
    tz: 'America/Chicago', tzName: 'Central',
    state: "Nebraska", stateOutline: 'M6.6 16.6L6.6 16.2L6.6 15.8L6.6 15.4L6.6 15.1L6.6 14.7L6.6 14.3L6.6 13.9L6.6 13.5L6.0 13.5L5.5 13.5L4.9 13.5L4.3 13.5L3.7 13.5L3.2 13.5L2.6 13.5L2.0 13.5L2.0 12.8L2.0 12.0L2.0 11.2L2.0 10.5L2.0 9.7L2.0 8.9L2.0 8.2L2.0 7.4L2.8 7.4L3.6 7.4L4.4 7.4L5.2 7.4L6.0 7.4L6.8 7.4L7.6 7.4L8.4 7.4L9.2 7.4L10.0 7.4L10.8 7.4L11.6 7.4L12.4 7.4L13.2 7.4L14.0 7.4L14.9 7.4L15.6 7.9L16.0 8.0L16.2 7.9L16.6 7.8L17.2 7.8L17.6 7.8L17.8 8.0L18.1 8.1L18.6 8.3L18.9 8.5L19.0 8.7L19.2 8.9L19.4 8.9L19.5 8.9L19.6 9.2L19.7 9.7L19.8 10.1L20.0 10.4L20.1 10.6L20.1 10.7L20.2 10.9L20.3 11.0L20.3 11.3L20.3 11.7L20.4 11.9L20.5 11.9L20.5 11.9L20.5 12.0L20.5 12.1L20.6 12.1L20.6 12.2L20.6 12.4L20.6 12.5L20.7 12.6L20.8 12.7L20.7 12.8L20.7 12.9L20.8 13.0L20.8 13.3L20.9 13.9L20.9 14.2L20.8 14.3L20.9 14.5L21.0 14.8L21.1 14.9L21.2 15.2L21.3 15.5L21.4 15.7L21.6 15.8L21.7 16.0L21.8 16.3L22.0 16.6L22.0 16.6L21.6 16.6L21.1 16.6L20.6 16.6L20.1 16.6L19.7 16.6L19.2 16.6L18.7 16.6L18.2 16.6L17.7 16.6L17.2 16.6L16.8 16.6L16.3 16.6L15.8 16.6L15.3 16.6L14.8 16.6L14.3 16.6L13.9 16.6L13.4 16.6L12.9 16.6L12.4 16.6L11.9 16.6L11.4 16.6L11.0 16.6L10.5 16.6L10.0 16.6L9.5 16.6L9.0 16.6L8.5 16.6L8.1 16.6L7.6 16.6L7.1 16.6L6.6 16.6Z',
    ics: { name: 'Lincoln Events', short: 'Lincoln Events', teams: 'Lincoln home teams — every season', prodid: '-//here.events//lincoln-events//EN', uidDomain: 'fosdal.net',
      desc: 'Upcoming events in Lincoln\, NE — Memorial Stadium\, Pinnacle Bank Arena\, the Devaney Center\, the Lied Center\, the Haymarket clubs and the Ice Box' },
    teams: TEAMS,
    map: {
      kind: 'urban',
      boundary: { osm: 169588 },
      bbox: [40.765, -96.831, 40.885, -96.593],
      home: [40.808, -96.741, 40.842, -96.682],
      roads: ['motorway', 'trunk', 'primary'],
      tolerance: 0.6,
      labels: [
        { name: 'Lincoln', lat: 40.814, lon: -96.703, anchor: 'middle' },
      ],
    },
    venues: VENUES,
    defaultOn: DEFAULT_ON,
    defaultOff: DEFAULT_OFF,
    prefsKnownFrom: PREFS_KNOWN_FROM,
    types: TYPES,
    movieVenue: MOVIE_VENUE,
    groundsVenue: null,
    codeLength: CODE_LENGTH,
    registry: REGISTRY,
    words: WORDS,
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);
