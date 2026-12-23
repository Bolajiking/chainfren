'use client'

import { Ticket, DollarSign, Users, Eye, Lock, Wallet, BarChart2, Play, Globe, Shield, Calendar, Video } from 'lucide-react'

export const data = {
  icon: Ticket,
  badge: 'TiVi for Events',
  headline: 'Your venue',
  headlineAccent: 'never closes.',
  subheadline: 'The show ends, the lights go down, and most of what you made that night is gone. TiVi gives you a streaming channel where people can buy the live show, and the replay after it.',
  heroImage: '/img7.jpg',
  heroImageAlt: 'TiVi event streaming platform',
  accentColor: '#E6D9FF',
  ctaText: 'Request access',
  verticalName: 'events',

  stats: [
    { value: '$7.6B', label: 'Virtual concert platform market (2024)' },
    { value: '$12.5B', label: 'Projected virtual concert platform market (2032)' },
    { value: '11.7%', label: 'Yearly growth in US concert and event promotion, 2021 to 2026' },
    { value: '0%', label: 'TiVi platform cut on ticket sales' },
  ],
  statsSource: 'Market figures from Verified Market Research (virtual concerts) and IBISWorld (event promotion).',

  problemLabel: 'The problem',
  problemHeadline: 'Your best nights make money exactly once.',
  problemSubheadline: 'You spend weeks on promotion and production for one night. The recording could keep selling after it.',

  painPoints: [
    {
      icon: Calendar,
      title: 'You get paid once',
      desc: 'The night can be excellent, and the footage still ends up on a camera roll earning nothing.',
    },
    {
      icon: DollarSign,
      title: 'Every month starts at zero',
      desc: 'Without memberships or replay sales, one cancellation can hurt a whole quarter.',
    },
    {
      icon: Users,
      title: 'The room has a limit',
      desc: 'Your venue holds 500 people. The artist may have fans in fifty cities who would pay to watch.',
    },
    {
      icon: Eye,
      title: 'The ticketing platform knows your crowd',
      desc: 'It holds the buyer relationship, so you start again with every new event.',
    },
    {
      icon: Lock,
      title: 'The tools don\'t connect',
      desc: 'Tickets, streaming and payments often sit on separate platforms, each with its own dashboard.',
    },
    {
      icon: Video,
      title: 'Selling the footage is hard',
      desc: 'A paywall, access control and payments are a lot to build for one recording.',
    },
  ],

  solutionLabel: 'The TiVi solution',
  solutionHeadline: 'One channel for every show you put on.',

  features: [
    {
      icon: Play,
      title: 'A channel for your venue',
      desc: 'Your shows live in one place, under your name, with your logo and colors.',
      bg: '#E6D9FF20',
    },
    {
      icon: Ticket,
      title: 'Pay-per-view tickets',
      desc: 'Sell access to a live stream at the price you set. You choose whether the replay is included.',
      bg: '#8DAAFF20',
    },
    {
      icon: Wallet,
      title: 'Direct payments',
      desc: 'Buyers pay you directly, to a wallet you control. You don\'t wait for a monthly payout.',
      bg: '#CBF0B820',
    },
    {
      icon: BarChart2,
      title: 'Clear numbers',
      desc: 'See your video views, members, earnings and top content in one dashboard.',
      bg: '#A6D23420',
    },
    {
      icon: Globe,
      title: 'Seats beyond the room',
      desc: 'Keep selling tickets at the door the way you do now, and sell the stream to everyone who can\'t be there.',
      bg: '#5ACDFF20',
    },
    {
      icon: Shield,
      title: 'A replay library',
      desc: 'Record the show and sell the replay to people who missed it.',
      bg: '#E6D9FF20',
    },
  ],

  useCasesLabel: 'Use cases',
  useCasesHeadline: 'From dive bars to festival grounds.',

  useCases: [
    {
      title: 'Independent venues',
      desc: 'Stream open mics and headline nights, and build an audience beyond your street.',
      bg: '#E6D9FF',
    },
    {
      title: 'Festival organizers',
      desc: 'Stream the headline sets, then sell the replays after the gates close.',
      bg: '#8DAAFF',
    },
    {
      title: 'Concert promoters',
      desc: 'Add a streaming ticket to the shows you already run.',
      bg: '#CBF0B8',
    },
    {
      title: 'Comedy clubs',
      desc: 'Stream showcases and sell specials as pay-per-view videos.',
      bg: '#A6D234',
    },
    {
      title: 'DJ collectives and nightlife',
      desc: 'Broadcast sets and rooftop sessions to people who follow the scene from elsewhere.',
      bg: '#5ACDFF',
    },
    {
      title: 'Conferences',
      desc: 'Stream keynotes, put selected sessions behind a ticket, and keep the archive.',
      bg: '#E6D9FF',
    },
  ],

  // Competitor table held until each row is checked against current terms.

  ctaHeadline: 'The show must go on. And on.',
  ctaSubheadline: 'Sell the live show and the replay from a channel that belongs to you.',
  ctaBullets: [
    'Set up your channel page in minutes',
    'Sell pay-per-view access to live shows and replays',
    'Reach people your venue can\'t hold',
    'TiVi takes no cut of your ticket sales',
  ],
  orgPlaceholder: 'Venue / Promoter Name (optional)',
  formButtonText: 'Request access',
  formSubheadline: 'Get early access for your next event.',
}
