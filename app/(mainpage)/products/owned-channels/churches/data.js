'use client'

import { Church, Heart, Users, Eye, Lock, Wallet, BarChart2, Play, Globe, Shield, BookOpen } from 'lucide-react'

export const data = {
  icon: Church,
  badge: 'TiVi for Churches',
  headline: 'Your ministry.',
  headlineAccent: 'Your platform.',
  subheadline: 'On YouTube and Facebook, someone else decides what plays before your sermon and who sees it. TiVi gives your church its own streaming channel, with giving built in and no ads.',
  heroImage: '/img11.jpg',
  heroImageAlt: 'TiVi church streaming platform',
  accentColor: '#CBF0B8',
  ctaText: 'Request access',
  verticalName: 'churches',

  stats: [
    { value: '87%', label: 'Churches still streaming after the pandemic' },
    { value: '48%', label: 'Online attendees who prefer to give after a livestream' },
    { value: '70%', label: 'Churches interested in live-streaming software' },
    { value: '0', label: 'Ads on your TiVi channel' },
  ],
  statsSource: 'Market figures from Church of England, The Business Research Company, and Subsplash & Pushpay church-technology reports.',

  problemLabel: 'The problem',
  problemHeadline: 'You built the ministry. Big tech profits from it.',
  problemSubheadline: 'Your service deserves a home that isn\'t built around advertising.',

  painPoints: [
    {
      icon: Eye,
      title: 'Ads around your sermon',
      desc: 'YouTube can run ads on your service, and you have limited say over which ones appear.',
    },
    {
      icon: Users,
      title: 'A feed decides who sees you',
      desc: 'Your livestream competes with everything else in the feed, so members can miss a service they wanted to join.',
    },
    {
      icon: BarChart2,
      title: 'The relationship sits elsewhere',
      desc: 'Your congregation follows a social account. If that account is lost, so is your way to reach them.',
    },
    {
      icon: Wallet,
      title: 'Giving happens somewhere else',
      desc: '48% of online attendees prefer to give after watching a livestream. Sending them to another app adds a step at that moment.',
    },
    {
      icon: Lock,
      title: 'Custom apps cost a fortune',
      desc: 'A custom church app can cost $100K to $500K. Most churches should not need that budget to be online.',
    },
    {
      icon: Globe,
      title: 'Too many tools',
      desc: 'One tool streams, another takes giving, and a third holds the videos. Someone on your team has to keep them all running.',
    },
  ],

  solutionLabel: 'The TiVi solution',
  solutionHeadline: 'One channel for your services, your sermons and your giving.',

  features: [
    {
      icon: Play,
      title: 'Ad-free streaming',
      desc: 'Stream your service live in HD. TiVi does not run ads before, during or after it.',
      bg: '#CBF0B815',
    },
    {
      icon: Wallet,
      title: 'Giving on the same page',
      desc: 'Members can give while they watch, without leaving your channel. TiVi takes no cut.',
      bg: '#8DAAFF15',
    },
    {
      icon: BookOpen,
      title: 'A sermon library',
      desc: 'Record your services and upload past sermons, so people can watch them any day of the week.',
      bg: '#E6D9FF15',
    },
    {
      icon: BarChart2,
      title: 'Clear numbers',
      desc: 'See your followers, members, video views and giving in one dashboard.',
      bg: '#A6D23415',
    },
    {
      icon: Shield,
      title: 'Your church\'s name on it',
      desc: 'Add your logo, header and colors, and share one link with your congregation.',
      bg: '#5ACDFF15',
    },
    {
      icon: Heart,
      title: 'Live chat',
      desc: 'People watching from home can greet each other and respond during the service.',
      bg: '#CBF0B815',
    },
  ],

  useCasesLabel: 'Use cases',
  useCasesHeadline: 'Built for every way your church connects.',

  useCases: [
    {
      title: 'Sunday services',
      desc: 'Stream worship live, take giving on the same page, and keep the recording.',
      bg: '#CBF0B8',
    },
    {
      title: 'Sermon library',
      desc: 'Give new members a place to hear your past teaching, and small groups something to revisit.',
      bg: '#8DAAFF',
    },
    {
      title: 'Several campuses',
      desc: 'Share the same teaching with every campus from one channel.',
      bg: '#E6D9FF',
    },
    {
      title: 'Online ministry',
      desc: 'Reach people who can\'t attend in person, wherever they live.',
      bg: '#A6D234',
    },
    {
      title: 'Special services and conferences',
      desc: 'Stream Easter, Christmas, revivals and guest speakers to everyone who can\'t be in the room.',
      bg: '#5ACDFF',
    },
    {
      title: 'Missions and outreach',
      desc: 'Share missionary updates and partner services with the people who support them.',
      bg: '#CBF0B8',
    },
  ],

  // Competitor table held until each row is checked against current terms.

  ctaHeadline: 'Your congregation deserves a home.',
  ctaSubheadline: 'Set up a streaming channel under your church\'s own name, with giving built in.',
  ctaBullets: [
    'Stream without ads',
    'Take giving on the same page as the service',
    'Keep past sermons in one library',
    'Set up your page without a developer',
  ],
  orgPlaceholder: 'Church / Ministry Name (optional)',
  formSubheadline: 'Be among the first churches to launch on TiVi.',
  formButtonText: 'Request access',
}
