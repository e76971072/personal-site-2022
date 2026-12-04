// Projects shown on the home page (featured) and the Projects page.
// `image` paths are relative to /public. `links` render as buttons on the card.
const projects = [
  {
    // Shown above DeltaDesk with its own product tour (`building: true` keeps it out of the earlier-work grid).
    // Screenshots come from the Moneta repo and use a fake "Test User" household only.
    title: 'Delta Budget',
    building: true,
    year: '2026',
    status: 'Beta',
    tagline: 'Every dollar, one calm place.',
    desc:
      'Delta Budget pulls your checking, credit cards and loans together through secure bank sync and shows '
      + 'where your money goes. It forecasts your cash day by day, puts every bill and payday on a calendar, and '
      + 'keeps transfers and loan payments out of your spending. It installs on your phone like an app, with '
      + 'Face ID sign-in and notifications for new transactions.',
    highlights: [
      { icon: 'chart', title: 'Cash flow and forecast',
        text: 'See money in versus money out by month, and your balance played forward 45 days with low-balance warnings.' },
      { icon: 'layers', title: 'Every account in one place',
        text: 'Read-only bank sync through Plaid or Teller brings checking, cards and loans together, with duplicates and transfers handled automatically.' },
      { icon: 'pie', title: 'Spending that makes sense',
        text: 'Categories, budgets and weekly, monthly or yearly recaps, with mortgage and loan payments shown separately from everyday spending.' },
      { icon: 'search', title: 'Every transaction, explained',
        text: 'Tap any total to see the transactions behind it, search by merchant, and fix a category in place.' },
    ],
    image: '/images/projects/delta-budget/dashboard.png',
    links: [{ label: 'Visit deltabudget.com', href: 'https://deltabudget.com' }],
    screens: [
      { tab: 'Dashboard', src: '/images/projects/delta-budget/dashboard.png', title: 'Your money at a glance',
        caption: 'Cash, net worth, spending and a 45-day cash forecast on one screen.' },
      { tab: 'Cash flow', src: '/images/projects/delta-budget/cash-flow.png', title: 'Money in vs money out',
        caption: 'Income, spending and what was left over, month by month.' },
      { tab: 'Calendar', src: '/images/projects/delta-budget/bills-calendar.png', title: 'Bills calendar',
        caption: 'Every bill and payday on the day it lands, with expected cash for each day.' },
      { tab: 'Analytics', src: '/images/projects/delta-budget/analytics.png', title: 'Spending patterns',
        caption: 'A year-long spending heatmap and category trends show where the money goes.' },
      { tab: 'Recap', src: '/images/projects/delta-budget/recap.png', title: 'Monthly recap',
        caption: 'A short story of each week, month or year: spent, earned and saved.' },
      { tab: 'Debt payoff', src: '/images/projects/delta-budget/debt-payoff.png', title: 'Debt payoff planner',
        caption: 'Drag a slider to see your debt-free date and the interest you save.' },
    ],
  },
  {
    title: 'DeltaDesk',
    featured: true,
    year: '2026',
    status: 'Live',
    tagline: 'Market analytics and quantitative deep research, built for every investor.',
    desc:
      'A research platform that brings institutional-grade analytics to everyone, from first-time investors '
      + 'to quants: test ideas on historical data, analyze options and volatility, dig into companies with '
      + 'AI-assisted research, and learn the markets with free courses.',
    // Feature grid under the DeltaDesk header. `icon` names come from components/Icon.jsx.
    highlights: [
      { icon: 'chart', title: 'Backtesting',
        text: 'Test ideas on historical minute data. Describe a strategy in plain English and AI turns it into a test.' },
      { icon: 'layers', title: 'Options & volatility',
        text: 'Live chains, Greeks, gamma exposure and a 3D implied-volatility surface.' },
      { icon: 'search', title: 'AI company research',
        text: 'Summarizes fundamentals and public filings into an easy-to-read overview.' },
      { icon: 'pie', title: 'Portfolio analytics',
        text: 'Syncs with your live brokerage accounts, with real-time risk dashboards and stress tests.' },
    ],
    image: '/images/projects/deltadesk-portfolio.png',
    links: [
      { label: 'Visit deltadesks.com', href: 'https://deltadesks.com' },
      { label: 'Free courses', href: 'https://deltadesks.com/blog/course/stock-market-fundamentals' },
    ],
    // Product tour under the featured card. Screenshots from the tradelog repo (demo data only).
    screens: [
       { tab: 'NewsDesk', src: '/images/projects/deltadesk/newsdesk.png', title: 'Market news, tagged for what matters',
        caption: 'A live news wire with AI sentiment and impact scores on every story, and the Daily Delta briefing on what moved markets.' },
              { tab: 'AI assistant', src: '/images/projects/deltadesk/backtest-assistant.png', title: 'Describe a strategy in plain English',
        caption: 'The AI assistant turns your idea into a backtest plan, asks about anything missing and runs it for you.' },
      { tab: 'Backtesting', src: '/images/projects/deltadesk/backtest-chart.png', title: 'Backtest any idea on historical data',
        caption: 'Add indicators as entry and exit rules and see every simulated trade on the chart, colored by P&L.' },
      { tab: 'Equity curve', src: '/images/projects/deltadesk/backtest-equity.png', title: 'See how a strategy really performed',
        caption: 'Day-by-day running P&L, drawdowns and winning versus losing days for every backtest.' },
      { tab: 'Trade journal', src: '/images/projects/deltadesk/journal-overview.png', title: 'Track every trade across accounts',
        caption: 'Win rate, profit factor, fees and drawdown per account, with open trades priced live.' },
      { tab: 'Portfolio risk', src: '/images/projects/deltadesk/portfolio-risk.png', title: 'Understand the risk in your portfolio',
        caption: 'Beta-weighted exposure, Greeks, sector mix, stress tests and alerts in one view.' },
     

      { tab: 'Free courses', src: '/images/projects/deltadesk/course.png', title: 'Learn the markets for free',
        caption: 'Self-paced courses with worked examples and a short quiz in every lesson. No sign-up needed.' },
    ],
    // DeltaDesk's free learning hub. Each links to https://deltadesks.com/blog/course/<slug>.
    learning: {
      intro:
        'Free, self-paced guides to the markets you research on DeltaDesk: stocks, indexes, options, futures, '
        + 'bonds, commodities, currencies and crypto. Worked examples and a short quiz in every lesson, no sign-up needed.',
      courses: [
        { slug: 'stock-market-fundamentals', name: 'Stock Market Fundamentals', level: 'Beginner', blurb: 'Orders, charts, earnings reports and position sizing.' },
        { slug: 'index-fundamentals', name: 'Index Fundamentals', level: 'Beginner', blurb: 'S&P 500, Nasdaq-100, Russell 2000 and the products that track them.' },
        { slug: 'futures-fundamentals', name: 'Futures Fundamentals', level: 'Intermediate', blurb: 'Contract specs, margin, rolling and fair value for /ES and /NQ.' },
        { slug: 'options-fundamentals', name: 'Options Fundamentals', level: 'Beginner', blurb: 'Pricing, the Greeks, volatility and the risk of selling premium.' },
        { slug: 'bonds-and-interest-rates', name: 'Bonds and Interest Rates', level: 'Beginner', blurb: 'Price and yield, duration, the yield curve and the Fed.' },
        { slug: 'commodity-fundamentals', name: 'Commodity Fundamentals', level: 'Beginner', blurb: 'Energy, metals and agriculture, and how storage shapes the curve.' },
        { slug: 'currency-fx-fundamentals', name: 'Currency (FX) Fundamentals', level: 'Beginner', blurb: 'Pairs, pips, sessions, leverage and what moves exchange rates.' },
        { slug: 'crypto-fundamentals', name: 'Crypto Fundamentals', level: 'Beginner', blurb: 'Blockchains, bitcoin, stablecoins, custody and sizing for volatility.' },
      ],
      libraries: [
        { slug: 'options-strategies', name: 'Options Strategies' },
        { slug: 'stock-strategies', name: 'Stock Strategies' },
        { slug: 'index-strategies', name: 'Index Strategies' },
        { slug: 'futures-strategies', name: 'Futures Strategies' },
      ],
    },
  },
  {
    title: 'Trade Smarter',
    year: '2020',
    tagline: 'Strategy testing for retail traders.',
    desc:
      'A platform that helps retail traders test their strategies and weigh risk against reward '
      + 'before entering a trade.',
    image: '/images/PL.png',
    links: [{ label: 'Code', href: 'https://github.com/e76971072/Trade-Smarter-Platform' }],
  },
  {
    title: 'COVID-19 Tracker',
    year: '2020',
    tagline: 'Live map of the pandemic.',
    desc: 'Tracks the spread of COVID-19 across the world and the United States.',
    image: '/images/project-covid.png',
    links: [{ label: 'Code', href: 'https://github.com/e76971072/COVID-19-SPREAD' }],
  },
  {
    title: 'RowdyMart',
    year: '2020',
    tagline: 'Online grocery store for college students.',
    desc:
      'A one-stop grocery shop with a catalog for everyday needs, built to help UTSA students eat healthier.',
    image: 'https://github.com/e76971072/RowdyCart-User-Interface/blob/master/img/Cart-checkout-view.png?raw=true',
    links: [{ label: 'Code', href: 'https://github.com/e76971072/RowdyCart-User-Interface' }],
  },
  {
    title: 'PotTYpicker',
    year: '2019',
    tagline: 'User-rated bathroom reviews.',
    desc: 'Your go-to app for user-rated reviews of the best and worst bathrooms. UTSA team project.',
    image: '/images/Potty.png',
    links: [{ label: 'Code', href: 'https://github.com/UTSA-CS-3443/PotTYpicker' }],
  },
  {
    title: 'Wardrobe',
    year: '2018',
    tagline: 'Austin Hackathon 2018.',
    desc:
      'Suggests outfits by finding the dominant color of each clothing item and picking its complementary color.',
    image: '/images/projects/complementary_app.jpeg',
    links: [{ label: 'Code', href: 'https://github.com/e76971072/AustinHackathon2018' }],
  },
];

export default projects;
