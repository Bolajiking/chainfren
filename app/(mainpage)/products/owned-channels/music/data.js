'use client'

import { Music, DollarSign, Users, Eye, Lock, Wallet, BarChart2, Play, Globe, Shield, Zap, Radio } from 'lucide-react'

export const data = {
  icon: Music,
  badge: 'TiVi for Music',
  headline: 'Your own MTV.',
  headlineAccent: 'Your revenue.',
  subheadline: 'Streaming services pay a fraction of a cent per play. TiVi gives you a channel of your own for live shows, music videos, merch and memberships, and fans pay you directly.',
  heroImage: '/img7.jpg',
  heroImageAlt: 'TiVi music streaming platform interface',
  accentColor: '#8DAAFF',
  ctaText: 'Request access',
  verticalName: 'music',

  stats: [
    { value: '$39B', label: 'Digital music market (2026)' },
    { value: '120K', label: 'Tracks uploaded every day' },
    { value: '$0.003', label: 'Approximate Spotify payout per stream' },
    { value: '0%', label: 'TiVi platform cut' },
  ],
  statsSource: 'Market figures from Mordor Intelligence and Statista; Spotify per-stream payout as publicly reported.',

  problemLabel: 'The problem',
  problemHeadline: 'You make the music. The platform keeps the fans.',
  problemSubheadline: 'A stream pays very little, and it tells you almost nothing about the person who pressed play.',

  painPoints: [
    {
      icon: DollarSign,
      title: 'Payouts are tiny',
      desc: 'Spotify pays roughly $0.003 a stream. The top 5% of artists earn more than 90% of royalties.',
    },
    {
      icon: Eye,
      title: 'It is easy to be missed',
      desc: 'About 120,000 tracks go up every day. A good release can pass without anyone noticing.',
    },
    {
      icon: Lock,
      title: 'You don\'t know your listeners',
      desc: 'Streaming services show you totals. They don\'t hand you a way to contact the people listening.',
    },
    {
      icon: Users,
      title: 'Reach can change overnight',
      desc: 'When a platform changes its recommendations, your numbers move and you find out afterward.',
    },
    {
      icon: BarChart2,
      title: 'Your income is scattered',
      desc: 'Music, merch and live shows often sit on separate platforms, and each one takes a fee or a share.',
    },
    {
      icon: Shield,
      title: 'The rules aren\'t yours',
      desc: 'A policy change on one platform can affect your whole catalog.',
    },
  ],

  solutionLabel: 'The TiVi solution',
  solutionHeadline: 'One channel for your music, your shows and your store.',

  features: [
    {
      icon: Play,
      title: 'Live shows and videos',
      desc: 'Stream performances and Q&As, and keep your music videos in the same place.',
    },
    {
      icon: Wallet,
      title: 'Direct payments',
      desc: 'Fans pay for memberships, shows and tips directly. TiVi takes no cut.',
    },
    {
      icon: Globe,
      title: 'A built-in store',
      desc: 'Sell vinyl, shirts and digital downloads from your channel.',
    },
    {
      icon: Users,
      title: 'A direct following',
      desc: 'Fans follow and join your channel itself, so they know where to find your next release.',
    },
    {
      icon: Zap,
      title: 'Set up in minutes',
      desc: 'Pick your look, upload your videos, set your prices and go live.',
    },
    {
      icon: Radio,
      title: 'Members-only drops',
      desc: 'Give paying members their own videos, streams and chat.',
    },
  ],

  useCasesLabel: 'Use cases',
  useCasesHeadline: 'Built for every kind of music creator.',

  useCases: [
    {
      title: 'Independent artists',
      desc: 'Play live, release videos and sell merch from one page.',
      bg: '#8DAAFF',
    },
    {
      title: 'Indie labels and collectives',
      desc: 'Give the label a channel for sessions, videos and events.',
      bg: '#CBF0B8',
    },
    {
      title: 'Touring artists',
      desc: 'Sell a streaming ticket to fans in cities the tour doesn\'t reach.',
      bg: '#E6D9FF',
    },
    {
      title: 'Music educators',
      desc: 'Teach live, and build a library of lessons for paying members.',
      bg: '#A6D234',
    },
    {
      title: 'Producers and DJs',
      desc: 'Stream sessions, and sell beats and sample packs as downloads.',
      bg: '#5ACDFF',
    },
    {
      title: 'Fan communities',
      desc: 'Host listening parties and share behind-the-scenes videos with members.',
      bg: '#8DAAFF',
    },
  ],

  // Competitor table held until each row is checked against current terms.

  ctaHeadline: 'Give your fans somewhere to find you.',
  ctaSubheadline: 'Open a channel for your shows, videos and merch, and get paid directly by the people who listen.',
  ctaBullets: [
    'Set up your channel page in minutes',
    'Play live and keep your videos in one place',
    'Sell merch and downloads from the same page',
    'TiVi takes no cut of what fans pay you',
  ],
  formSubheadline: 'Be among the first artists to launch on TiVi.',
  orgPlaceholder: 'Artist / Label Name (optional)',
  formButtonText: 'Request access',
}
