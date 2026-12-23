'use client'

import { Trophy, DollarSign, Users, Eye, Lock, Wallet, BarChart2, Play, Globe, Shield, Zap, Tv } from 'lucide-react'

export const data = {
  icon: Trophy,
  badge: 'TiVi for Sports',
  headline: 'Every game.',
  headlineAccent: 'Every fan.',
  subheadline: 'Your league deserves more than a scoreboard update. TiVi gives you your own streaming channel, where fans watch live, pay for access and support you directly.',
  heroImage: '/img9.jpg',
  heroImageAlt: 'TiVi sports streaming platform',
  accentColor: '#5ACDFF',
  ctaText: 'Request access',
  verticalName: 'sports',

  stats: [
    { value: '$37.7B', label: 'Global sports streaming market (2025)' },
    { value: '12.6%', label: 'Projected yearly growth to 2030' },
    { value: '57%', label: 'Viewers who had trouble with live sports streams in 2025' },
    { value: '0%', label: 'TiVi platform cut on ticket sales' },
  ],
  statsSource: 'Market figures from PwC and Statista.',

  problemLabel: 'The problem',
  problemHeadline: 'Your fans want to watch. Most leagues have nowhere to show them.',
  problemSubheadline: 'Television covers the biggest leagues, and streaming platforms built for them are priced for them. Your fans are left with clips and score updates.',

  painPoints: [
    {
      icon: Tv,
      title: 'Television covers the few',
      desc: 'Grassroots, semi-pro and niche sports rarely get a broadcast deal, however loyal their fans are.',
    },
    {
      icon: DollarSign,
      title: 'Enterprise platforms cost too much',
      desc: 'Streaming platforms built for top-tier leagues can cost $50K to $500K a year. Most independent leagues cannot carry that.',
    },
    {
      icon: Eye,
      title: 'Your fans have to hunt for you',
      desc: 'Games end up spread across apps, group chats and social clips. Fans need one place to find you.',
    },
    {
      icon: Lock,
      title: 'Someone else holds the relationship',
      desc: 'When you broadcast through a third party, they see who watched and you often don\'t.',
    },
    {
      icon: Wallet,
      title: 'Airtime can cost you',
      desc: 'Smaller organizations have had to buy time on television to be seen at all.',
    },
    {
      icon: Users,
      title: 'Watching is still hard',
      desc: '57% of sports viewers reported challenges with live streams in 2025. A simple link to your own channel removes some of that work.',
    },
  ],

  solutionLabel: 'The TiVi solution',
  solutionHeadline: 'Your own channel, set up in minutes.',

  features: [
    {
      icon: Play,
      title: 'Live streaming',
      desc: 'Go live in HD from your browser or your existing streaming software.',
      bg: '#5ACDFF25',
    },
    {
      icon: DollarSign,
      title: 'Pay-per-view games',
      desc: 'Set a price for a game and sell access on your channel. You choose whether the replay is included.',
      bg: '#CBF0B825',
    },
    {
      icon: BarChart2,
      title: 'Memberships',
      desc: 'Offer supporters a paid membership that opens your members-only games and videos.',
      bg: '#8DAAFF25',
    },
    {
      icon: Globe,
      title: 'Watch from anywhere',
      desc: 'Parents, alumni and fans abroad can watch in a browser. All they need is your link.',
      bg: '#A6D23425',
    },
    {
      icon: Shield,
      title: 'Your name on the channel',
      desc: 'Add your logo, header and colors, and share one link everywhere your fans already are.',
      bg: '#E6D9FF25',
    },
    {
      icon: Zap,
      title: 'Replays and highlights',
      desc: 'Record your streams and upload highlights, so fans can catch up after the final whistle.',
      bg: '#5ACDFF25',
    },
  ],

  useCasesLabel: 'Use cases',
  useCasesHeadline: 'Built for every level of competition.',

  useCases: [
    {
      title: 'Independent and semi-pro leagues',
      desc: 'Stream game nights on your own channel, and charge for the games fans will pay to see.',
      bg: '#5ACDFF',
    },
    {
      title: 'University and college athletics',
      desc: 'Give athletes in every sport an audience, and give parents a way to watch from anywhere.',
      bg: '#CBF0B8',
    },
    {
      title: 'Youth sports organizations',
      desc: 'Share games with families who can\'t travel. Upload the recording for the ones who missed it.',
      bg: '#8DAAFF',
    },
    {
      title: 'Niche and emerging sports',
      desc: 'Lacrosse, rugby, pickleball, cricket and esports all have fans who follow closely. Give them one home.',
      bg: '#A6D234',
    },
    {
      title: 'Federations',
      desc: 'Reach supporters across countries from one channel, alongside any broadcast deals you have.',
      bg: '#E6D9FF',
    },
    {
      title: 'Tournament organizers',
      desc: 'Stream your matches, sell access to the big ones, and keep the recordings in one library.',
      bg: '#5ACDFF',
    },
  ],

  // Competitor table held until each row is checked against current terms.

  ctaHeadline: 'Your fans are waiting.',
  ctaSubheadline: 'Put your games on a channel that belongs to you, and get paid directly by the people who watch.',
  ctaBullets: [
    'Set up your channel page in minutes',
    'Sell pay-per-view access to your games',
    'Keep replays and highlights in one library',
    'TiVi takes no cut of what fans pay you',
  ],
  orgPlaceholder: 'Team / League Name (optional)',
  formButtonText: 'Request access',
}
