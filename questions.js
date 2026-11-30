/* ------------------------------------------------------------------
   THE BIG FAT QUIZ OF THE YEAR 2026 - the questions.

   One question for every month of the year, in chronological order, in 4 rounds of 3, plus one ⭐ bonus question per round.
   Edit freely! Each question needs:
     month:   label shown on screen, e.g. 'February'
     type:    'mc'  (multiple choice)   -> options: [4 answers], correct: 0-3
              'type' (typed answer)     -> answer, optional accept: [...], reject: [...]
     q:       the question
     bonus:   true marks a bonus question (shown with a ⭐ BONUS badge; scored like any other question)
     tag:     optional badge, e.g. '🎤 Music question'
     fact:    the "Did you know?" line shown with the answer
   Optional extras for picture questions:
     visual:  emoji clues shown big on the screen and on phones, e.g. '🚀🌙🚽'
     img:     a photo file you upload next to index.html, e.g. 'photo1.jpg'
              (shown on the big screen and on phones)

   Scoring (see settings): answer instantly = maxPoints, answer on the buzzer = maxPoints x minFraction.
   Wrong or no answer = 0. A round can have  multiplier: 2  for double points.

   NOTE: the December question looks ahead to London's New Year's Eve fireworks (31 December 2026).
------------------------------------------------------------------- */
window.BFQ_QUIZ = {
  title: 'The Big Fat Quiz of the Year',
  year: 2026,
  settings: {
    maxPoints: 1000,     // points for an instant correct answer
    minFraction: 0.5,    // a correct answer at the buzzer is worth maxPoints x this
    mcSeconds: 20,       // time allowed for multiple choice
    typeSeconds: 30      // time allowed for typed answers
  },

  rounds: [
    /* ---------------------------------------------------------- ROUND 1 */
    {
      id: 'winter', name: 'Winter Warmers', emoji: '🥶',
      tagline: 'Golden songs, a very romantic Super Bowl and Oscar glory.',
      deco: ['🥶', '⛄', '🏆', '🎬', '🎤', '💒'],
      theme: { bg1: '#032b33', bg2: '#0e8fa3', ac: '#35f0d0', ac2: '#ffe14d' },
      multiplier: 1,
      questions: [
        {
          month: 'January',
          tag: '🎤 Music question',
          type: 'mc',
          q: 'At the Golden Globes, the song ‘Golden’ became the first K-pop track ever to win a Globe. Which film is it from?',
          options: ['Zootropolis 2', 'Elio', 'KPop Demon Hunters', 'The Bad Guys 2'],
          correct: 2,
          fact: 'It won Best Original Song. The film’s fictional girl group, HUNTR/X, are the ones singing it on screen.'
        },
        {
          month: 'February',
          tag: '🖼️ Picture question',
          type: 'type',
          img: 'pic-feb.svg',
          q: 'Which huge American sporting event took place in February?',
          answer: 'Super Bowl',
          accept: ['Super Bowl LX', 'Superbowl', 'Superbowl LX', 'Super Bowl 60', 'Super Bowl halftime show'],
          fact: 'Super Bowl LX was played on 8 February, with Bad Bunny headlining the halftime show.'
        },
        {
          month: 'February',
          tag: '⭐ Bonus question',
          bonus: true,
          type: 'mc',
          q: 'That Super Bowl halftime show went viral for something that happened live on stage. What was it?',
          options: ['A surprise proposal', 'A gender reveal', 'A real-life wedding', 'A power cut'],
          correct: 2,
          fact: 'A couple who had invited Bad Bunny to their ceremony got married on stage, and he signed the marriage certificate as their witness.'
        },
        {
          month: 'March',
          type: 'mc',
          q: 'Which film won Best Picture at the 2026 Oscars?',
          options: ['Sinners', 'Hamnet', 'One Battle After Another', 'Marty Supreme'],
          correct: 2,
          fact: 'It won six Oscars in all, including Best Director for Paul Thomas Anderson. Conan O’Brien hosted, and Sinners took four, including Best Actor for Michael B. Jordan.'
        }
      ]
    },

    /* ---------------------------------------------------------- ROUND 2 */
    {
      id: 'spring', name: 'Spring Fling', emoji: '🌷',
      tagline: 'Moon missions, Eurovision glitter and a World Cup kick-off.',
      deco: ['🌷', '🚀', '🌙', '⚽', '🎤', '☀️'],
      theme: { bg1: '#26064f', bg2: '#7a2ee6', ac: '#c77dff', ac2: '#ffd166' },
      multiplier: 1,
      questions: [
        {
          month: 'April',
          tag: '🖼️ Picture question',
          type: 'type',
          img: 'pic-apr.svg',
          q: 'Which space mission took humans around the Moon for the first time since 1972? (And the toilet got a LOT of attention.)',
          answer: 'Artemis II',
          accept: ['Artemis 2', 'Artemis two', 'Artemis'],
          fact: 'Artemis II launched on 1 April. Its Orion capsule was called Integrity, and NASA officials ended up giving repeated updates on the loo.'
        },
        {
          month: 'May',
          tag: '🎤 Music question',
          type: 'type',
          q: 'Bulgaria won Eurovision 2026 – their first ever victory. What was the winning song called?',
          answer: 'Bangaranga',
          accept: ['Bangarang', 'Bangaranga Dara', 'Dara Bangaranga'],
          fact: 'Dara scored 516 points. Israel finished second and Romania third.'
        },
        {
          month: 'May',
          tag: '⭐ Bonus question',
          bonus: true,
          type: 'mc',
          q: 'Which city hosted the Eurovision Song Contest in 2026?',
          options: ['Basel', 'Malmö', 'Turin', 'Vienna'],
          correct: 3,
          fact: 'Eurovision 2026 was staged in Vienna, Austria, because Austria won the contest in 2025. The previous hosts were Basel (2025), Malmö (2024), Liverpool (2023) and Turin (2022).'
        },
        {
          month: 'June',
          type: 'mc',
          q: 'The World Cup kicked off at the Estadio Azteca in Mexico City. Who did hosts Mexico beat 2–0 in the opening match?',
          options: ['Ghana', 'South Africa', 'Egypt', 'Senegal'],
          correct: 1,
          fact: 'Mexico scored in the ninth minute, and it was a chaotic opener with three red cards shown.'
        }
      ]
    },

    /* ---------------------------------------------------------- ROUND 3 */
    {
      id: 'summer', name: 'Summer Sizzlers', emoji: '😎',
      tagline: 'Superheroes, eclipses and a Swift surprise.',
      deco: ['😎', '🕷️', '🌑', '🎧', '🏖️', '🍦'],
      theme: { bg1: '#3a0630', bg2: '#b3125f', ac: '#ff4fa3', ac2: '#ffe14d' },
      multiplier: 1,
      questions: [
        {
          month: 'July',
          type: 'mc',
          q: 'Spider-Man: Brand New Day smashed the record for biggest opening weekend ever. Whose record did it beat?',
          options: ['Star Wars: The Force Awakens', 'Barbie', 'Avatar: The Way of Water', 'Avengers: Endgame'],
          correct: 3,
          fact: '$360m in the US and Canada, versus Endgame’s $357m. Together with Christopher Nolan’s The Odyssey it also made the biggest cinema weekend in history.'
        },
        {
          month: 'July',
          tag: '⭐ Bonus question',
          bonus: true,
          type: 'type',
          q: 'Which Christopher Nolan film opened on the same weekend and helped make it the biggest cinema weekend ever?',
          answer: 'The Odyssey',
          accept: ['Odyssey', 'Nolan Odyssey'],
          fact: 'Nolan’s The Odyssey and Spider-Man: Brand New Day opened together, which pushed the combined box office to a record.'
        },
        {
          month: 'August',
          tag: '🖼️ Picture question',
          type: 'mc',
          img: 'pic-aug.svg',
          q: 'What spectacular event did Spain and Iceland get the best view of?',
          options: ['A total solar eclipse', 'A meteor shower', 'The northern lights', 'A supermoon'],
          correct: 0,
          fact: 'On 12 August Europe saw its first total solar eclipse in 27 years. The rest of Europe, including the UK, only got a partial show.'
        },
        {
          month: 'September',
          tag: '🎤 Music question',
          type: 'type',
          q: 'Taylor Swift released an ‘Encore’ edition of The Life of a Showgirl. What is the title of the new single that came with it?',
          answer: 'Patient Zero',
          accept: ['Patient 0'],
          fact: 'The Life of a Showgirl: The Encore arrived on 25 September with four brand new songs.'
        }
      ]
    },

    /* ---------------------------------------------------------- ROUND 4 */
    {
      id: 'autumn', name: 'Last Orders', emoji: '🎄',
      tagline: 'Dance-offs, dictionary drama and a very festive throwback.',
      deco: ['🎄', '💃', '📖', '🎁', '⭐', '🔔'],
      theme: { bg1: '#3b1200', bg2: '#d9480f', ac: '#ffb703', ac2: '#ff5d8f' },
      multiplier: 1,
      questions: [
        {
          month: 'October',
          type: 'type',
          q: 'Which celebrity hairdresser was the first star to leave Strictly 2026?',
          answer: 'Chris Appleton',
          accept: ['Appleton', 'Chris Appleton and Amy Dowden'],
          fact: 'Chris and his partner Amy Dowden lost a dance-off to Jaime Winstone and Carlos Gu in the first results show, on 4 October.'
        },
        {
          month: 'October',
          tag: '⭐ Bonus question',
          bonus: true,
          type: 'type',
          q: 'Chris Appleton does hair for some of the biggest names in the world. Name ONE of his famous clients.',
          answer: 'Kim Kardashian',
          accept: ['Kim', 'Kardashian', 'Jennifer Lopez', 'Jennifer', 'Lopez', 'JLo', 'J Lo', 'J.Lo', 'Ariana Grande', 'Ariana', 'Grande', 'Katy Perry', 'Katy', 'Perry', 'Dua Lipa', 'Dua', 'Lipa', 'Christina Aguilera', 'Christina', 'Aguilera', 'Rita Ora', 'Rita', 'Ora'],
          fact: 'He is best known for Kim Kardashian and Jennifer Lopez, and also styles Ariana Grande, Katy Perry, Dua Lipa, Christina Aguilera and Rita Ora.'
        },
        {
          month: 'November',
          type: 'type',
          q: 'Collins Dictionary’s 2026 Word of the Year is slang for outshining someone. What is the word?',
          answer: 'Mogging',
          accept: ['Mog', 'Mogged', 'Mogg'],
          fact: 'It comes from ‘mog’, short for AMOG – ‘alpha male of the group’. It beat ‘friendslop’, ‘ghost job’ and ‘hydration break’ on the shortlist.'
        },
        {
          month: 'December · coming up!',
          tag: '🎆 New Year’s Eve',
          type: 'mc',
          q: 'London’s New Year’s Eve fireworks light up the Thames on 31 December. Roughly how much did last year’s event cost to put on in total?',
          options: ['£2 million', '£4 million', '£7 million', '£12 million'],
          correct: 2,
          fact: 'Last year’s event cost about £7.2 million to stage, according to a City Hall Freedom of Information response, and 90,457 tickets were sold. Ticket sales and other income covered £3.1 million of it.'
        }
      ]
    }
  ]
};
