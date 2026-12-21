// Inhoud van de site Aan de slag met Scratch, in het Nederlands en het Engels.
// Blokken staan in de Engelse schrijfwijze van scratchblocks. De site vertaalt ze naar de gekozen taal.
// {{nederlands|engels}} in een blok is tekst die per taal verschilt, zoals wat een sprite zegt.

const VERSIE = {
  nl: "Versie 2, 21 december 2026. Een leerlijn van Scratch naar Python, met missies en gesprekken over de techniek, voor kinderen vanaf ongeveer tien jaar.",
  en: "Version 2, 21 December 2026. A learning path from Scratch to Python, with missions and conversations about technology, for children aged about ten and up."
};

const UI = {
  siteTitle: { nl: "Aan de slag met Scratch", en: "Getting started with Scratch" },
  navMissions: { nl: "Missies", en: "Missions" },
  navPath: { nl: "Leerlijn", en: "Learning path" },
  navScratch: { nl: "Scratch", en: "Scratch" },
  navPython: { nl: "Python", en: "Python" },
  navTech: { nl: "Over de techniek", en: "About technology" },
  navHelp: { nl: "Hulp", en: "Help" },
  navTeachers: { nl: "Voor begeleiders", en: "For teachers" },
  mission: { nl: "Missie", en: "Mission" },
  whatMake: { nl: "Wat ga je maken?", en: "What will you make?" },
  steps: { nl: "Stappen", en: "Steps" },
  check: { nl: "Werkt het?", en: "Does it work?" },
  think: { nl: "Denkvraag", en: "Think about it" },
  learn: { nl: "Wat leer je?", en: "What do you learn?" },
  extras: { nl: "Extra uitdagingen", en: "Extra challenges" },
  extrasNote: { nl: "Deze zijn niet verplicht. Doe ze als je meer wilt.", en: "These are optional. Do them if you want more." },
  markDone: { nl: "Ik heb deze missie af", en: "I finished this mission" },
  isDone: { nl: "Af ✓ (klik om terug te zetten)", en: "Done ✓ (click to undo)" },
  next: { nl: "Volgende missie", en: "Next mission" },
  prev: { nl: "Vorige missie", en: "Previous mission" },
  back: { nl: "Alle missies", en: "All missions" },
  progress: { nl: "{n} van de {total} missies af", en: "{n} of {total} missions done" },
  notScratch: {
    nl: "Scratch is een project van de Scratch Foundation. Deze site is daar niet aan verbonden.",
    en: "Scratch is a project of the Scratch Foundation. This site is not connected to it."
  },
  noBlocks: {
    nl: "De plaatjes van de blokken konden niet geladen worden. Je ziet de blokken nu als tekst.",
    en: "The pictures of the blocks could not be loaded. You now see the blocks as text."
  }
};

const HOME = {
  title: { nl: "Scratch-missies", en: "Scratch missions" },
  intro: {
    nl: "Met Scratch maak je zelf spellen en verhalen door blokken aan elkaar te klikken. Je werkt in missies. Elke missie leert je iets nieuws, en je werkt in je eigen tempo.",
    en: "With Scratch you make your own games and stories by snapping blocks together. You work in missions. Each mission teaches you something new, and you work at your own pace."
  },
  howTitle: { nl: "Hoe werkt het?", en: "How does it work?" },
  how: {
    nl: [
      "Begin bij missie 0 en kies daarna steeds de volgende missie.",
      "Houd deze site open naast Scratch en doe de stappen in je eigen project.",
      "Kijk bij Werkt het? of je programma doet wat het moet doen.",
      "Klik op Ik heb deze missie af. Deze site onthoudt op dit apparaat welke missies je af hebt.",
      "De extra uitdagingen zijn niet verplicht. Je mag ze doen als je meer wilt."
    ],
    en: [
      "Start with mission 0 and then always pick the next mission.",
      "Keep this site open next to Scratch and do the steps in your own project.",
      "Use Does it work? to check that your program does what it should.",
      "Click I finished this mission. This site remembers on this device which missions you have done.",
      "The extra challenges are optional. You may do them if you want more."
    ]
  },
  stuck: {
    nl: "Zit je vast? Kijk dan eerst bij <a href=\"#/help\">Hulp</a>.",
    en: "Stuck? Look at <a href=\"#/help\">Help</a> first."
  }
};

