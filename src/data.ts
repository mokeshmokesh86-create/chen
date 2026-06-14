import { NewsArticle, Match, MerchandiseItem, FanMessage } from './types';

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'news-1',
    title: 'Victory at Chepauk: Lions Roar Loud!',
    summary: 'The Super Kings secured a massive 7-wicket win over the challengers in a packed house at MA Chidambaram Stadium.',
    content: `In an absolute thriller at the MA Chidambaram Stadium (Chepauk), the Chennai Super Kings continued their magnificent home run with a comprehensive 7-wicket victory. The sea of yellow erupted in joy as our middle order delivered clinical finishes, reaching the target of 188 with 8 balls to spare.\n\nBatting first, the challengers struggled against our spin wizardry in the middle overs. The bowlers restricted them to a chaseable total under the humid Chennai conditions. In response, our openers set a strong solid foundation before our captain guided the team home with a few signature towering sixes!\n\nThis victory cements our spot at the top of the leaderboards, making Chepauk an impenetrable fortress once again. #WhistlePodu #Yellove`,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBuSHV7jM8bbZQs3wFxiSKddH2pBlFhJ8KTiEkMH7ycQM8tskihRFc11XZyE-rZZlZcB6dCSqmbxxeBTxXKklXP3pEkR74B43-YukCsUFe9I8RjIcnMg_qBEkhnwX_5S1T-Sy3xIiJXGFr4pbw-dpV27YN6lJ0DRtEbW06PjhRjOlOEpvzSInGQCkyBfbUnxrXCaCZ7TQ2ILVuu0oW1RvBmed2lwkur3LqbqhjcdyUuaJwhU9C18YhDO-pPnhbmN2uWesXCXs0VBqmI',
    category: 'MATCH HIGHLIGHTS',
    date: '2026-06-12',
    readTime: '3 min read'
  },
  {
    id: 'news-2',
    title: "Tactical Talk: Captain's Masterclass in Deep Death",
    summary: 'Go behind the scenes as the Captain breaks down the game-changing final over strategy and spin matchups.',
    content: `In a post-match breakdown, the strategy room revealed how deep preparation saved the game in the final overs. Analyzing the opponents' strength on hard lengths, our management team chose a slower-ball strategy with precision field placements.\n\n"Chepauk always tells you what length to bowl if you read the clay right," stated our veteran captain. "It is not always about pace; it's about the subtle dip and matching fielders to the batter's natural bat swing."\n\nThis coaching and tactical view is part of our commitment to always stay ahead, utilizing statistical match-ups combined with raw on-field intuition. #WhistlePodu #CSKTactics`,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDPxVMCKdVaObifqDgmYdFsihSExsT4Ncscv8beQWEclfkmbwVlVt78Gtpt3IXk5isRg1p-8leXUzgmk-Dn4OkMMfWXXDVvl3UvT_Sg-2Sey7dWogELTOFylZvzrPX57MO331OTNw5TrO315t7DUimMHAeWDFZSBwZHvaDx-xhTiJ2Us2zkaSfQ4M_kRQLQbcetiIzkmeocc1K0hKkYx6OrN-mr9-sLzijSKflJ56ZLelY5UG77XiKB_4mtB1LFqq5VrHeUmMU1YKw1',
    category: 'TACTICAL TALK',
    date: '2026-06-10',
    readTime: '5 min read'
  },
  {
    id: 'news-3',
    title: 'Fan Frenzy: The Yellow Army Marches On!',
    summary: 'Witness the incredible reception at the airport and hotel as thousands of fans whistle to support our team.',
    content: `The Chennai Super Kings are more than just a cricket club - we are a family. This week, we saw unprecedented fan support as the Yellow Army marched in thousands across the city. From welcoming the team bus with traditional drums and whistles to plastering yellow murals, the devotion of Chennai's fans remains unmatched.\n\nEvery boundary we hit and every wicket we take is for you, the Whistle Podu Army. We are holding customized fan meetups next week at Chepauk so some lucky fans get closer to the trophy and players. Stay tuned to our portal to win golden passes! #WhistlePoduArmy #SuperFans`,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDqmMhCMRediNu4u_Cn1iCiGQ3IWlND4o3Oh4xElcB8UG91vHTx9FZREIzCO8U1LxzOIw3kHEYUzYg3DlMds6hEDkObP52T862reJu2y6QqerevI8EO5UPUPkyNAFc0NXls4Xk0Somtt7IO9oEL3uSeMuJEmcQz_5q4h7CaMFN-2qwA0bEMt3s41XR_DlZ0Xr1Ocm2bl6vlts3wIKtXPikK1Ef367Fpi5mzta17ADnzWG1lvKJsVQT5pMZiN5NYZqLpAH7NXrPJj3b1',
    category: 'FAN ZONE',
    date: '2026-06-08',
    readTime: '4 min read'
  }
];

