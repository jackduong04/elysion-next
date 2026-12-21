// Types
import type { LpFaqItem } from '../../components/lp/types';

export type PageGuide = {
  eyebrow: string;
  title: string;
  intro: string;
  items: { title: string; body: string }[];
  faq?: LpFaqItem[];
};

export const guides = {
  carpentry: {
    eyebrow: 'Planning your build',
    title: 'What to know before you build in timber.',
    intro:
      'Outdoor timber works hard in Auckland: strong sun, salt air near the coast, and wet winters. A few early decisions make the biggest difference to how long it lasts.',
    items: [
      {
        title: 'Decking',
        body: 'Hardwoods such as kwila and vitex give a warm, natural finish and silver off if you leave them unoiled. Composite boards cost more at the start and need little more than a wash. We talk through how you will use the deck, where the sun falls and how much upkeep you want before settling on boards, direction and steps.',
      },
      {
        title: 'Fences and gates',
        body: 'Height, privacy and wind all shape a fence. Solid panels block the view but take the full force of the wind, while a slatted screen lets some through. Agree the line and the cost with your neighbour first if the fence sits on the boundary.',
      },
      {
        title: 'Planter boxes',
        body: 'A planter needs depth for roots, drainage holes and timber treated for contact with soil. Built to match a deck or fence, planters can also mark the edge of a seating area or screen a neighbour.',
      },
      {
        title: 'Timber retaining walls',
        body: 'Water does more damage to a retaining wall than soil does. Drainage behind the wall, posts set to the right depth and timber treated for use in the ground are what keep it straight.',
      },
    ],
    faq: [
      {
        question: 'Do I need building consent for a deck or retaining wall?',
        answer:
          'Often not. In general, a deck does not need building consent if it is not possible to fall more than 1.5 metres from it, and nor does a retaining wall that holds back no more than 1.5 metres of ground and carries no extra load, such as a driveway above it. Planning rules can still apply, so we look at this early with you.',
      },
      {
        question: 'Who does the building work?',
        answer:
          'Licensed carpenters and Licensed Building Practitioners carry out our timber work.',
      },
      {
        question: 'How much will it cost?',
        answer:
          'It depends on size, materials and access to the site. We quote each project individually, and the quote is free.',
      },
    ],
  },
  foundation: {
    eyebrow: 'Planning your groundwork',
    title: 'The part you do not see matters most.',
    intro:
      'Much of Auckland sits on clay that swells in winter and shrinks in summer. Paving, concrete and walls only stay level if the ground beneath them has been prepared for that.',
    items: [
      {
        title: 'Concrete pads and driveways',
        body: 'A good slab starts with a firm, compacted base, reinforcing suited to the load and control joints that decide where the concrete can crack. The surface also needs a slight fall, so rain runs away from the house and garage.',
      },
      {
        title: 'Drainage and groundworks',
        body: 'Soggy lawns, pooling water and damp under the house usually come back to levels. Reshaping the ground, or adding a channel or a subsoil drain, moves water to a place that can take it. It is far cheaper to do this before the paving and planting go in.',
      },
      {
        title: 'Paving and footpaths',
        body: 'Pavers suit areas you may want to lift or extend later, while concrete gives a clean, continuous surface. Either way, think about grip in the wet, the width you need for bins and barrows, and how the path meets the door.',
      },
      {
        title: 'Concrete block retaining walls',
        body: 'Block walls suit higher loads, tight boundaries and places where you want a crisp finish. They need a proper footing, reinforcing steel, waterproofing and drainage behind. They can be plastered or painted, or left plain.',
      },
    ],
    faq: [
      {
        question: 'Should I choose a timber or a block retaining wall?',
        answer:
          'Timber costs less and suits garden terraces. Block lasts longer and copes better with height and heavy loads. The slope, the access and what sits above the wall usually decide it.',
      },
      {
        question: 'Will I need consent?',
        answer:
          'Walls that hold back more than 1.5 metres of ground, or that support a driveway or building, generally need building consent and an engineer’s design. A new vehicle crossing over the footpath needs its own approval.',
      },
      {
        question: 'What if you find something unexpected in the ground?',
        answer:
          'Old concrete, roots and unmapped pipes do turn up. If they do, we stop and give you a variation quote, and no extra work goes ahead until you approve it in writing.',
      },
    ],
  },
  softScaping: {
    eyebrow: 'Planning your planting',
    title: 'How a new garden gets a good start.',
    intro:
      'Plants are the easy part to choose and the hard part to keep alive. Most of the result comes from the order the work is done in: clear, improve the soil, plant, then mulch.',
    items: [
      {
        title: 'Removal and preparation',
        body: 'We clear tired planting, weeds and debris first, and keep what is worth keeping. An established tree or hedge gives a new garden shape and shelter that would take years to grow again.',
      },
      {
        title: 'Soil conditioning',
        body: 'Auckland soil ranges from free-draining volcanic ground to heavy clay. Clay holds water in winter and sets hard in summer, so compost and gypsum are worked in to open it up. Sandy or volcanic soil needs organic matter to hold moisture.',
      },
      {
        title: 'Planting',
        body: 'We set plants out before anything goes in the ground, so you can see the spacing and heights. Each plant is placed for the size it will reach, with taller structure at the back and softer planting towards the paths and seating.',
      },
      {
        title: 'Mulching and finishing',
        body: 'A layer of mulch about 5 to 7 centimetres deep holds moisture, slows weeds and feeds the soil as it breaks down. It should stay clear of stems and trunks, where it can cause rot.',
      },
    ],
    faq: [
      {
        question: 'When is the best time to plant in Auckland?',
        answer:
          'Autumn through to early spring. The soil is still warm in autumn and winter rain does most of the watering, so roots settle in before summer. You can plant in summer if you are able to water regularly.',
      },
      {
        question: 'How much watering will a new garden need?',
        answer:
          'Plan on regular, deep watering through the first summer. A long soak once or twice a week encourages deeper roots than a light sprinkle every day.',
      },
      {
        question: 'Can you use native plants?',
        answer:
          'Yes. Many natives suit Auckland conditions well, and they mix comfortably with other planting. Tell us the look you like and how much time you want to spend on upkeep.',
      },
      {
        question: 'What does soft-scaping include?',
        answer:
          'Everything living in the garden and what supports it: soil, plants, lawn and mulch. Decks, walls and paving are known as hard landscaping, and we do those too.',
      },
    ],
  },
  maintenance: {
    eyebrow: 'Through the year',
    title: 'What your garden needs, season by season.',
    intro:
      'Auckland’s mild climate means gardens hardly stop growing. Small, regular visits keep on top of that better than one big clean-up, and they are kinder to the plants.',
    items: [
      {
        title: 'Spring',
        body: 'Growth takes off. Lawns need mowing more often, weeds are easiest to deal with while they are small, and garden beds benefit from feeding and fresh mulch before the ground dries out.',
      },
      {
        title: 'Summer',
        body: 'Lawns cope better when they are left a little longer, because the extra leaf shades the soil. Hedges get a light trim to hold their shape, and new plants need deep watering in dry spells.',
      },
      {
        title: 'Autumn',
        body: 'This is the time to repair a tired lawn with fresh seed, clear leaves from paths and drains, and plant anything new while the soil is still warm.',
      },
      {
        title: 'Winter',
        body: 'Many deciduous trees, roses and shrubs are pruned while they are resting. It is also a good time to clear built-up growth, tidy edges and get beds ready for spring.',
      },
    ],
    faq: [
      {
        question: 'How often should someone visit my garden?',
        answer:
          'Weekly, fortnightly and monthly visits are all common. Lawns set the pace in spring and summer, while a garden made up mostly of shrubs can go longer. We suggest a schedule once we know your garden.',
      },
      {
        question: 'How often should hedges be trimmed?',
        answer:
          'Most hedges look good with two or three trims a year. Fast growers need more. Light, regular trims keep a hedge dense, while cutting back hard into old wood can leave gaps that some plants never fill.',
      },
      {
        question: 'How short should a lawn be cut?',
        answer:
          'Take off no more than a third of the height at a time. Cutting too low weakens the grass and gives weeds room to move in.',
      },
      {
        question: 'How do you price garden maintenance?',
        answer:
          'By the size and condition of the garden and how often we visit. We agree the price with you up front, and the quote is free.',
      },
    ],
  },
  commercial: {
    eyebrow: 'Working with us',
    title: 'Grounds that look after your reputation.',
    intro:
      'The outside of a building is the first thing customers, tenants and buyers see. We help owners, property managers and developers keep it safe and presentable, without it becoming another thing to manage.',
    items: [
      {
        title: 'New landscaping',
        body: 'For new developments and refreshed sites, we plan planting and hard surfaces around how the site is used: car parks, entrances, sight lines and foot traffic. Tough, low-care plants usually give the best value over time.',
      },
      {
        title: 'Grounds maintenance',
        body: 'Regular visits cover lawns, hedges, garden beds and general tidiness. A set schedule means paths stay clear, signs stay visible and small problems are picked up before they turn into complaints.',
      },
      {
        title: 'Pressure and building washing',
        body: 'Shaded paving grows slippery with moss and algae, and building exteriors collect dirt and salt. The right method depends on the surface: concrete can take pressure, while painted or older cladding needs a gentler wash.',
      },
      {
        title: 'Enhancement plans',
        body: 'Not everything has to happen at once. An enhancement plan lists the improvements in order of value, so you can spread the work across budgets and still see progress each year.',
      },
    ],
    faq: [
      {
        question: 'What kinds of property do you work on?',
        answer:
          'Business premises, new developments and managed properties across Greater Auckland.',
      },
      {
        question: 'Can one team handle landscaping, maintenance and washing?',
        answer:
          'Yes. We offer all three, so you deal with one contact rather than several contractors.',
      },
      {
        question: 'What do you need from us to quote?',
        answer:
          'The site address, what you would like done, how often, and any rules about access or working hours. Photos or a site plan help. The quote is free.',
      },
    ],
  },
  design: {
    eyebrow: 'What you get',
    title: 'From a rough idea to plans you can build from.',
    intro:
      'A design is worth doing when a project has several parts, such as levels, a deck, paving and planting. It settles how they fit together on paper, where changes are cheap, instead of on site, where they are not.',
    items: [
      {
        title: 'Full landscape design',
        body: 'We start with how you want to use the space: eating outside, room for children, privacy, less mowing. From there we work out the layout, levels, materials and planting, taking in sun, wind, drainage and the views from inside the house.',
      },
      {
        title: 'Concept renders',
        body: 'A flat plan can be hard to read. Renders show the garden as you would see it, so you can judge heights, materials and proportions and ask for changes before anything is ordered.',
      },
      {
        title: 'Planting plans',
        body: 'A planting plan names each plant, how many you need and where each one goes. It takes account of soil, aspect and climate, and of the size the plants will reach, so the garden still works in five years.',
      },
      {
        title: 'Structural drawings and consented work',
        body: 'Higher decks, larger retaining walls and some other structures need building consent. We prepare the structural drawings and documents that go with the application.',
      },
    ],
    faq: [
      {
        question: 'Do I need a design for a small garden?',
        answer:
          'Not always. A single job, such as a fence or new planting in one bed, can go straight to a quote. If you are changing levels or doing the work in stages, a design usually pays for itself.',
      },
      {
        question: 'Can I build the design in stages?',
        answer:
          'Yes. With the full plan agreed first, drainage and foundations go in once and in the right order, and later stages connect to them properly.',
      },
      {
        question: 'Do you build what you design?',
        answer:
          'Yes. We also do carpentry, groundwork, planting and garden maintenance, so the people who understand the design can carry it through.',
      },
      {
        question: 'What should I have ready for a first conversation?',
        answer:
          'Photos of the space, a rough budget, a list of what bothers you now, and pictures of gardens you like. A site plan is useful if you have one.',
      },
    ],
  },
  about: {
    eyebrow: 'How we work',
    title: 'One team, from first sketch to regular care.',
    intro:
      'Elysion Landscaping works with homes and businesses across Greater Auckland. We design gardens, build them and look after them, so you do not have to hand your project from one contractor to the next.',
    items: [
      {
        title: 'Design',
        body: 'Landscape design, concept renders, planting plans and structural drawings. You can see what you are getting before any work starts on site.',
      },
      {
        title: 'Build',
        body: 'Decks, fences, planter boxes, retaining walls, paving, driveways and drainage. Licensed carpenters and Licensed Building Practitioners carry out our timber work.',
      },
      {
        title: 'Grow and care',
        body: 'Soil preparation, planting and mulching, then lawn care, hedge trimming and regular garden maintenance to keep it all in good shape.',
      },
      {
        title: 'Where we work',
        body: 'We serve Greater Auckland. The gardens shown on this site include work in Kumeu, Dairy Flat, Silverdale and Henderson.',
      },
      {
        title: 'How we quote',
        body: 'Quotes are free, and written estimates are valid for 30 days unless we tell you otherwise. If something unexpected turns up during the work, we stop and send you a variation quote. No extra work goes ahead until you have approved it in writing.',
      },
      {
        title: 'Who you are dealing with',
        body: 'Elysion Landscaping is the trading name of Elysion Limited. We are insured, and our terms of service and privacy policy are published on this site, so you can read them before you book.',
      },
    ],
  },
} satisfies Record<string, PageGuide>;
