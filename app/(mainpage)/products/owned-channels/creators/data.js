'use client'

import { Tv, DollarSign, Users, Eye, Lock, Wallet, BarChart2, Play, Globe, Shield, Zap, ShoppingBag } from 'lucide-react'

export const data = {
  icon: Tv,
  badge: 'TiVi for Creators',
  headline: 'You are the network.',
  headlineAccent: 'Your page is the channel.',
  subheadline: 'YouTube keeps 45% of ad revenue. Twitch keeps 50% of subscriptions. TiVi gives you one channel for your streams, your videos and your store, and takes no cut.',
  heroImage: '/img8.jpg',
  heroImageAlt: 'TiVi creator streaming platform',
  accentColor: '#A6E1FA',
  ctaText: 'Request access',
  verticalName: 'creators',

  stats: [
    { value: '$214B', label: 'Global creator economy (2026)' },
    { value: '200M+', label: 'Creators worldwide' },
    { value: '96%', label: 'Creators earning under $100K a year' },
    { value: '5-10', label: 'Tools a typical creator uses' },
  ],
  statsSource: 'Market figures from Goldman Sachs Research, Precedence Research, and Statista.',

  problemLabel: 'The problem',
  problemHeadline: 'You built the audience. They built the cage.',
  problemSubheadline: 'More than 200 million people create online, and most of them depend on platforms that set the pay and the rules.',

  painPoints: [
    {
      icon: DollarSign,
      title: 'The split is steep',
      desc: 'YouTube keeps 45% of ad revenue and Twitch keeps 50% of subscriptions.',
    },
    {
      icon: Eye,
      title: 'Discovery is unpredictable',
      desc: '54% of full-time creators say discovery is their top challenge. A feed that favors you this month may not next month.',
    },
    {
      icon: Lock,
      title: 'Your audience isn\'t yours',
      desc: 'You can\'t export a subscriber\'s email from YouTube or Twitch. If you lose the account, you start again.',
    },
    {
      icon: Users,
      title: 'Your work is scattered',
      desc: 'Streams, highlights, courses and merch each live on a different tool. A typical creator uses 5 to 10.',
    },
    {
      icon: BarChart2,
      title: 'The frustration is common',
      desc: '33% of creators report anger or extreme frustration with the platforms they use.',
    },
    {
      icon: Shield,
      title: 'One decision can stop your income',
      desc: 'A strike or a policy change can take away a channel you spent years building.',
    },
  ],

  solutionLabel: 'The TiVi solution',
  solutionHeadline: 'One channel for everything you make.',

  features: [
    {
      icon: Play,
      title: 'Live and on demand',
      desc: 'Go live, and build a video library on your own branded channel.',
    },
    {
      icon: ShoppingBag,
      title: 'A built-in store',
      desc: 'Sell merch, physical goods and digital downloads from your channel page.',
    },
    {
      icon: Wallet,
      title: 'Direct payments',
      desc: 'Memberships, pay-per-view and tips go to a wallet you control. TiVi takes no cut.',
    },
    {
      icon: Users,
      title: 'A direct following',
      desc: 'People follow and join your channel itself. They see your work there, without a feed in between.',
    },
    {
      icon: Zap,
      title: 'Set up in minutes',
      desc: 'Pick your look, upload your videos, set your prices and go live.',
    },
    {
      icon: Globe,
      title: 'Open to the world',
      desc: 'Anyone with your link can watch in a browser. Prices are set in US dollars and paid in digital dollars (USDC).',
    },
  ],

  useCasesLabel: 'Use cases',
  useCasesHeadline: 'Built for creators who already have people watching.',

  useCases: [
    {
      title: 'Creators with 10K to 100K followers',
      desc: 'You already have an audience. Give the people who want to support you a direct way to do it.',
      bg: '#A6E1FA',
    },
    {
      title: 'Live streamers',
      desc: 'Stream on your own channel, keep your recordings, and take tips directly.',
      bg: '#CBF0B8',
    },
    {
      title: 'Educators',
      desc: 'Teach live, sell your materials as downloads, and keep lessons for paying members.',
      bg: '#E6D9FF',
    },
    {
      title: 'Podcasters and talk shows',
      desc: 'Stream episodes live and keep bonus episodes for members.',
      bg: '#A6D234',
    },
    {
      title: 'Coaches',
      desc: 'Host live sessions and keep a library of recordings for paying members.',
      bg: '#8DAAFF',
    },
    {
      title: 'Creators on several platforms',
      desc: 'Keep posting where you post now, and point every bio to one channel.',
      bg: '#A6E1FA',
    },
  ],

  // Competitor table held until each row is checked against current terms.

  ctaHeadline: 'Stop renting your audience.',
  ctaSubheadline: 'Give the people who follow you a channel to come home to.',
  ctaBullets: [
    'Set up your channel page in minutes',
    'Stream live and keep a video library',
    'Sell merch and downloads from the same page',
    'TiVi takes no cut of what your audience pays you',
  ],
  formSubheadline: 'Be among the first creators to launch on TiVi.',
  orgPlaceholder: 'Channel / Brand Name (optional)',
  formButtonText: 'Request access',
}