const MISSIONS = [
  {
    title: { nl: "Begin hier", en: "Start here" },
    concept: { nl: "Scratch openen en opslaan", en: "Opening and saving Scratch" },
    intro: {
      nl: "Je opent Scratch, zet het in je eigen taal en ontdekt waar alles staat. Aan het eind sla je je eerste project op.",
      en: "You open Scratch, set it to your own language and find out where everything is. At the end you save your first project."
    },
    steps: [
      {
        nl: "Ga naar <b>scratch.mit.edu</b> en klik bovenaan op <b>Maak</b>. Er gaat een leeg project open met een kat erin.",
        en: "Go to <b>scratch.mit.edu</b> and click <b>Create</b> at the top. An empty project opens with a cat in it."
      },
      {
        nl: "Staat Scratch niet in het Nederlands? Klik bovenaan op het wereldbolletje en kies Nederlands.",
        en: "Is Scratch not in English? Click the globe at the top and choose English."
      },
      {
        nl: "Bekijk het scherm. In de tabel hieronder staat wat waar zit.",
        en: "Look at the screen. The table below shows what is where.",
        table: {
          nl: [["Waar", "Wat het is"],
               ["Links", "De blokken. Elke kleur is een soort blokken, zoals Beweging en Uiterlijken."],
               ["Midden", "Het codegebied. Hier klik je blokken aan elkaar, zoals puzzelstukjes."],
               ["Rechtsboven", "Het speelveld. Hier zie je wat je programma doet. De groene vlag start het en het rode stopteken zet het stil."],
               ["Rechtsonder", "De sprites, dat zijn de figuren in je project. Ernaast staat het speelveld met de achtergronden."]],
          en: [["Where", "What it is"],
               ["Left", "The blocks. Each colour is a kind of block, such as Motion and Looks."],
               ["Middle", "The code area. Here you snap blocks together, like puzzle pieces."],
               ["Top right", "The stage. Here you see what your program does. The green flag starts it and the red stop sign stops it."],
               ["Bottom right", "The sprites, the characters in your project. Next to them is the stage with its backdrops."]]
        }
      },
      {
        nl: "Klik links op de gekleurde rondjes, zoals Beweging en Geluid, en kijk welke blokken er zijn.",
        en: "Click the coloured circles on the left, such as Motion and Sound, and look at the blocks."
      },
      {
        nl: "Sleep het blok <code class=\"sb\">move (10) steps</code> naar het codegebied en klik erop. De kat loopt een stukje. Klik er nog een paar keer op.",
        en: "Drag the block <code class=\"sb\">move (10) steps</code> to the code area and click it. The cat walks a little. Click it a few more times."
      },
      {
        nl: "Geef je project een naam. Die typ je bovenaan, in het vak met de naam van het project.",
        en: "Give your project a name. You type it at the top, in the box with the project's name."
      },
      {
        nl: "Sla je project op. Ben je ingelogd met een account, kies dan <b>Bestand</b> en <b>Nu opslaan</b>. Zonder account kies je <b>Bestand</b> en <b>Opslaan op je computer</b>. Je krijgt dan een bestand dat op .sb3 eindigt. Een volgende keer open je het met <b>Bestand</b> en <b>Laden van je computer</b>.",
        en: "Save your project. If you are logged in with an account, choose <b>File</b> and <b>Save now</b>. Without an account, choose <b>File</b> and <b>Save to your computer</b>. You then get a file ending in .sb3. Next time you open it with <b>File</b> and <b>Load from your computer</b>."
      }
    ],
    box: {
      kind: "veilig",
      nl: "<b>Afspraken voor online.</b> Gebruik in Scratch nooit je achternaam, je adres, de naam van je school of een foto van jezelf. Klik niet op <b>Delen</b> als je begeleider of je ouder het niet goed vindt. Met Delen kan iedereen op internet je project zien.",
      en: "<b>Rules for online.</b> Never use your surname, your address, the name of your school or a photo of yourself in Scratch. Do not click <b>Share</b> unless your teacher or your parent says it is fine. With Share, anyone on the internet can see your project."
    },
    check: [
      { nl: "Ik kan de blokken en het speelveld aanwijzen.", en: "I can point out the blocks and the stage." },
      { nl: "Mijn project heeft een naam en is opgeslagen.", en: "My project has a name and is saved." }
    ],
    think: {
      nl: "Wat denk je dat er gebeurt als je in het blok de 10 verandert in 100? Probeer het daarna uit.",
      en: "What do you think happens if you change the 10 in the block to 100? Try it afterwards."
    },
    learn: {
      nl: "Een programma bestaat in Scratch uit blokken. Klik je op een blok, dan doet de sprite wat erop staat.",
      en: "In Scratch a program is made of blocks. When you click a block, the sprite does what it says."
    },
    extras: []
  },

  {
    title: { nl: "De kat komt in beweging", en: "Get the cat moving" },
    concept: { nl: "Volgorde", en: "Sequence" },
    intro: {
      nl: "De kat begroet je, loopt een stuk en keert om. Je programma start met de groene vlag.",
      en: "The cat says hello, walks a bit and turns around. Your program starts with the green flag."
    },
    steps: [
      {
        nl: "Begin een nieuw project met <b>Bestand</b> en <b>Nieuw</b>.",
        en: "Start a new project with <b>File</b> and <b>New</b>."
      },
      {
        nl: "Klik op <b>Gebeurtenissen</b> en sleep <code class=\"sb\">when flag clicked</code> naar het codegebied. Zo'n blok met een ronde bovenkant heet een startblok. Alles wat eronder vastzit, begint als je op de groene vlag klikt.",
        en: "Click <b>Events</b> and drag <code class=\"sb\">when flag clicked</code> to the code area. A block with a round top like this is called a hat block. Everything snapped below it starts when you click the green flag."
      },
      {
        nl: "Zet de blokken hieronder onder het startblok. Je vindt ze bij Beweging, Uiterlijken en Besturen. Kijk of ze vastklikken, want een los blok doet niets.",
        en: "Put the blocks below under the hat block. You find them in Motion, Looks and Control. Check that they snap together, because a loose block does nothing.",
        blocks: `when flag clicked
go to x: (0) y: (0)
say [{{Hallo!|Hello!}}] for (2) seconds
move (100) steps
wait (1) seconds
turn right (180) degrees
move (100) steps`
      },
      {
        nl: "Klik op de groene vlag en kijk wat er gebeurt.",
        en: "Click the green flag and watch what happens."
      },
      {
        nl: "Na het omdraaien staat de kat op zijn kop. Zet daarom direct onder het startblok dit blok van Beweging.",
        en: "After turning, the cat is upside down. So put this Motion block directly under the hat block.",
        blocks: `set rotation style [left-right v]`
      }
    ],
    check: [
      { nl: "Als ik op de groene vlag klik, zegt de kat eerst iets en loopt hij daarna.", en: "When I click the green flag, the cat first says something and then walks." },
      { nl: "Na een nieuwe klik op de vlag begint de kat weer in het midden.", en: "After another click on the flag, the cat starts in the middle again." },
      { nl: "De kat staat niet meer op zijn kop.", en: "The cat is no longer upside down." }
    ],
    think: {
      nl: "Waarom staat <code class=\"sb\">go to x: (0) y: (0)</code> bovenaan? Haal het blok even weg en klik een paar keer op de vlag.",
      en: "Why is <code class=\"sb\">go to x: (0) y: (0)</code> at the top? Take the block away for a moment and click the flag a few times."
    },
    learn: {
      nl: "<b>Volgorde.</b> De computer doet je blokken één voor één, van boven naar beneden. Verander je de volgorde, dan verandert wat er gebeurt.",
      en: "<b>Sequence.</b> The computer runs your blocks one by one, from top to bottom. If you change the order, you change what happens."
    },
    extras: [
      {
        nl: "Laat de kat terug naar het midden lopen en daar iets anders zeggen.",
        en: "Make the cat walk back to the middle and say something else there."
      },
      {
        nl: "Probeer <code class=\"sb\">glide (1) secs to x: (150) y: (100)</code>. Wat is het verschil met <code class=\"sb\">move (100) steps</code>?",
        en: "Try <code class=\"sb\">glide (1) secs to x: (150) y: (100)</code>. How is it different from <code class=\"sb\">move (100) steps</code>?"
      },
      {
        nl: "Kies een achtergrond. Klik rechtsonder op <b>Kies een achtergrond</b>.",
        en: "Choose a backdrop. Click <b>Choose a Backdrop</b> at the bottom right."
      }
    ]
  },

  {
    title: { nl: "Dansfeest", en: "Dance party" },
    concept: { nl: "Herhalen", en: "Loops" },
    intro: {
      nl: "Een danser beweegt op muziek. Je laat blokken herhalen in plaats van ze steeds opnieuw neer te zetten.",
      en: "A dancer moves to music. You make blocks repeat instead of placing them again and again."
    },
    steps: [
      {
        nl: "Begin een nieuw project. Verwijder de kat. Klik daarvoor met de rechtermuisknop op de kat bij de sprites en kies <b>verwijderen</b>.",
        en: "Start a new project. Delete the cat by right-clicking the cat among the sprites and choosing <b>delete</b>."
      },
      {
        nl: "Klik op <b>Kies een sprite</b> en kies een danser, bijvoorbeeld Ballerina. Klik daarna op het tabblad <b>Uiterlijken</b>. Daar zie je dat de sprite meerdere uiterlijken heeft.",
        en: "Click <b>Choose a Sprite</b> and pick a dancer, for example Ballerina. Then click the <b>Costumes</b> tab. There you see that the sprite has several costumes."
      },
      {
        nl: "Kies een achtergrond, bijvoorbeeld Concert of Spotlight.",
        en: "Choose a backdrop, for example Concert or Spotlight."
      },
      {
        nl: "Ga terug naar het tabblad <b>Code</b> en bouw dit programma. Het blok <code class=\"sb\">repeat (10)</code> vind je bij Besturen. Wat erin staat, gebeurt tien keer.",
        en: "Go back to the <b>Code</b> tab and build this program. You find <code class=\"sb\">repeat (10)</code> in Control. What is inside it happens ten times.",
        blocks: `when flag clicked
repeat (10)
  next costume
  wait (0.3) seconds
end`
      },
      {
        nl: "Klik op de vlag en tel mee. Wisselt de danser echt tien keer van uiterlijk?",
        en: "Click the flag and count along. Does the dancer really change costume ten times?"
      },
      {
        nl: "Vervang <code class=\"sb\">repeat (10)</code> door <code class=\"sb\">forever</code>. Nu houdt het dansen pas op als je op het rode stopteken klikt.",
        en: "Replace <code class=\"sb\">repeat (10)</code> with <code class=\"sb\">forever</code>. Now the dancing only stops when you click the red stop sign.",
        blocks: `when flag clicked
forever
  next costume
  wait (0.3) seconds
end`
      },
      {
        nl: "Klik op het tabblad <b>Geluiden</b> en dan op <b>Kies een geluid</b>. Kies bij <b>Lussen</b> een muziekje, bijvoorbeeld Dance Around.",
        en: "Click the <b>Sounds</b> tab and then <b>Choose a Sound</b>. Pick a tune under <b>Loops</b>, for example Dance Around."
      },
      {
        nl: "Maak bij dezelfde sprite een tweede programma, dat ook met de groene vlag begint.",
        en: "Make a second program for the same sprite, which also starts with the green flag.",
        blocks: `when flag clicked
forever
  play sound (Dance Around v) until done
end`
      }
    ],
    check: [
      { nl: "De danser wisselt steeds van uiterlijk terwijl de muziek speelt.", en: "The dancer keeps changing costume while the music plays." },
      { nl: "Met het rode stopteken houden het dansen en de muziek op.", en: "The red stop sign stops both the dancing and the music." }
    ],
    think: {
      nl: "Wat gebeurt er als je de muziek speelt met <code class=\"sb\">start sound (Dance Around v)</code> in plaats van met <code class=\"sb\">play sound (Dance Around v) until done</code>? Waarom?",
      en: "What happens if you play the music with <code class=\"sb\">start sound (Dance Around v)</code> instead of <code class=\"sb\">play sound (Dance Around v) until done</code>? Why?"
    },
    learn: {
      nl: "<b>Herhalen.</b> Met <code class=\"sb\">repeat (10)</code> herhaal je blokken een vast aantal keer, en met <code class=\"sb\">forever</code> gaat het door tot je stopt. Programmeurs noemen zo'n herhaling een lus. Je zag ook dat twee programma's tegelijk kunnen lopen.",
      en: "<b>Loops.</b> With <code class=\"sb\">repeat (10)</code> you repeat blocks a set number of times, and with <code class=\"sb\">forever</code> it goes on until you stop it. You also saw that two programs can run at the same time."
    },
    extras: [
      {
        nl: "Zet <code class=\"sb\">change [color v] effect by (25)</code> in de herhaling, zodat de danser van kleur verandert.",
        en: "Put <code class=\"sb\">change [color v] effect by (25)</code> inside the loop, so the dancer changes colour."
      },
      {
        nl: "Laat de danser ook heen en weer gaan met <code class=\"sb\">move (10) steps</code> en <code class=\"sb\">if on edge, bounce</code>.",
        en: "Make the dancer move back and forth as well, with <code class=\"sb\">move (10) steps</code> and <code class=\"sb\">if on edge, bounce</code>."
      },
      {
        nl: "Voeg een tweede danser toe met een eigen programma.",
        en: "Add a second dancer with a program of its own."
      }
    ]
  },

  {
    title: { nl: "Praat met me", en: "Talk to me" },
    concept: { nl: "Vragen en antwoorden", en: "Questions and answers" },
    intro: {
      nl: "Je sprite stelt vragen en reageert op wat jij typt. Je leert hoe een programma gebruikt wat iemand intypt.",
      en: "Your sprite asks questions and responds to what you type. You learn how a program uses what someone types in."
    },
    steps: [
      {
        nl: "Begin een nieuw project en kies een sprite die kan praten, bijvoorbeeld Parrot of Robot.",
        en: "Start a new project and choose a sprite that can talk, for example Parrot or Robot."
      },
      {
        nl: "Bouw dit programma. De blokken <code class=\"sb\">ask [] and wait</code> en <code class=\"sb\">(answer)</code> staan bij Waarnemen, en <code class=\"sb\">(join [] [])</code> staat bij Functies.",
        en: "Build this program. The blocks <code class=\"sb\">ask [] and wait</code> and <code class=\"sb\">(answer)</code> are in Sensing, and <code class=\"sb\">(join [] [])</code> is in Operators.",
        blocks: `when flag clicked
ask [{{Hoe heet je?|What is your name?}}] and wait
say (join [{{Hallo |Hi }}] (answer)) for (2) seconds`
      },
      {
        nl: "Klik op de vlag. Onder op het speelveld verschijnt een vak. Typ je naam en druk op Enter.",
        en: "Click the flag. A box appears at the bottom of the stage. Type your name and press Enter."
      },
      {
        nl: "Het blok <code class=\"sb\">(join [] [])</code> plakt twee stukken tekst aan elkaar. Typ na Hallo een spatie, anders komt je naam er direct tegenaan.",
        en: "The block <code class=\"sb\">(join [] [])</code> sticks two pieces of text together. Type a space after Hi, or your name will be stuck right against it."
      },
      {
        nl: "Zet er een tweede vraag onder.",
        en: "Add a second question below.",
        blocks: `ask [{{Wat eet je het liefst?|What is your favourite food?}}] and wait
say (join [{{Lekker, ik hou ook van |Yum, I like }}] (answer)) for (2) seconds`
      }
    ],
    check: [
      { nl: "De sprite noemt je naam in wat hij zegt.", en: "The sprite uses your name in what it says." },
      { nl: "Er staat een spatie tussen Hallo en je naam.", en: "There is a space between Hi and your name." },
      { nl: "Bij de tweede vraag reageert de sprite op je lievelingseten.", en: "After the second question the sprite responds to your favourite food." }
    ],
    think: {
      nl: "Na de tweede vraag bevat <code class=\"sb\">(answer)</code> iets anders dan na de eerste. Hoe zou dat komen?",
      en: "After the second question, <code class=\"sb\">(answer)</code> holds something different from after the first. Why do you think that is?"
    },
    learn: {
      nl: "<b>Invoer.</b> Het programma wacht tot iemand iets typt. Wat er getypt is, zit in <code class=\"sb\">(answer)</code> tot de volgende vraag.",
      en: "<b>Input.</b> The program waits until someone types something. What was typed is kept in <code class=\"sb\">(answer)</code> until the next question."
    },
    extras: [
      {
        nl: "Vraag hoe oud iemand is en laat de sprite zeggen hoe oud diegene volgend jaar is. Het blok met de + vind je bij Functies.",
        en: "Ask how old someone is and make the sprite say how old they will be next year. The block with the + is in Operators.",
        blocks: `ask [{{Hoe oud ben je?|How old are you?}}] and wait
say (join [{{Volgend jaar ben je |Next year you will be }}] ((answer) + (1))) for (2) seconds`
      },
      {
        nl: "Laat twee sprites om de beurt praten. Gebruik <code class=\"sb\">wait (2) seconds</code> zodat ze niet door elkaar praten.",
        en: "Make two sprites take turns talking. Use <code class=\"sb\">wait (2) seconds</code> so they do not talk at the same time."
      }
    ]
  },

  {
    title: { nl: "Besturen met de pijltjes", en: "Steer with the arrow keys" },
    concept: { nl: "Toetsen en coördinaten", en: "Keys and coordinates" },
    intro: {
      nl: "Je bestuurt een sprite met de pijltjestoetsen. Je leert hoe Scratch met x en y bijhoudt waar een sprite staat.",
      en: "You steer a sprite with the arrow keys. You learn how Scratch uses x and y to keep track of where a sprite is."
    },
    box: {
      kind: "leer",
      nl: "<b>x en y.</b> Het speelveld is 480 stappen breed en 360 stappen hoog. Het midden is x 0 en y 0. De x gaat van -240 links tot 240 rechts, en de y van -180 onder tot 180 boven.",
      en: "<b>x and y.</b> The stage is 480 steps wide and 360 steps high. The middle is x 0 and y 0. The x goes from -240 on the left to 240 on the right, and the y from -180 at the bottom to 180 at the top."
    },
    steps: [
      {
        nl: "Begin een nieuw project en kies een sprite die je wilt besturen.",
        en: "Start a new project and choose a sprite you want to steer."
      },
      {
        nl: "Kijk onder het speelveld bij x en y. Sleep de sprite over het speelveld en kijk hoe de getallen veranderen.",
        en: "Look at x and y below the stage. Drag the sprite around the stage and watch the numbers change."
      },
      {
        nl: "Bouw deze twee programma's. Klik in het startblok op het pijltje om de toets te kiezen.",
        en: "Build these two programs. Click the small arrow in the hat block to choose the key.",
        blocks: `when [right arrow v] key pressed
point in direction (90)
move (10) steps

when [left arrow v] key pressed
point in direction (-90)
move (10) steps`
      },
      {
        nl: "Klik één keer op het speelveld en probeer het met de pijltjestoetsen.",
        en: "Click the stage once and try it with the arrow keys."
      },
      {
        nl: "Loopt de sprite op zijn kop naar links? Zet dan dit programma erbij.",
        en: "Is the sprite upside down when it walks left? Then add this program.",
        blocks: `when flag clicked
set rotation style [left-right v]`
      },
      {
        nl: "Maak zelf programma's voor pijltje omhoog en pijltje omlaag. Gebruik <code class=\"sb\">change y by (10)</code> en <code class=\"sb\">change y by (-10)</code>.",
        en: "Make your own programs for the up arrow and the down arrow. Use <code class=\"sb\">change y by (10)</code> and <code class=\"sb\">change y by (-10)</code>."
      }
    ],
    check: [
      { nl: "De sprite gaat alle vier de kanten op.", en: "The sprite goes in all four directions." },
      { nl: "Naar links loopt de sprite niet op zijn kop.", en: "The sprite is not upside down when it goes left." }
    ],
    think: {
      nl: "Wat gebeurt er met x als de sprite naar rechts loopt? En wat gebeurt er met y als hij omhoog gaat?",
      en: "What happens to x when the sprite moves right? And what happens to y when it goes up?"
    },
    learn: {
      nl: "<b>Gebeurtenissen.</b> Een programma kan wachten tot er iets gebeurt, bijvoorbeeld tot je een toets indrukt. Met x en y weet Scratch precies waar een sprite staat.",
      en: "<b>Events.</b> A program can wait until something happens, for example until you press a key. With x and y, Scratch knows exactly where a sprite is."
    },
    extras: [
      {
        nl: "Laat de sprite springen met de spatiebalk.",
        en: "Make the sprite jump with the space bar.",
        blocks: `when [space v] key pressed
repeat (10)
  change y by (10)
end
repeat (10)
  change y by (-10)
end`
      },
      {
        nl: "Teken een doolhof als achtergrond. Klik daarvoor op het speelveld, dan op het tabblad <b>Achtergronden</b>, en teken met de lijnen.",
        en: "Draw a maze as the backdrop. Click the stage, then the <b>Backdrops</b> tab, and draw with lines."
      }
    ]
  },

  {
    title: { nl: "Vang de appel", en: "Catch the apple" },
    concept: { nl: "Als ... dan", en: "If ... then" },
    intro: {
      nl: "Een appel valt uit de lucht en jij vangt hem met een kom. Je leert hoe een programma kijkt of iets waar is en dan pas iets doet.",
      en: "An apple falls from the sky and you catch it with a bowl. You learn how a program checks whether something is true before it does something."
    },
    steps: [
      {
        nl: "Begin een nieuw project. Verwijder de kat en kies de sprites Bowl en Apple.",
        en: "Start a new project. Delete the cat and choose the sprites Bowl and Apple."
      },
      {
        nl: "Klik op de kom en bouw dit programma. Je gebruikt nu geen startblok per toets, maar <code class=\"sb\">forever</code> met <code class=\"sb\">if &lt;&gt; then</code>. Zo beweegt de kom soepel zolang je de toets ingedrukt houdt.",
        en: "Click the bowl and build this program. This time you do not use a hat block for each key, but <code class=\"sb\">forever</code> with <code class=\"sb\">if &lt;&gt; then</code>. That way the bowl moves smoothly as long as you hold the key down.",
        blocks: `when flag clicked
go to x: (0) y: (-140)
forever
  if <key (right arrow v) pressed?> then
    change x by (10)
  end
  if <key (left arrow v) pressed?> then
    change x by (-10)
  end
end`
      },
      {
        nl: "Klik op de appel en bouw dit programma. Met <code class=\"sb\">(pick random (-200) to (200))</code> begint de appel steeds op een andere plek.",
        en: "Click the apple and build this program. With <code class=\"sb\">(pick random (-200) to (200))</code> the apple starts in a different place each time.",
        blocks: `when flag clicked
go to x: (pick random (-200) to (200)) y: (170)
forever
  change y by (-5)
  if <touching (Bowl v)?> then
    go to x: (pick random (-200) to (200)) y: (170)
  end
  if <(y position) < (-170)> then
    go to x: (pick random (-200) to (200)) y: (170)
  end
end`
      },
      {
        nl: "Test je spel. Vang de appel en laat hem ook een keer vallen.",
        en: "Test your game. Catch the apple, and also let it fall once."
      }
    ],
    check: [
      { nl: "De kom beweegt soepel naar links en naar rechts.", en: "The bowl moves smoothly left and right." },
      { nl: "Een gevangen appel begint weer bovenaan, op een andere plek.", en: "A caught apple starts at the top again, in a different place." },
      { nl: "Ook een appel die op de grond valt, begint weer bovenaan.", en: "An apple that hits the ground also starts at the top again." }
    ],
    think: {
      nl: "Bij <code class=\"sb\">if &lt;&gt; then</code> kijkt Scratch of iets waar is. Wat is er waar op het moment dat de appel weer bovenaan begint?",
      en: "With <code class=\"sb\">if &lt;&gt; then</code> Scratch checks whether something is true. What is true at the moment the apple starts at the top again?"
    },
    learn: {
      nl: "<b>Voorwaarden.</b> Met <code class=\"sb\">if &lt;&gt; then</code> doet je programma iets alleen als iets waar is. In het zeshoekige gat komt een vraag waarop het antwoord ja of nee is.",
      en: "<b>Conditions.</b> With <code class=\"sb\">if &lt;&gt; then</code> your program does something only when something is true. The six-sided slot holds a question whose answer is yes or no."
    },
    extras: [
      {
        nl: "Laat de appel sneller vallen door -5 te veranderen in -8.",
        en: "Make the apple fall faster by changing -5 to -8."
      },
      {
        nl: "Laat de appel een geluid maken als hij gevangen wordt.",
        en: "Make the apple play a sound when it is caught."
      }
    ]
  },

  {
    title: { nl: "Punten en tijd", en: "Score and time" },
    concept: { nl: "Variabelen", en: "Variables" },
    intro: {
      nl: "Je spel uit missie 5 krijgt een score en een klok. Je leert hoe een programma een getal onthoudt en verandert.",
      en: "Your game from mission 5 gets a score and a clock. You learn how a program remembers a number and changes it."
    },
    steps: [
      {
        nl: "Open je project van missie 5.",
        en: "Open your project from mission 5."
      },
      {
        nl: "Klik op <b>Variabelen</b> en dan op <b>Maak een variabele</b>. Noem hem punten en kies <b>Voor alle sprites</b>. Maak er op dezelfde manier nog een, met de naam tijd.",
        en: "Click <b>Variables</b> and then <b>Make a Variable</b>. Call it score and choose <b>For all sprites</b>. Make another one the same way, called time."
      },
      {
        nl: "Op het speelveld zie je nu twee vakjes met de waarde. Zet in het programma van de appel de twee nieuwe blokken erbij, op de plek die je hieronder ziet.",
        en: "On the stage you now see two small boxes with the values. Add the two new blocks to the apple's program, in the places you see below.",
        blocks: `when flag clicked
set [{{punten|score}} v] to (0)
go to x: (pick random (-200) to (200)) y: (170)
forever
  change y by (-5)
  if <touching (Bowl v)?> then
    change [{{punten|score}} v] by (1)
    go to x: (pick random (-200) to (200)) y: (170)
  end
  if <(y position) < (-170)> then
    go to x: (pick random (-200) to (200)) y: (170)
  end
end`
      },
      {
        nl: "Klik rechtsonder op <b>Speelveld</b> en bouw daar de klok.",
        en: "Click <b>Stage</b> at the bottom right and build the clock there.",
        blocks: `when flag clicked
set [{{tijd|time}} v] to (30)
repeat until <({{tijd|time}}) = (0)>
  wait (1) seconds
  change [{{tijd|time}} v] by (-1)
end
stop [all v]`
      },
      {
        nl: "Speel je spel. Hoeveel appels vang je in 30 seconden?",
        en: "Play your game. How many apples can you catch in 30 seconds?"
      }
    ],
    check: [
      { nl: "Elke gevangen appel geeft één punt.", en: "Each caught apple gives one point." },
      { nl: "Bij een nieuwe start begint de score weer bij 0.", en: "When you start again, the score goes back to 0." },
      { nl: "Na 30 seconden stopt het spel.", en: "After 30 seconds the game stops." }
    ],
    think: {
      nl: "Waarom staat <code class=\"sb\">set [punten v] to (0)</code> bovenaan, en niet in de herhaling?",
      en: "Why is <code class=\"sb\">set [score v] to (0)</code> at the top, and not inside the loop?"
    },
    learn: {
      nl: "<b>Variabelen.</b> Een variabele is een plek waar je programma een getal of een woord bewaart. Met <code class=\"sb\">set [punten v] to (0)</code> geef je hem een waarde, en met <code class=\"sb\">change [punten v] by (1)</code> maak je hem groter of kleiner.",
      en: "<b>Variables.</b> A variable is a place where your program keeps a number or a word. With <code class=\"sb\">set [score v] to (0)</code> you give it a value, and with <code class=\"sb\">change [score v] by (1)</code> you make it bigger or smaller."
    },
    extras: [
      {
        nl: "Laat de appel sneller vallen naarmate je meer punten hebt. Vervang <code class=\"sb\">change y by (-5)</code> door dit blok.",
        en: "Make the apple fall faster as your score goes up. Replace <code class=\"sb\">change y by (-5)</code> with this block.",
        blocks: `change y by ((-5) - (({{punten|score}}) / (5)))`
      },
      {
        nl: "Laat de kom aan het eind zeggen hoeveel punten je hebt. Gebruik <code class=\"sb\">(join [] [])</code> uit missie 3.",
        en: "Make the bowl say your score at the end. Use <code class=\"sb\">(join [] [])</code> from mission 3."
      },
      {
        nl: "Voeg een sprite toe die je niet mag vangen. Vang je hem toch, dan gaat er een punt af.",
        en: "Add a sprite you must not catch. If you catch it anyway, you lose a point."
      }
    ]
  },

  {
    title: { nl: "Een verhaal met twee sprites", en: "A story with two characters" },
    concept: { nl: "Signalen", en: "Broadcasting" },
    intro: {
      nl: "Twee sprites voeren een gesprek, en daarna verandert de achtergrond. Je leert hoe sprites elkaar een seintje geven.",
      en: "Two sprites have a conversation, and then the backdrop changes. You learn how sprites send each other a signal."
    },
    steps: [
      {
        nl: "Begin een nieuw project. Kies twee sprites en de achtergronden Forest en Castle 1.",
        en: "Start a new project. Choose two sprites and the backdrops Forest and Castle 1."
      },
      {
        nl: "Bouw dit programma bij de eerste sprite. Voor het blok <code class=\"sb\">broadcast (bericht1 v)</code> klik je op het pijltje, kies je <b>Nieuw bericht</b> en typ je de naam van het bericht.",
        en: "Build this program for the first sprite. For the <code class=\"sb\">broadcast (message1 v)</code> block, click the small arrow, choose <b>New message</b> and type the message's name.",
        blocks: `when flag clicked
switch backdrop to (Forest v)
say [{{Hoi! Weet jij de weg naar het kasteel?|Hi! Do you know the way to the castle?}}] for (3) seconds
broadcast ({{jouw beurt|your turn}} v)`
      },
      {
        nl: "Bouw dit programma bij de tweede sprite. Het begint pas als het bericht binnenkomt.",
        en: "Build this program for the second sprite. It only starts when the message arrives.",
        blocks: `when I receive [{{jouw beurt|your turn}} v]
say [{{Ja, loop maar met me mee.|Yes, follow me.}}] for (3) seconds
broadcast ({{naar het kasteel|to the castle}} v)`
      },
      {
        nl: "Klik op <b>Speelveld</b> en bouw daar het laatste programma.",
        en: "Click <b>Stage</b> and build the last program there.",
        blocks: `when I receive [{{naar het kasteel|to the castle}} v]
switch backdrop to (Castle 1 v)`
      },
      {
        nl: "Klik op de vlag en kijk of het verhaal goed loopt.",
        en: "Click the flag and see whether the story runs properly."
      }
    ],
    check: [
      { nl: "De sprites praten om de beurt en niet door elkaar.", en: "The sprites take turns and do not talk at the same time." },
      { nl: "Na het gesprek verandert de achtergrond in het kasteel.", en: "After the conversation the backdrop changes to the castle." },
      { nl: "Na een nieuwe start begint het verhaal weer in het bos.", en: "After a new start the story begins in the forest again." }
    ],
    think: {
      nl: "Zonder signaal moet je met <code class=\"sb\">wait (3) seconds</code> uitrekenen hoe lang de ander praat. Wat gaat er mis als je later de tekst van een sprite langer maakt?",
      en: "Without a signal you have to work out with <code class=\"sb\">wait (3) seconds</code> how long the other one talks. What goes wrong if you later make one sprite's text longer?"
    },
    learn: {
      nl: "<b>Signalen.</b> Met <code class=\"sb\">broadcast (bericht1 v)</code> stuurt een sprite een bericht. Elk programma dat begint met <code class=\"sb\">when I receive [bericht1 v]</code> gaat dan lopen.",
      en: "<b>Broadcasting.</b> With <code class=\"sb\">broadcast (message1 v)</code> a sprite sends a message. Every program that starts with <code class=\"sb\">when I receive [message1 v]</code> then starts running."
    },
    extras: [
      {
        nl: "Laat beide sprites ook reageren op het bericht naar het kasteel, bijvoorbeeld door naar een andere plek te schuiven.",
        en: "Make both sprites react to the castle message as well, for example by gliding to another place."
      },
      {
        nl: "Gebruik <code class=\"sb\">when backdrop switches to [Castle 1 v]</code> om iets te laten gebeuren als de achtergrond verandert.",
        en: "Use <code class=\"sb\">when backdrop switches to [Castle 1 v]</code> to make something happen when the backdrop changes."
      },
      {
        nl: "Maak je verhaal langer, met een derde plek en een derde sprite.",
        en: "Make your story longer, with a third place and a third sprite."
      }
    ]
  },

  {
    title: { nl: "Een quiz", en: "A quiz" },
    concept: { nl: "Als ... dan ... anders", en: "If ... then ... else" },
    intro: {
      nl: "Je maakt een quiz die zegt of een antwoord goed is en aan het eind de score geeft.",
      en: "You make a quiz that says whether an answer is right and gives the score at the end."
    },
    steps: [
      {
        nl: "Begin een nieuw project, kies een sprite als quizmaster en maak een variabele met de naam punten.",
        en: "Start a new project, choose a sprite as the quiz master and make a variable called score."
      },
      {
        nl: "Bouw dit programma. Het blok <code class=\"sb\">if &lt;&gt; then</code> met <b>anders</b> erin vind je bij Besturen.",
        en: "Build this program. The <code class=\"sb\">if &lt;&gt; then</code> block with <b>else</b> in it is in Control.",
        blocks: `when flag clicked
set [{{punten|score}} v] to (0)
ask [{{Hoeveel poten heeft een spin?|How many legs does a spider have?}}] and wait
if <(answer) = (8)> then
  say [{{Goed!|Correct!}}] for (2) seconds
  change [{{punten|score}} v] by (1)
else
  say [{{Helaas, het zijn er 8.|Not quite, the answer is 8.}}] for (2) seconds
end`
      },
      {
        nl: "Zet er een tweede vraag onder. Je kunt de eerste kopiëren door met de rechtermuisknop op <b>vraag</b> te klikken en <b>Kopie maken</b> te kiezen. Verander daarna de vraag en het antwoord.",
        en: "Add a second question below. You can copy the first one by right-clicking <b>ask</b> and choosing <b>Duplicate</b>. Then change the question and the answer.",
        blocks: `ask [{{Wat is de hoofdstad van Frankrijk?|What is the capital of France?}}] and wait
if <(answer) = [{{Parijs|Paris}}]> then
  say [{{Goed!|Correct!}}] for (2) seconds
  change [{{punten|score}} v] by (1)
else
  say [{{Helaas, het is Parijs.|Not quite, it is Paris.}}] for (2) seconds
end`
      },
      {
        nl: "Laat de quizmaster aan het eind de score zeggen.",
        en: "Make the quiz master say the score at the end.",
        blocks: `say (join [{{Je score is |Your score is }}] ({{punten|score}})) for (3) seconds`
      }
    ],
    box: {
      kind: "let-op",
      nl: "Het groene blok met = let niet op hoofdletters. Typt iemand parijs met een kleine letter, dan is het antwoord ook goed. Een extra spatie of een typfout maakt wel verschil.",
      en: "The green block with = ignores capital letters. If someone types paris with a small letter, the answer still counts. An extra space or a typo does make a difference."
    },
    check: [
      { nl: "Een goed antwoord geeft een punt en een fout antwoord niet.", en: "A right answer gives a point and a wrong answer does not." },
      { nl: "Bij een fout antwoord hoor je wat het goede antwoord is.", en: "After a wrong answer you are told the right answer." },
      { nl: "Aan het eind klopt de score.", en: "At the end the score is correct." }
    ],
    think: {
      nl: "Wat is het verschil tussen <code class=\"sb\">if &lt;&gt; then</code> met en zonder <b>anders</b>? Wanneer gebruik je welke?",
      en: "What is the difference between <code class=\"sb\">if &lt;&gt; then</code> with and without <b>else</b>? When do you use which?"
    },
    learn: {
      nl: "<b>Als, dan, anders.</b> Met <b>anders</b> kiest je programma tussen twee wegen. Is het antwoord goed, dan gebeurt het bovenste deel, en anders het onderste.",
      en: "<b>If, then, else.</b> With <b>else</b> your program chooses between two paths. If the answer is right, the top part happens, and otherwise the bottom part."
    },
    extras: [
      {
        nl: "Maak een quiz over iets waar jij veel van weet, met minstens vijf vragen. Zoek de antwoorden na in een boek of op een betrouwbare site, en zet bij het project waar je ze vond.",
        en: "Make a quiz about something you know a lot about, with at least five questions. Check the answers in a book or on a reliable website, and note in the project where you found them."
      },
      {
        nl: "Laat ook het woord acht goed zijn. Gebruik het blok <b>of</b> bij Functies.",
        en: "Accept the word eight as well. Use the <b>or</b> block in Operators.",
        blocks: `if <<(answer) = (8)> or <(answer) = [{{acht|eight}}]>> then
end`
      },
      {
        nl: "Maak bij <b>Mijn blokken</b> een eigen blok voor een vraag, zodat je niet elke vraag opnieuw hoeft te bouwen.",
        en: "Use <b>My Blocks</b> to make your own block for a question, so you do not have to build each question again."
      }
    ]
  },

  {
    title: { nl: "Sterrenregen", en: "Shower of stars" },
    concept: { nl: "Klonen", en: "Clones" },
    intro: {
      nl: "Er vallen tientallen sterren over het scherm, terwijl je maar één ster hebt. Je leert hoe een sprite kopieën van zichzelf maakt.",
      en: "Dozens of stars fall across the screen, while you only have one star sprite. You learn how a sprite makes copies of itself."
    },
    steps: [
      {
        nl: "Begin een nieuw project. Kies de achtergrond Stars en de sprite Star, en verwijder de kat.",
        en: "Start a new project. Choose the backdrop Stars and the sprite Star, and delete the cat."
      },
      {
        nl: "Bouw dit programma bij de ster. De ster zelf verdwijnt en maakt elke halve seconde een kloon.",
        en: "Build this program for the star. The star itself hides and makes a clone every half second.",
        blocks: `when flag clicked
hide
forever
  create clone of (myself v)
  wait (0.5) seconds
end`
      },
      {
        nl: "Bouw bij dezelfde ster een tweede programma. Dit is wat elke kloon doet.",
        en: "Build a second program for the same star. This is what each clone does.",
        blocks: `when I start as a clone
go to x: (pick random (-220) to (220)) y: (180)
show
repeat until <(y position) < (-170)>
  change y by (-4)
  turn right (5) degrees
end
delete this clone`
      },
      {
        nl: "Klik op de vlag en kijk naar de sterren.",
        en: "Click the flag and watch the stars."
      }
    ],
    box: {
      kind: "let-op",
      nl: "Scratch kan hoogstens 300 klonen tegelijk hebben. Daarom ruimt <code class=\"sb\">delete this clone</code> een ster op zodra hij onderaan is.",
      en: "Scratch can have at most 300 clones at the same time. That is why <code class=\"sb\">delete this clone</code> removes a star as soon as it reaches the bottom."
    },
    check: [
      { nl: "Er vallen steeds nieuwe sterren, op verschillende plekken.", en: "New stars keep falling, in different places." },
      { nl: "De sterren verdwijnen als ze onderaan zijn.", en: "The stars disappear when they reach the bottom." }
    ],
    think: {
      nl: "Elke kloon doet hetzelfde programma. Waarom vallen ze toch niet allemaal op dezelfde plek?",
      en: "Every clone runs the same program. So why do they not all fall in the same place?"
    },
    learn: {
      nl: "<b>Klonen.</b> Een kloon is een kopie van een sprite die zelf blokken uitvoert. Het programma onder <code class=\"sb\">when I start as a clone</code> is voor de klonen, en de sprite zelf doet dat niet.",
      en: "<b>Clones.</b> A clone is a copy of a sprite that runs blocks on its own. The program under <code class=\"sb\">when I start as a clone</code> is for the clones, and the sprite itself does not run it."
    },
    extras: [
      {
        nl: "Geef elke kloon een andere grootte. Zet dit blok in het programma van de kloon, boven <code class=\"sb\">show</code>.",
        en: "Give each clone a different size. Put this block in the clone's program, above <code class=\"sb\">show</code>.",
        blocks: `set size to (pick random (30) to (100)) %`
      },
      {
        nl: "Zet de kom uit missie 5 erbij en vang de sterren.",
        en: "Add the bowl from mission 5 and catch the stars."
      },
      {
        nl: "Laat een ster verdwijnen als je erop klikt, met <code class=\"sb\">when this sprite clicked</code>.",
        en: "Make a star disappear when you click it, with <code class=\"sb\">when this sprite clicked</code>."
      }
    ]
  },

  {
    title: { nl: "Je eigen project", en: "Your own project" },
    concept: { nl: "Plannen, testen en verbeteren", en: "Planning, testing and improving" },
    intro: {
      nl: "Je bedenkt zelf een spel of een verhaal en maakt het af. Je gebruikt daarbij wat je in de missies geleerd hebt.",
      en: "You come up with your own game or story and finish it. You use what you learned in the missions."
    },
    steps: [
      {
        nl: "Kies een idee. Weet je nog niets, kijk dan bij de ideeën onderaan.",
        en: "Choose an idea. If you have none yet, look at the ideas at the bottom."
      },
      {
        nl: "Maak eerst een plan op papier. Teken in vakjes wat er op het scherm gebeurt, zoals in een strip, en schrijf erbij welke sprites je nodig hebt.",
        en: "First make a plan on paper. Draw in boxes what happens on the screen, like a comic, and write down which sprites you need."
      },
      {
        nl: "Bedenk wat het kleinste stukje is dat al werkt, en maak dat eerst.",
        en: "Work out the smallest part that already works, and make that first."
      },
      {
        nl: "Test na elk nieuw stukje. Werkt iets niet, kijk dan bij <a href=\"#/help\">Hulp</a>.",
        en: "Test after every new part. If something does not work, look at <a href=\"#/help\">Help</a>."
      },
      {
        nl: "Sla je project geregeld op. Wil je iets groots veranderen, bewaar dan eerst een kopie met een andere naam.",
        en: "Save your project often. Before you change something big, save a copy with a different name first."
      },
      {
        nl: "Laat iemand anders je project proberen zonder dat jij iets uitlegt. Kijk waar diegene vastloopt en verbeter dat.",
        en: "Let someone else try your project without explaining anything. Watch where they get stuck and improve that."
      }
    ],
    check: [
      { nl: "Iemand anders kan mijn project gebruiken zonder dat ik het uitleg.", en: "Someone else can use my project without me explaining it." },
      { nl: "Ik heb na het testen minstens één ding verbeterd.", en: "After testing I improved at least one thing." },
      { nl: "Ik kan vertellen welk deel het lastigst was en hoe ik het opgelost heb.", en: "I can tell which part was hardest and how I solved it." }
    ],
    think: {
      nl: "Wat zou je anders doen als je dit project opnieuw zou beginnen?",
      en: "What would you do differently if you started this project again?"
    },
    learn: {
      nl: "<b>Plannen en verbeteren.</b> Programmeurs maken eerst een klein stuk dat werkt en bouwen dat stap voor stap uit. Testen en verbeteren hoort daar steeds bij.",
      en: "<b>Planning and improving.</b> Programmers first make a small part that works and build on it step by step. Testing and improving are part of every step."
    },
    extrasTitle: { nl: "Ideeën", en: "Ideas" },
    extras: [
      { nl: "Een doolhofspel, waarin je met de pijltjes naar de uitgang loopt zonder de muren te raken.", en: "A maze game, where you use the arrow keys to reach the exit without touching the walls." },
      { nl: "Een quiz over je hobby of over een dier.", en: "A quiz about your hobby or about an animal." },
      { nl: "Een verhaal waarin de speler kiest wat er gebeurt.", en: "A story in which the player chooses what happens." },
      { nl: "Een dierentuin waar elk dier iets over zichzelf vertelt als je erop klikt.", en: "A zoo where each animal tells something about itself when you click it." },
      { nl: "Een muziekinstrument dat bij elke toets een ander geluid maakt.", en: "A musical instrument that plays a different sound for each key." }
    ]
  }
];