export const MATCHES: Match[] = [
  {
    id: 'match-42',
    matchNumber: 'IPL 2026 - MATCH 42',
    team1: 'CSK',
    team2: 'MI',
    team1Logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCdOH3WgJdSN0sx223fhRURSisshWMwPioQBQ5iP6UFuhiE5eQe7DNRXV1DMa2R8nXj4dF21uP-ULQvJEmICZTzrHBDE6qCPuiUeUd_wc8dT_FfJiqLilkut1pcIKuAsnJUGqVWnxGPbpcsArb04cnOXq5_BYUlYQpaBjY0zw8IEM_XUMnehC5DSNtwq_FrifV2FCkULEvSOl9I5HxdWuUMPbjM2-aBI_X-vqW58POvV43jJIxZqg9u6VFJZk1p9y91pz0J3jrMqIe_',
    team2Logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDOzsbQ9f6O0zjofQph9pGe-VQMVoFHYWH40mWjvWPKaUa0xSsJN54SKhaMLT7hTdv7WbValS9OV8517mPn3Dv-yPII3QZqlWtLsU-vHTMi5IpXlqnA-ePG6aCn4F415RTdHom8IsP0ciEhOAHaANh6fhSTWvM3mggYNjhwGV4PyzmhSMFkL6IqlrN3ekUbvWCiQaTYiItPUAkjiMLuk1l89V8uz7nS4CpFeFgkRMea7rQp_gautdCaWDQLqMOgqVuh6jNNaRBw2lR6',
    date: 'Jun 14, 2026',
    time: '19:30 IST',
    venue: 'MA Chidambaram Stadium, Chennai',
    tournament: 'IPL 2026',
    status: 'LIVE',
    team1Score: '142/3 (15.2)',
    team2Score: '182/7 (20.0)',
    resultSummary: 'CSK needs 41 runs in 28 balls.'
  },
  {
    id: 'match-45',
    matchNumber: 'IPL 2026 - MATCH 45',
    team1: 'CSK',
    team2: 'RCB',
    team1Logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCdOH3WgJdSN0sx223fhRURSisshWMwPioQBQ5iP6UFuhiE5eQe7DNRXV1DMa2R8nXj4dF21uP-ULQvJEmICZTzrHBDE6qCPuiUeUd_wc8dT_FfJiqLilkut1pcIKuAsnJUGqVWnxGPbpcsArb04cnOXq5_BYUlYQpaBjY0zw8IEM_XUMnehC5DSNtwq_FrifV2FCkULEvSOl9I5HxdWuUMPbjM2-aBI_X-vqW58POvV43jJIxZqg9u6VFJZk1p9y91pz0J3jrMqIe_',
    team2Logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDOzsbQ9f6O0zjofQph9pGe-VQMVoFHYWH40mWjvWPKaUa0xSsJN54SKhaMLT7hTdv7WbValS9OV8517mPn3Dv-yPII3QZqlWtLsU-vHTMi5IpXlqnA-ePG6aCn4F415RTdHom8IsP0ciEhOAHaANh6fhSTWvM3mggYNjhwGV4PyzmhSMFkL6IqlrN3ekUbvWCiQaTYiItPUAkjiMLuk1l89V8uz7nS4CpFeFgkRMea7rQp_gautdCaWDQLqMOgqVuh6jNNaRBw2lR6', // generic fallback or MI avatar but we can distinguish stylistically
    date: 'Jun 18, 2026',
    time: '19:30 IST',
    venue: 'M. Chinnaswamy Stadium, Bengaluru',
    tournament: 'IPL 2026',
    status: 'UPCOMING'
  },
  {
    id: 'match-48',
    matchNumber: 'IPL 2026 - MATCH 48',
    team1: 'CSK',
    team2: 'KKR',
    team1Logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCdOH3WgJdSN0sx223fhRURSisshWMwPioQBQ5iP6UFuhiE5eQe7DNRXV1DMa2R8nXj4dF21uP-ULQvJEmICZTzrHBDE6qCPuiUeUd_wc8dT_FfJiqLilkut1pcIKuAsnJUGqVWnxGPbpcsArb04cnOXq5_BYUlYQpaBjY0zw8IEM_XUMnehC5DSNtwq_FrifV2FCkULEvSOl9I5HxdWuUMPbjM2-aBI_X-vqW58POvV43jJIxZqg9u6VFJZk1p9y91pz0J3jrMqIe_',
    team2Logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDOzsbQ9f6O0zjofQph9pGe-VQMVoFHYWH40mWjvWPKaUa0xSsJN54SKhaMLT7hTdv7WbValS9OV8517mPn3Dv-yPII3QZqlWtLsU-vHTMi5IpXlqnA-ePG6aCn4F415RTdHom8IsP0ciEhOAHaANh6fhSTWvM3mggYNjhwGV4PyzmhSMFkL6IqlrN3ekUbvWCiQaTYiItPUAkjiMLuk1l89V8uz7nS4CpFeFgkRMea7rQp_gautdCaWDQLqMOgqVuh6jNNaRBw2lR6',
    date: 'Jun 22, 2026',
    time: '19:30 IST',
    venue: 'MA Chidambaram Stadium, Chennai',
    tournament: 'IPL 2026',
    status: 'UPCOMING'
  },
  {
    id: 'match-38',
    matchNumber: 'IPL 2026 - MATCH 38',
    team1: 'CSK',
    team2: 'GT',
    team1Logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCdOH3WgJdSN0sx223fhRURSisshWMwPioQBQ5iP6UFuhiE5eQe7DNRXV1DMa2R8nXj4dF21uP-ULQvJEmICZTzrHBDE6qCPuiUeUd_wc8dT_FfJiqLilkut1pcIKuAsnJUGqVWnxGPbpcsArb04cnOXq5_BYUlYQpaBjY0zw8IEM_XUMnehC5DSNtwq_FrifV2FCkULEvSOl9I5HxdWuUMPbjM2-aBI_X-vqW58POvV43jJIxZqg9u6VFJZk1p9y91pz0J3jrMqIe_',
    team2Logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDOzsbQ9f6O0zjofQph9pGe-VQMVoFHYWH40mWjvWPKaUa0xSsJN54SKhaMLT7hTdv7WbValS9OV8517mPn3Dv-yPII3QZqlWtLsU-vHTMi5IpXlqnA-ePG6aCn4F415RTdHom8IsP0ciEhOAHaANh6fhSTWvM3mggYNjhwGV4PyzmhSMFkL6IqlrN3ekUbvWCiQaTYiItPUAkjiMLuk1l89V8uz7nS4CpFeFgkRMea7rQp_gautdCaWDQLqMOgqVuh6jNNaRBw2lR6',
    date: 'Jun 09, 2026',
    time: '19:30 IST',
    venue: 'Narendra Modi Stadium, Ahmedabad',
    tournament: 'IPL 2026',
    status: 'COMPLETED',
    team1Score: '166/4 (18.1)',
    team2Score: '162/8 (20.0)',
    resultSummary: 'CSK won by 6 wickets.'
  }
];

