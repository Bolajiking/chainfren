'use client'
import { Film, DollarSign, Users, Eye, Lock, Wallet, Globe, Shield, Camera, ShoppingBag } from 'lucide-react'

export const data = {
  icon: Film,
  badge: 'TiVi for Film',
  headline: 'Own your own cinema.',
  headlineAccent: 'Keep every dollar.',
  subheadline: 'Your film deserves more than a slot in someone else\'s catalog. TiVi gives you a digital cinema of your own, where you set the ticket price and viewers pay you directly.',
  heroImage: '/moviiii.png',
  heroImageAlt: 'TiVi film streaming platform, your own digital cinema',
  accentColor: '#A6D234',
  ctaText: 'Request access',
  verticalName: 'film',

  stats: [
    { value: '$381B', label: 'Projected global video-on-demand market (2032)' },
    { value: '45%', label: 'YouTube\'s share of ad revenue' },
    { value: '50,000+', label: 'Titles on ad-funded services such as Tubi' },
    { value: '0%', label: 'TiVi platform cut on ticket sales' },
  ],
  statsSource: 'Market figures from Chainfren\'s market research and Grand View Research and Polaris Market Research forecasts. YouTube\'s share is its published rate for the Partner Program.',

  problemLabel: 'The distribution trap',
  problemHeadline: 'You made the film. They keep the money.',
  problemSubheadline: 'You can chase ad revenue one view at a time, or sign over the rights and wait for a report.',

  painPoints: [
    {
      icon: DollarSign,
      title: 'Ad money is thin',
      desc: 'YouTube keeps 45% of ad revenue, and the rest depends on rates you don\'t set.',
    },
    {
      icon: Lock,
      title: 'You rarely see the numbers',
      desc: 'Once a film sits on someone else\'s service, you depend on them to tell you how it performed.',
    },
    {
      icon: Eye,
      title: 'Buried in the catalog',
      desc: 'Services such as Tubi carry more than 50,000 titles. An independent feature is easy to miss.',
    },
    {
      icon: Users,
      title: 'Everyone takes a share',
      desc: 'Distributors, aggregators and platforms are each paid before you are.',
    },
    {
      icon: Wallet,
      title: 'Someone else sets the window',
      desc: 'Theatrical windows often run 45 to 90 days, on a schedule the distributor controls.',
    },
    {
      icon: Shield,
      title: 'Viewers don\'t become followers',
      desc: 'People can love your film on a streaming service and have no way to find your next one.',
    },
  ],

  solutionLabel: 'The TiVi solution',
  solutionHeadline: 'Your box office, at your price.',

  features: [
    {
      icon: Camera,
      title: 'Set your own ticket price',
      desc: 'Sell pay-per-view access to a premiere or a finished film, at a price you choose.',
      bg: '#A6D23420',
    },
    {
      icon: DollarSign,
      title: 'Keep what you earn',
      desc: 'TiVi takes no cut of ticket sales, memberships or tips.',
      bg: '#8DAAFF20',
    },
    {
      icon: Users,
      title: 'Bring your followers',
      desc: 'Put your channel link in your bio and send people straight to the film.',
      bg: '#CBF0B820',
    },
    {
      icon: Film,
      title: 'A page about your work',
      desc: 'Your channel shows your films, under your name. It doesn\'t recommend anyone else\'s.',
      bg: '#E6D9FF20',
    },
    {
      icon: ShoppingBag,
      title: 'A built-in store',
      desc: 'Sell merch, soundtracks and digital extras from the same page.',
      bg: '#5ACDFF20',
    },
    {
      icon: Globe,
      title: 'Paid directly',
      desc: 'Viewers pay to a wallet you control, wherever they are watching from.',
      bg: '#A6D23420',
    },
  ],

  useCasesLabel: 'For filmmakers',
  useCasesHeadline: 'From first feature to festival empire.',

  useCases: [
    {
      title: 'Independent filmmakers',
      desc: 'Premiere to a paying audience and keep the film on your channel afterward.',
      bg: '#A6D234',
    },
    {
      title: 'Documentary producers',
      desc: 'Build a channel around your subject, and let the people who care about it support the next film.',
      bg: '#8DAAFF',
    },
    {
      title: 'Film festivals and collectives',
      desc: 'Screen selected films online and host live panels through the year.',
      bg: '#CBF0B8',
    },
    {
      title: 'Nollywood, Bollywood and world cinema',
      desc: 'Reach viewers abroad who already look for your films, in any country where you hold the rights.',
      bg: '#E6D9FF',
    },
    {
      title: 'Film schools',
      desc: 'Show student work and host thesis screenings on a channel the school runs.',
      bg: '#5ACDFF',
    },
    {
      title: 'Production studios',
      desc: 'Give the films you still hold the rights to a home where people can buy them.',
      bg: '#A6D234',
    },
  ],

  // Competitor table held until each row is checked against current terms.

  ctaHeadline: 'Stop renting your audience.',
  ctaSubheadline: 'Open a digital cinema under your own name, and sell tickets to it yourself.',
  ctaBullets: [
    'Set up your page in minutes',
    'Sell pay-per-view access at your own price',
    'Sell merch and downloads from the same page',
    'TiVi takes no cut of what viewers pay you',
  ],
  orgPlaceholder: 'Studio / Production House Name (optional)',
  formSubheadline: 'Be among the first filmmakers to own your own cinema.',
  formButtonText: 'Request access',
}