const HELP = {
  title: { nl: "Hulp, het werkt niet", en: "Help, it doesn't work" },
  intro: {
    nl: "Loop deze lijst van boven naar beneden door. Vaak vind je het probleem al bij de eerste vragen.",
    en: "Go through this list from top to bottom. You will often find the problem in the first few questions."
  },
  items: [
    {
      nl: "<b>Staat er een startblok bovenaan?</b> Zonder startblok, zoals <code class=\"sb\">when flag clicked</code>, begint een programma niet.",
      en: "<b>Is there a hat block at the top?</b> Without a hat block, such as <code class=\"sb\">when flag clicked</code>, a program does not start."
    },
    {
      nl: "<b>Zitten de blokken vast?</b> Sleep het startblok een stukje opzij. Gaan alle blokken mee, dan zitten ze vast.",
      en: "<b>Are the blocks snapped together?</b> Drag the hat block a little to the side. If all the blocks come along, they are snapped together."
    },
    {
      nl: "<b>Zit het programma bij de goede sprite?</b> Elke sprite heeft zijn eigen blokken. Klik rechtsonder op een sprite om zijn programma's te zien.",
      en: "<b>Is the program on the right sprite?</b> Each sprite has its own blocks. Click a sprite at the bottom right to see its programs."
    },
    {
      nl: "<b>Wat doet één blok?</b> Klik op een blok om te zien wat het doet. Dat kan ook met een blok dat los ligt.",
      en: "<b>What does one block do?</b> Click a block to see what it does. This also works with a loose block."
    },
    {
      nl: "<b>Lees je programma hardop.</b> Ga blok voor blok. Doet de computer wat er staat of wat jij bedoelde?",
      en: "<b>Read your program out loud.</b> Go block by block. Is the computer doing what it says, or what you meant?"
    },
    {
      nl: "<b>Gaat het te snel om te zien?</b> Zet even <code class=\"sb\">wait (1) seconds</code> tussen de blokken.",
      en: "<b>Is it too fast to see?</b> Put a <code class=\"sb\">wait (1) seconds</code> between the blocks for a while."
    },
    {
      nl: "<b>Vergelijk met de missie.</b> Kijk vooral naar getallen met een min ervoor en naar de namen van sprites en berichten.",
      en: "<b>Compare with the mission.</b> Look especially at numbers with a minus in front and at the names of sprites and messages."
    },
    {
      nl: "<b>Iets per ongeluk weggehaald?</b> Druk op Ctrl en Z om de laatste stap in het codegebied terug te draaien.",
      en: "<b>Removed something by accident?</b> Press Ctrl and Z to undo the last step in the code area."
    },
    {
      nl: "<b>Vraag het aan een ander kind, en daarna aan je begeleider.</b> Vertel wat je verwacht en wat er echt gebeurt.",
      en: "<b>Ask another child, and then your teacher.</b> Say what you expect and what really happens."
    }
  ],
  scratchTitle: { nl: "In Scratch", en: "In Scratch" },
  pyTitle: { nl: "In Python", en: "In Python" },
  pyIntro: {
    nl: "Python laat bij een fout een melding zien. Lees vooral de onderste regel. Daar staat wat voor fout het is, en erboven staat op welke regel Python vastliep.",
    en: "When something is wrong, Python shows an error message. Read the bottom line first. It says what kind of error it is, and above it you see the line where Python got stuck."
  },
  pyItems: [
    {
      nl: "<b>SyntaxError.</b> Python begrijpt de regel niet. Kijk op de regel die Python noemt en op de regel erboven. Vaak mist er een haakje of een aanhalingsteken, of de dubbele punt aan het eind van een regel met if, for, while of def.",
      en: "<b>SyntaxError.</b> Python does not understand the line. Look at the line Python names and at the line above it. Often a bracket or a quotation mark is missing, or the colon at the end of a line with if, for, while or def."
    },
    {
      nl: "<b>IndentationError.</b> De spaties aan het begin van een regel kloppen niet. Regels die bij dezelfde herhaling of keuze horen, staan precies even ver naar rechts, meestal vier spaties.",
      en: "<b>IndentationError.</b> The spaces at the start of a line are wrong. Lines that belong to the same loop or choice are indented by exactly the same amount, usually four spaces."
    },
    {
      nl: "<b>NameError.</b> Python kent een naam niet. Kijk of je de naam precies zo schreef als de eerste keer, met dezelfde hoofdletters, en of tekst tussen aanhalingstekens staat.",
      en: "<b>NameError.</b> Python does not know a name. Check that you wrote the name exactly as the first time, with the same capital letters, and that text is between quotation marks."
    },
    {
      nl: "<b>ValueError.</b> Je typte een woord waar Python een getal verwachtte, bijvoorbeeld bij <code class=\"py\">int(input())</code>. Start opnieuw en typ een getal.",
      en: "<b>ValueError.</b> You typed a word where Python expected a number, for example with <code class=\"py\">int(input())</code>. Run it again and type a number."
    },
    {
      nl: "<b>De schildpad reageert niet op de toetsen.</b> Klik eerst één keer in het venster of op het tekenveld van de schildpad.",
      en: "<b>The turtle does not respond to the keys.</b> Click once in the turtle's window or drawing area first."
    },
    {
      nl: "<b>Het programma stopt niet.</b> Klik op de rode stopknop in Thonny of op Stop in de editor op deze site. Kijk daarna of de voorwaarde bij <code class=\"py\">while</code> ooit onwaar kan worden.",
      en: "<b>The program does not stop.</b> Click the red stop button in Thonny or Stop in the editor on this site. Then check whether the condition after <code class=\"py\">while</code> can ever become false."
    }
  ]
};