export const MERCHANDISE_ITEMS: MerchandiseItem[] = [
  {
    id: 'jersey-2026',
    name: 'Official CSK Match Jersey 2026',
    category: 'Apparel',
    price: 1999,
    description: 'Adore the pristine Golden Yellow armor of the Chennai Super Kings. Crafted out of high-performance recycled dry-fit microfibre, complete with the sublimated aggressive lion motif & the 5 star championship crest.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBuSHV7jM8bbZQs3wFxiSKddH2pBlFhJ8KTiEkMH7ycQM8tskihRFc11XZyE-rZZlZcB6dCSqmbxxeBTxXKklXP3pEkR74B43-YukCsUFe9I8RjIcnMg_qBEkhnwX_5S1T-Sy3xIiJXGFr4pbw-dpV27YN6lJ0DRtEbW06PjhRjOlOEpvzSInGQCkyBfbUnxrXCaCZ7TQ2ILVuu0oW1RvBmed2lwkur3LqbqhjcdyUuaJwhU9C18YhDO-pPnhbmN2uWesXCXs0VBqmI', // yellow player action mockup
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    isNew: true,
    rating: 4.9
  },
  {
    id: 'whistle-brass',
    name: 'Whistle Podu Metal Whistle',
    category: 'Accessories',
    price: 349,
    description: 'The heartbeat of Chepauk Stadium. Heavy brass whistle, custom embossed with the classic lion icon and equipped with an official royal blue lanyard. Crafted for heavy-duty whistle cheering.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBuSHV7jM8bbZQs3wFxiSKddH2pBlFhJ8KTiEkMH7ycQM8tskihRFc11XZyE-rZZlZcB6dCSqmbxxeBTxXKklXP3pEkR74B43-YukCsUFe9I8RjIcnMg_qBEkhnwX_5S1T-Sy3xIiJXGFr4pbw-dpV27YN6lJ0DRtEbW06PjhRjOlOEpvzSInGQCkyBfbUnxrXCaCZ7TQ2ILVuu0oW1RvBmed2lwkur3LqbqhjcdyUuaJwhU9C18YhDO-pPnhbmN2uWesXCXs0VBqmI', // we hotlink beautifully
    sizes: ['One Size'],
    isSpecial: true,
    rating: 5.0
  },
  {
    id: 'polo-yellow',
    name: 'CSK Fan Classic Polo',
    category: 'Apparel',
    price: 999,
    description: 'Perfect for casual wear or corporate events. Made from premium 100% pique cotton featuring an elegant royal blue ribbed knit collar and high-density pocket embroidery of the CSK mascot.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBuSHV7jM8bbZQs3wFxiSKddH2pBlFhJ8KTiEkMH7ycQM8tskihRFc11XZyE-rZZlZcB6dCSqmbxxeBTxXKklXP3pEkR74B43-YukCsUFe9I8RjIcnMg_qBEkhnwX_5S1T-Sy3xIiJXGFr4pbw-dpV27YN6lJ0DRtEbW06PjhRjOlOEpvzSInGQCkyBfbUnxrXCaCZ7TQ2ILVuu0oW1RvBmed2lwkur3LqbqhjcdyUuaJwhU9C18YhDO-pPnhbmN2uWesXCXs0VBqmI',
    sizes: ['S', 'M', 'L', 'XL'],
    rating: 4.7
  },
  {
    id: 'cap-signature',
    name: 'CSK Signature Gold Cap',
    category: 'Accessories',
    price: 599,
    description: 'Shield your eyes under the blazing heat of Chepauk. Authentic sports cap with a moisture-wicking sweatband, structured crown panels, and laser-embossed rubber lion crest in heavy-contrast royal blue.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDPxVMCKdVaObifqDgmYdFsihSExsT4Ncscv8beQWEclfkmbwVlVt78Gtpt3IXk5isRg1p-8leXUzgmk-Dn4OkMMfWXXDVvl3UvT_Sg-2Sey7dWogELTOFylZvzrPX57MO331OTNw5TrO315t7DUimMHAeWDFZSBwZHvaDx-xhTiJ2Us2zkaSfQ4M_kRQLQbcetiIzkmeocc1K0hKkYx6OrN-mr9-sLzijSKflJ56ZLelY5UG77XiKB_4mtB1LFqq5VrHeUmMU1YKw1',
    sizes: ['One Size'],
    rating: 4.8
  }
];

export const INITIAL_FAN_MESSAGES: FanMessage[] = [
  {
    id: 'msg-1',
    name: 'Mokesh',
    message: 'Ma Chidambaram is all set for the match tonight! Direct from stand D, whistle at the ready! Let\'s go boys, roar loud! 🦁💛',
    timestamp: '2 mins ago',
    likes: 24,
    hasWhistle: true
  },
  {
    id: 'msg-2',
    name: 'Anjali R.',
    message: 'Dhoni hitting that boundary in the 19th over is living rent-free in my head forever. Best IPL run ever!',
    timestamp: '15 mins ago',
    likes: 42,
    hasWhistle: false
  },
  {
    id: 'msg-3',
    name: 'Karthik S.',
    message: 'Super proud to be part of Chennai\'s Whistle Podu Army since 2008. The fortress Chepauk cannot be breached!',
    timestamp: '1 hour ago',
    likes: 56,
    hasWhistle: true
  }
];