const TEACHERS = {
  title: { nl: "Voor begeleiders", en: "For teachers" },
  intro: {
    nl: "Deze site is een leerlijn voor kinderen vanaf ongeveer tien jaar, van werken zonder computer via Scratch, de micro:bit en Hedy naar Python. Het doel is dat kinderen begrijpen wat een computer is en hoe hij werkt, zodat ze de techniek zelf en creatief kunnen gebruiken zonder afhankelijk te zijn van één aanbieder. Naast de missies zijn er gesprekken over de techniek zelf. Elk kind werkt in eigen tempo, en er is geen vaste tijd per missie.",
    en: "This site is a learning path for children aged about ten and up, from working without a computer through Scratch, the micro:bit and Hedy to Python. The aim is that children understand what a computer is and how it works, so they can use technology creatively and independently, without depending on one provider. Besides the missions there are conversations about technology itself. Each child works at their own pace, and there is no set time per mission."
  },
  tableTitle: { nl: "Wat er in elke Scratch-missie nieuw is", en: "What is new in each Scratch mission" },
  toolsTitle: { nl: "Het gereedschap in de leerlijn", en: "The tools in the learning path" },
  toolsIntro: {
    nl: "Bij de keuze van het gereedschap telt dat kinderen niet afhankelijk worden van één bedrijf. Alles is gratis, en alles behalve de online editors werkt ook zonder internet.",
    en: "In choosing the tools, what counts is that children do not come to depend on one company. Everything is free, and everything except the online editors also works without internet."
  },
  toolsHead: {
    nl: ["Stap", "Gereedschap", "Open source", "Account nodig", "Zonder internet", "Op een Chromebook"],
    en: ["Step", "Tool", "Open source", "Account needed", "Without internet", "On a Chromebook"]
  },
  toolsRows: {
    nl: [
      ["1", "Kaartjes en papier, met ideeën van csunplugged.org", "", "nee", "ja", ""],
      ["2", "Scratch (scratch.mit.edu)", "ja", "nee, alleen om online op te slaan", "met de Scratch-app, of op Linux met TurboWarp", "ja"],
      ["3", "MakeCode voor de micro:bit (makecode.microbit.org)", "ja", "nee", "nee", "ja"],
      ["4", "Hedy (hedy.org)", "ja", "nee, alleen voor een klas", "nee", "ja"],
      ["5", "Thonny (thonny.org)", "ja", "nee", "ja", "meestal niet"],
      ["5", "De Python-editor op deze site, met Skulpt", "ja", "nee", "nee", "ja"]
    ],
    en: [
      ["1", "Cards and paper, with ideas from csunplugged.org", "", "no", "yes", ""],
      ["2", "Scratch (scratch.mit.edu)", "yes", "no, only to save online", "with the Scratch app, or TurboWarp on Linux", "yes"],
      ["3", "MakeCode for the micro:bit (makecode.microbit.org)", "yes", "no", "no", "yes"],
      ["4", "Hedy (hedy.org)", "yes", "no, only for a class", "no", "yes"],
      ["5", "Thonny (thonny.org)", "yes", "no", "yes", "usually not"],
      ["5", "The Python editor on this site, using Skulpt", "yes", "no", "no", "yes"]
    ]
  },
  tableHead: { nl: ["Missie", "Begrip", "Nieuwe blokken"], en: ["Mission", "Concept", "New blocks"] },
  newBlocks: [
    "move (10) steps",
    "when flag clicked\ngo to x: (0) y: (0)\nsay [ ] for (2) seconds\nwait (1) seconds",
    "repeat (10)\nend\nforever\nend\nnext costume",
    "ask [ ] and wait\n(answer)\n(join [ ] [ ])",
    "when [space v] key pressed\npoint in direction (90)\nchange y by (10)",
    "if <> then\nend\n<key (space v) pressed?>\n<touching ( v)?>\n(pick random (1) to (10))",
    "set [ v] to (0)\nchange [ v] by (1)\nrepeat until <>\nend",
    "broadcast ( v)\nwhen I receive [ v]\nswitch backdrop to ( v)",
    "if <> then\nelse\nend\n<[ ] = [ ]>",
    "create clone of (myself v)\nwhen I start as a clone\ndelete this clone",
    ""
  ],
  sections: [
    {
      title: { nl: "Zo kun je de site gebruiken", en: "How to use the site" },
      list: {
        nl: [
          "Een kind werkt alleen of met een ander kind, met de site en Scratch naast elkaar op het scherm of op twee schermen.",
          "Er is geen planning per week. Een kind dat sneller gaat, doet de extra uitdagingen of begint eerder aan een eigen project.",
          "Het afvinken van een missie is een goed moment om even te komen kijken. Laat het kind het programma zien en stel de denkvraag van die missie.",
          "Vraag bij het kijken eerder wat een blok doet en wat er gebeurt als je een getal verandert, dan of het goed is.",
          "De site onthoudt welke missies af zijn in de browser van het apparaat. Er gaat niets naar een server, en op een ander apparaat of in een andere browser begint het kind weer zonder vinkjes."
        ],
        en: [
          "A child works alone or with another child, with the site and Scratch side by side on one screen or on two screens.",
          "There is no weekly schedule. A child who goes faster does the extra challenges or starts their own project sooner.",
          "Ticking off a mission is a good moment to come and look. Let the child show the program and ask the question from Think about it.",
          "When you look, ask what a block does and what happens when you change a number, rather than whether it is right.",
          "The site remembers which missions are done in the browser on that device. Nothing is sent to a server, and on another device or browser the child starts without ticks."
        ]
      }
    },
    {
      title: { nl: "Accounts en delen", en: "Accounts and sharing" },
      list: {
        nl: [
          "Kinderen kunnen zonder account werken. Ze slaan hun project dan op de computer op als .sb3-bestand.",
          "Wil je dat kinderen online opslaan, vraag dan een gratis leerkrachtaccount aan via scratch.mit.edu/educators. Daarmee maak je accounts voor een klas zonder e-mailadressen van kinderen, en verzamel je hun projecten in een klassenstudio.",
          "Met je eigen account kun je een studio maken met je uitwerkingen van de missies, zodat kinderen die kunnen bekijken en remixen.",
          "Spreek af dat een kind pas op Delen klikt als jij of een ouder het goed vindt. Een gedeeld project kan iedereen op internet zien."
        ],
        en: [
          "Children can work without an account. They then save their project to the computer as an .sb3 file.",
          "If you want children to save online, apply for a free teacher account at scratch.mit.edu/educators. With it you can make accounts for a class without children's email addresses, and collect their projects in a class studio.",
          "With your own account you can make a studio with your worked examples of the missions, so children can look at them and remix them.",
          "Agree that a child only clicks Share when you or a parent says it is fine. Anyone on the internet can see a shared project."
        ]
      }
    },
    {
      title: { nl: "De leerlijn gebruiken", en: "Using the learning path" },
      list: {
        nl: [
          "De stappen volgen elkaar op, maar zijn geen strak schema. Een kind kan met de micro:bit beginnen naast de laatste Scratch-missies, en stap 1 kan ook tussendoor.",
          "Bij elke stap staat wanneer een kind klaar is voor de volgende. Dat is een moment om samen te kijken, geen toets.",
          "De Python-missies maken projecten uit Scratch opnieuw en laten de Scratch-blokken ernaast zien. Zo wordt de verbinding tussen blokken en tekst zichtbaar gemaakt, want die overstap gaat niet vanzelf.",
          "De gesprekken over de techniek gaan over waarde en betekenis, en zijn daarom bedoeld als gesprek en niet als schrijfopdracht. Bij elk gesprek staat bij welke stap het goed past en een toelichting voor de begeleider."
        ],
        en: [
          "The steps follow each other, but they are not a fixed schedule. A child can start with the micro:bit alongside the last Scratch missions, and step 1 can also be done in between.",
          "Each step says when a child is ready for the next one. That is a moment to look together, not a test.",
          "The Python missions remake projects from Scratch and show the Scratch blocks alongside. This makes the link between blocks and text visible, because that transition does not happen by itself.",
          "The conversations about technology are about values and meaning, so they are meant as conversations and not as writing tasks. Each one says which step it fits and has a note for the teacher."
        ]
      }
    },
    {
      title: { nl: "Klopt het?", en: "Is it accurate?" },
      list: {
        nl: [
          "In Python-missie 3 is de slimste aanpak steeds het midden te raden van wat nog kan. Dan heb je voor een getal van 1 tot 100 hoogstens zeven beurten nodig, omdat 2 tot de macht 7 is 128.",
          "Bij de ster in Python-missie 2 draait de schildpad vijf keer 144 graden, samen 720 graden, dus twee keer rond.",
          "Python maakt bij vergelijken verschil tussen hoofdletters en kleine letters, en Scratch niet. Python-missie 4 laat dat zien.",
          "De Python-editor op deze site gebruikt Skulpt, dat Python in de browser uitvoert. Het kan het meeste uit de missies, maar is niet helemaal gelijk aan Python. Werkt iets in Thonny wel en hier niet, dan ligt het meestal aan Skulpt.",
          "Het speelveld is 480 bij 360 stappen, met x van -240 tot 240 en y van -180 tot 180. Een sprite kan iets buiten die rand komen, maar Scratch houdt altijd een stukje van de sprite in beeld.",
          "Scratch kan hoogstens 300 klonen tegelijk hebben. Daarboven maakt het blok geen nieuwe kloon meer.",
          "Het blok met = let niet op hoofdletters. In missie 8 telt parijs dus ook als goed antwoord.",
          "In <code class=\"sb\">(answer)</code> staat alleen het laatste antwoord. Wie een antwoord wil bewaren, zet het in een variabele.",
          "Met <code class=\"sb\">when [space v] key pressed</code> beweegt een sprite schokkerig als je de toets ingedrukt houdt, door de vertraging van het toetsenbord. Daarom gebruikt missie 5 <code class=\"sb\">forever</code> met <code class=\"sb\">&lt;key (space v) pressed?&gt;</code>."
        ],
        en: [
          "In Python mission 3 the smartest approach is always to guess the middle of what is still possible. Then a number from 1 to 100 takes at most seven tries, because 2 to the power of 7 is 128.",
          "For the star in Python mission 2 the turtle turns 144 degrees five times, 720 degrees in all, so twice round.",
          "When comparing, Python treats capital and small letters as different, and Scratch does not. Python mission 4 shows this.",
          "The Python editor on this site uses Skulpt, which runs Python in the browser. It handles most of what the missions need, but it is not exactly the same as Python. If something works in Thonny but not here, Skulpt is usually the reason.",
          "The stage is 480 by 360 steps, with x from -240 to 240 and y from -180 to 180. A sprite can go a little beyond that edge, but Scratch always keeps part of the sprite in view.",
          "Scratch can have at most 300 clones at once. Beyond that, the block does not make a new clone.",
          "The = block ignores capital letters. In mission 8, paris also counts as a right answer.",
          "<code class=\"sb\">(answer)</code> only holds the last answer. To keep an answer, put it in a variable.",
          "With <code class=\"sb\">when [space v] key pressed</code> a sprite moves jerkily when you hold the key down, because of the keyboard's repeat delay. That is why mission 5 uses <code class=\"sb\">forever</code> with <code class=\"sb\">&lt;key (space v) pressed?&gt;</code>."
        ]
      }
    },
    {
      title: { nl: "Over de blokken op deze site", en: "About the blocks on this site" },
      list: {
        nl: [
          "De blokken worden getekend met scratchblocks en staan in de taal die je bovenaan kiest. Kies je EN, dan zie je de Engelse namen uit Scratch.",
          "De namen van sprites, achtergronden en geluiden, zoals Bowl en Dance Around, staan zoals ze in de Engelse bibliotheek van Scratch heten. Zoek in de bibliotheek met het zoekvak als een kind een naam niet vindt."
        ],
        en: [
          "The blocks are drawn with scratchblocks and appear in the language you choose at the top. Choose NL to see the Dutch names from Scratch.",
          "Sprites, backdrops and sounds, such as Bowl and Dance Around, are named as they are in the Scratch library. Use the search box in the library if a child cannot find a name."
        ]
      }
    }
  ]
};
