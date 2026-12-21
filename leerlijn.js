// De leerlijn van Scratch naar Python: de stappen, de Python-missies en de gesprekken over de techniek.
// In code staat {{nederlands|engels}} voor tekst of namen die per taal verschillen.

const LEERLIJN = {
  title: { nl: "De leerlijn van Scratch naar Python", en: "The learning path from Scratch to Python" },
  intro: {
    nl: "Op deze site leer je meer dan alleen Scratch. Stap voor stap ontdek je wat een computer is en hoe hij werkt, tot je zelf programma's schrijft in Python. Het doel is dat je de techniek begrijpt en zelf kunt gebruiken, zonder dat je afhankelijk bent van één bedrijf of één programma.",
    en: "On this site you learn more than Scratch. Step by step you find out what a computer is and how it works, until you write your own programs in Python. The aim is that you understand technology and can use it yourself, without depending on one company or one program."
  },
  stepsTitle: { nl: "De stappen", en: "The steps" },
  alongTitle: { nl: "Bij elke stap", en: "Alongside every step" },
  alongText: {
    nl: "Naast het programmeren praat je over de techniek zelf. Wie maakt de apparaten die we gebruiken, waarom willen bedrijven je gegevens, en hoe houd je zelf de baas over wat van jou is?",
    en: "Besides programming, you talk about technology itself. Who makes the devices we use, why do companies want your data, and how do you stay in charge of what is yours?"
  },
  step: { nl: "Stap", en: "Step" },
  whatLearn: { nl: "Wat leer je hier?", en: "What do you learn here?" },
  activities: { nl: "Wat ga je doen?", en: "What will you do?" },
  tools: { nl: "Wat heb je nodig?", en: "What do you need?" },
  ready: { nl: "Klaar voor de volgende stap?", en: "Ready for the next step?" },
  readyNote: { nl: "Je bent klaar voor de volgende stap als je dit kunt.", en: "You are ready for the next step when you can do this." },
  toMissions: { nl: "Naar de missies", en: "To the missions" },
  nextStep: { nl: "Volgende stap", en: "Next step" },
  prevStep: { nl: "Vorige stap", en: "Previous step" },
  backPath: { nl: "De leerlijn", en: "The learning path" }
};

const STAGES = [
  {
    id: "zonder",
    title: { nl: "Zonder computer", en: "Without a computer" },
    short: { nl: "Ontdek wat een computer eigenlijk doet", en: "Find out what a computer actually does" },
    intro: {
      nl: "Voordat je een computer programmeert, is het goed om te weten wat hij eigenlijk doet. Dat kun je ontdekken met kaartjes en met elkaar, zonder scherm.",
      en: "Before you program a computer, it helps to know what it actually does. You can find out with cards and with each other, without a screen."
    },
    learn: {
      nl: "Een computer bewaart alles als getallen, ook letters, foto's en muziek. Hij doet precies wat er staat, stap voor stap, en heel snel.",
      en: "A computer stores everything as numbers, including letters, photos and music. It does exactly what it is told, step by step, and very fast."
    },
    activities: [
      {
        nl: "<b>Tellen met nullen en enen.</b> Maak vijf kaarten met 16, 8, 4, 2 en 1 stippen en leg ze in die volgorde neer. Een kaart met de stippen naar boven is een 1, en een omgedraaide kaart is een 0. Probeer het getal 13 te maken. Je krijgt 01101, want 8 + 4 + 1 is 13. Zo bewaart een computer alle getallen.",
        en: "<b>Counting with zeros and ones.</b> Make five cards with 16, 8, 4, 2 and 1 dots and lay them down in that order. A card with the dots facing up is a 1, and a card turned over is a 0. Try to make the number 13. You get 01101, because 8 + 4 + 1 is 13. That is how a computer stores every number."
      },
      {
        nl: "<b>Letters als getallen.</b> Een computer bewaart ook elke letter als een getal. In de code die bijna alle computers gebruiken, is A het getal 65 en a het getal 97. Schrijf een geheime boodschap met A = 1, B = 2 enzovoort, en laat een ander kind hem ontcijferen.",
        en: "<b>Letters as numbers.</b> A computer also stores every letter as a number. In the code almost all computers use, A is the number 65 and a is the number 97. Write a secret message with A = 1, B = 2 and so on, and let another child decode it."
      },
      {
        nl: "<b>Sorteren zonder te kijken.</b> Sorteer zes dichte bakjes van licht naar zwaar met een weegschaal met twee schalen. Je mag steeds maar twee bakjes tegelijk wegen. Tel hoe vaak je moest wegen, en kijk of het met een andere aanpak minder vaak kan. Zo sorteert een computer ook, door steeds twee dingen te vergelijken.",
        en: "<b>Sorting without looking.</b> Sort six closed pots from light to heavy with a balance scale. You may only weigh two pots at a time. Count how often you had to weigh, and see if another approach needs fewer weighings. A computer sorts the same way, by comparing two things at a time."
      },
      {
        nl: "<b>Een bericht in pakketjes.</b> Knip een zin in stukjes en zet op elk stukje een nummer en de naam van de ontvanger. Laat de stukjes langs verschillende kinderen naar de ontvanger gaan, die ze weer op volgorde legt. Zo gaat een bericht over het internet.",
        en: "<b>A message in packets.</b> Cut a sentence into pieces and write a number and the receiver's name on each piece. Pass the pieces along different children to the receiver, who puts them back in order. That is how a message travels across the internet."
      }
    ],
    tools: [
      {
        nl: "Papier, karton en een schaar. Voor het sorteren een weegschaal met twee schalen en zes bakjes met verschillende gewichten.",
        en: "Paper, card and scissors. For sorting, a balance scale and six pots with different weights."
      },
      {
        nl: "Meer activiteiten staan op csunplugged.org, gratis en in het Engels.",
        en: "More activities are on csunplugged.org, free of charge."
      }
    ],
    ready: [
      { nl: "Ik kan uitleggen dat een computer alles als getallen bewaart.", en: "I can explain that a computer stores everything as numbers." },
      { nl: "Ik weet dat een computer precies doet wat er staat, stap voor stap.", en: "I know that a computer does exactly what it is told, step by step." }
    ]
  },
  {
    id: "scratch",
    title: { nl: "Scratch", en: "Scratch" },
    short: { nl: "Programmeren met blokken", en: "Programming with blocks" },
    intro: {
      nl: "In Scratch klik je blokken aan elkaar en maak je je eigen spellen en verhalen. Je leert de belangrijkste ideeën van programmeren, zonder dat je typfouten kunt maken.",
      en: "In Scratch you snap blocks together and make your own games and stories. You learn the main ideas of programming, without being able to make typing mistakes."
    },
    learn: {
      nl: "Volgorde, herhalen, keuzes maken met als en anders, variabelen, signalen tussen sprites en klonen.",
      en: "Sequence, loops, choices with if and else, variables, broadcasting between sprites and clones."
    },
    missions: "m",
    tools: [
      {
        nl: "Een computer of Chromebook met internet, en scratch.mit.edu. Een account is niet nodig. Zonder internet werk je met de Scratch-app, of op Linux met TurboWarp (turbowarp.org).",
        en: "A computer or Chromebook with internet, and scratch.mit.edu. You do not need an account. Without internet, use the Scratch app, or TurboWarp on Linux (turbowarp.org)."
      }
    ],
    ready: [
      { nl: "Ik heb missie 0 tot en met 9 af en een eigen project gemaakt.", en: "I have finished missions 0 to 9 and made a project of my own." },
      { nl: "Ik kan in mijn eigen woorden uitleggen wat een herhaling, een keuze en een variabele zijn.", en: "I can explain in my own words what a loop, a choice and a variable are." }
    ]
  },
  {
    id: "microbit",
    title: { nl: "De micro:bit", en: "The micro:bit" },
    short: { nl: "Code die iets in de echte wereld doet", en: "Code that does something in the real world" },
    intro: {
      nl: "De micro:bit is een klein bordje met 25 lampjes, twee knoppen en sensoren, bijvoorbeeld om beweging te meten. Je programmeert het met blokken die op Scratch lijken, en later met Python. Zo zie je dat code ook iets buiten het scherm laat gebeuren.",
      en: "The micro:bit is a small board with 25 lights, two buttons and sensors, for example to measure movement. You program it with blocks that look like Scratch, and later with Python. You see that code can also make something happen outside the screen."
    },
    learn: {
      nl: "Een computer zit niet alleen in een laptop, maar ook in een wasmachine of een auto. Zo'n computer krijgt informatie van sensoren en stuurt lampjes of motoren aan.",
      en: "Computers are not only in laptops, but also in washing machines and cars. Such a computer gets information from sensors and controls lights or motors."
    },
    activities: [
      { nl: "<b>Een naambordje</b> dat je naam over de lampjes laat lopen als je op knop A drukt.", en: "<b>A name badge</b> that scrolls your name across the lights when you press button A." },
      { nl: "<b>Een dobbelsteen</b> die een getal van 1 tot 6 laat zien als je de micro:bit schudt.", en: "<b>A dice</b> that shows a number from 1 to 6 when you shake the micro:bit." },
      { nl: "<b>Een stappenteller</b> die bij elke stap één optelt. Gebruik een variabele, zoals in missie 6.", en: "<b>A step counter</b> that adds one for every step. Use a variable, as in mission 6." }
    ],
    tools: [
      {
        nl: "MakeCode op makecode.microbit.org, in de browser en zonder account. Op het scherm staat een micro:bit die je programma uitvoert, dus je kunt ook zonder bordje beginnen.",
        en: "MakeCode at makecode.microbit.org, in the browser and without an account. A micro:bit on the screen runs your program, so you can start without a board."
      },
      {
        nl: "Een echte micro:bit met een USB-kabel en een batterijhouder, als je hem buiten de computer wilt gebruiken.",
        en: "A real micro:bit with a USB cable and a battery holder, if you want to use it away from the computer."
      },
      {
        nl: "Na stap 5 kun je de micro:bit ook in Python programmeren, op python.microbit.org.",
        en: "After step 5 you can also program the micro:bit in Python, at python.microbit.org."
      }
    ],
    ready: [
      { nl: "Ik heb een programma gemaakt dat een knop of een sensor gebruikt.", en: "I have made a program that uses a button or a sensor." },
      { nl: "Ik kan uitleggen waar in mijn huis computers zitten die je niet meteen ziet.", en: "I can explain where in my house there are computers you do not notice at first." }
    ]
  },
  {
    id: "hedy",
    title: { nl: "Hedy", en: "Hedy" },
    short: { nl: "Van blokken naar tekst, in kleine stappen", en: "From blocks to text, in small steps" },
    intro: {
      nl: "Hedy is een programmeertaal die in kleine stappen naar Python toe groeit. In het eerste niveau typ je bijna gewone zinnen, en elk niveau voegt een nieuwe regel toe, tot je echte Python schrijft. Je kunt Hedy in het Nederlands gebruiken.",
      en: "Hedy is a programming language that grows towards Python in small steps. In the first level you type almost ordinary sentences, and each level adds a new rule, until you write real Python. Hedy is available in many languages."
    },
    learn: {
      nl: "Je leert programmeren in tekst. Je leert ook foutmeldingen lezen, want in tekst kun je typfouten maken en in blokken niet.",
      en: "You learn to program in text. You also learn to read error messages, because in text you can make typing mistakes and in blocks you cannot."
    },
    activities: [
      {
        nl: "Werk de niveaus in volgorde door. Gaan de opdrachten van een niveau makkelijk, ga dan door naar het volgende niveau.",
        en: "Work through the levels in order. If the exercises of a level are easy, move on to the next level."
      },
      {
        nl: "Maak bij elk niveau ook iets van jezelf, bijvoorbeeld een verhaal of een spel dat je al in Scratch maakte.",
        en: "At each level, also make something of your own, for example a story or a game you already made in Scratch."
      }
    ],
    tools: [
      {
        nl: "hedy.org, gratis en open source, in de browser. Zet de taal rechtsboven op Nederlands. Een account is alleen nodig als je begeleider een klas aanmaakt.",
        en: "hedy.org, free and open source, in the browser. You only need an account if your teacher sets up a class."
      }
    ],
    ready: [
      { nl: "Ik schrijf zelf een kort programma in tekst met een vraag, een keuze en een herhaling.", en: "I can write a short program in text with a question, a choice and a loop." },
      { nl: "Ik vind mijn eigen typfouten met behulp van de foutmelding.", en: "I can find my own typing mistakes with the help of the error message." }
    ]
  },
  {
    id: "python",
    title: { nl: "Python", en: "Python" },
    short: { nl: "Een echte programmeertaal", en: "A real programming language" },
    intro: {
      nl: "Python is een programmeertaal die overal ter wereld gebruikt wordt, van wetenschap tot websites. Het is gratis, open source en werkt op bijna elke computer. In de Python-missies maak je dingen die je in Scratch al maakte opnieuw, zodat je ziet hoe hetzelfde idee er in tekst uitziet.",
      en: "Python is a programming language used all over the world, from science to websites. It is free, open source and runs on almost any computer. In the Python missions you remake things you already made in Scratch, so you see what the same idea looks like in text."
    },
    learn: {
      nl: "Je schrijft programma's die je als eigen bestand bewaart en die op elke computer met Python werken. Je leert nieuwe dingen, zoals lijsten en functies.",
      en: "You write programs that you keep as your own file and that run on any computer with Python. You learn new things, such as lists and functions."
    },
    missions: "p",
    tools: [
      {
        nl: "Het liefst <b>Thonny</b> op een laptop. Je downloadt het gratis van thonny.org, en het werkt zonder account en zonder internet. Op een Chromebook van school lukt dat meestal niet.",
        en: "Preferably <b>Thonny</b> on a laptop. You download it free from thonny.org, and it works without an account and without internet. On a school Chromebook this is usually not possible."
      },
      {
        nl: "Kan dat niet, gebruik dan de <a href=\"#/editor\">Python-editor op deze site</a>. Die werkt in de browser, ook op een Chromebook, zonder account. Je programma blijft in je eigen browser en je kunt het als bestand bewaren.",
        en: "If that is not possible, use the <a href=\"#/editor\">Python editor on this site</a>. It works in the browser, also on a Chromebook, without an account. Your program stays in your own browser and you can save it as a file."
      }
    ],
    ready: [
      { nl: "Ik heb de Python-missies af en een eigen project in Python gemaakt.", en: "I have finished the Python missions and made a project of my own in Python." },
      { nl: "Ik kan een fout in mijn programma zelf opzoeken en verbeteren.", en: "I can find and fix a mistake in my program myself." }
    ],
    after: {
      nl: "<b>En daarna?</b> Programmeer de micro:bit in Python, maak een groter project of zoek een club in de buurt waar kinderen samen programmeren. Wat je nu kunt, werkt ook in andere programmeertalen, want de ideeën zijn overal hetzelfde.",
      en: "<b>And after that?</b> Program the micro:bit in Python, make a bigger project or find a club nearby where children program together. What you can do now also works in other programming languages, because the ideas are the same everywhere."
    }
  }
];

const PY_UI = {
  python: { nl: "Python-missie", en: "Python mission" },
  allPython: { nl: "Alle Python-missies", en: "All Python missions" },
  pyTitle: { nl: "Python-missies", en: "Python missions" },
  pyIntro: {
    nl: "In deze missies maak je dingen die je in Scratch al maakte opnieuw in Python. Bij elke missie zie je hoe hetzelfde er in Scratch uitzag. Typ de code zelf over en kopieer hem niet, want van het typen leer je hoe Python eruitziet.",
    en: "In these missions you remake things you already made in Scratch, now in Python. Each mission shows what the same thing looked like in Scratch. Type the code yourself instead of copying it, because typing teaches you what Python looks like."
  },
  inScratch: { nl: "Zo deed je het in Scratch", en: "This is how you did it in Scratch" },
  progress: { nl: "{n} van de {total} Python-missies af", en: "{n} of {total} Python missions done" }
};

const PY_MISSIONS = [
  {
    title: { nl: "Python openen", en: "Opening Python" },
    concept: { nl: "Tekst in plaats van blokken", en: "Text instead of blocks" },
    intro: {
      nl: "Je schrijft je eerste programma in tekst, en je bewaart het als een bestand dat van jou is.",
      en: "You write your first program in text, and you save it as a file that belongs to you."
    },
    steps: [
      {
        nl: "Kies waar je werkt. Op een laptop gebruik je Thonny, dat je gratis downloadt van thonny.org. Op een Chromebook gebruik je de <a href=\"#/editor\">Python-editor op deze site</a>.",
        en: "Choose where you work. On a laptop, use Thonny, which you download free from thonny.org. On a Chromebook, use the <a href=\"#/editor\">Python editor on this site</a>."
      },
      {
        nl: "Bekijk het scherm. In Thonny typ je je programma bovenaan, en onderaan zie je wat het doet. In de editor op deze site typ je links en zie je rechts wat er gebeurt.",
        en: "Look at the screen. In Thonny you type your program at the top, and at the bottom you see what it does. In the editor on this site you type on the left and see what happens on the right."
      },
      {
        nl: "Typ deze twee regels over. Let op de haakjes en de aanhalingstekens.",
        en: "Type these two lines. Watch the brackets and the quotation marks.",
        code: `print("{{Hallo!|Hello!}}")
print("{{Ik ben een programma in Python.|I am a program in Python.}}")`,
        blocks: `say [{{Hallo!|Hello!}}] for (2) seconds
say [{{Ik ben een programma in Scratch.|I am a program in Scratch.}}] for (2) seconds`
      },
      {
        nl: "Start je programma. In Thonny klik je op de groene knop met het driehoekje, en in de editor op deze site op Start. Je ziet je twee zinnen verschijnen.",
        en: "Run your program. In Thonny, click the green button with the triangle, and in the editor on this site click Run. You see your two sentences appear."
      },
      {
        nl: "Haal in één regel het laatste aanhalingsteken weg en start opnieuw. Python geeft een foutmelding. Lees vooral de onderste regel ervan. Zet het teken daarna terug en start nog een keer.",
        en: "Remove the last quotation mark from one line and run it again. Python shows an error message. Read the bottom line of it in particular. Then put the mark back and run it once more."
      },
      {
        nl: "Bewaar je programma met Ctrl en S. In Thonny kies je zelf een map, bijvoorbeeld een map Python bij je documenten, en noem je het bestand hallo.py. In de editor op deze site klik je op Bewaar als bestand.",
        en: "Save your program with Ctrl and S. In Thonny you choose a folder yourself, for example a Python folder in your documents, and call the file hello.py. In the editor on this site, click Save as file."
      }
    ],
    box: {
      kind: "leer",
      nl: "<b>Je bestand is van jou.</b> Een bestand dat op .py eindigt, is gewone tekst op jouw computer. Je kunt het openen met elk programma dat tekst leest, en het werkt ook als de site waar je Python leerde ooit verdwijnt.",
      en: "<b>Your file belongs to you.</b> A file ending in .py is plain text on your computer. You can open it with any program that reads text, and it still works if the site where you learned Python ever disappears."
    },
    check: [
      { nl: "Mijn programma laat twee zinnen zien.", en: "My program shows two sentences." },
      { nl: "Ik heb een foutmelding gezien en de fout zelf verbeterd.", en: "I have seen an error message and fixed the mistake myself." },
      { nl: "Mijn programma is bewaard en ik weet waar het staat.", en: "My program is saved and I know where it is." }
    ],
    think: {
      nl: "In Scratch kon je geen typfout maken, en in Python wel. Wat is dan het voordeel van programmeren in tekst?",
      en: "In Scratch you could not make a typing mistake, and in Python you can. So what is the advantage of programming in text?"
    },
    learn: {
      nl: "<b>Tekst in plaats van blokken.</b> Wat in Scratch een blok was, typ je in Python. <code class=\"py\">print</code> doet hetzelfde als <b>zeg</b>. Python leest je regels van boven naar beneden, net als de blokken in Scratch.",
      en: "<b>Text instead of blocks.</b> What was a block in Scratch, you type in Python. <code class=\"py\">print</code> does the same as <b>say</b>. Python reads your lines from top to bottom, just like the blocks in Scratch."
    },
    extras: [
      { nl: "Laat je programma een mop of een kort gedicht van vier regels laten zien.", en: "Make your program show a joke or a short poem of four lines." },
      { nl: "Open je bestand in een gewone teksteditor, zoals Kladblok. Wat zie je?", en: "Open your file in an ordinary text editor, such as Notepad. What do you see?" }
    ]
  },

  {
    title: { nl: "Praat met me in Python", en: "Talk to me in Python" },
    concept: { nl: "Invoer en variabelen", en: "Input and variables" },
    scratch: 3,
    intro: {
      nl: "Je programma stelt vragen en reageert op wat jij typt, zoals in Scratch-missie 3. Je bewaart elk antwoord onder een naam die je zelf kiest.",
      en: "Your program asks questions and responds to what you type, as in Scratch mission 3. You keep each answer under a name you choose yourself."
    },
    steps: [
      {
        nl: "Begin een nieuw programma en bewaar het als praten.py.",
        en: "Start a new program and save it as talk.py."
      },
      {
        nl: "Typ dit programma over en start het. Typ je naam als het programma erom vraagt, en druk op Enter.",
        en: "Type this program and run it. Type your name when the program asks for it, and press Enter.",
        code: `{{naam|name}} = input("{{Hoe heet je? |What is your name? }}")
print("{{Hallo|Hi}}", {{naam|name}})

{{eten|food}} = input("{{Wat eet je het liefst? |What is your favourite food? }}")
print("{{Lekker, ik hou ook van|Yum, I like}}", {{eten|food}})`,
        blocks: `ask [{{Hoe heet je?|What is your name?}}] and wait
say (join [{{Hallo |Hi }}] (answer)) for (2) seconds`
      },
      {
        nl: "Kijk naar de eerste regel. <code class=\"py\">naam</code> is een variabele. Het = betekent hier niet is gelijk aan, maar bewaar in. Wat rechts staat, wordt bewaard onder de naam die links staat.",
        en: "Look at the first line. <code class=\"py\">name</code> is a variable. Here the = does not mean is equal to, but store in. What is on the right is stored under the name on the left."
      },
      {
        nl: "Woorden als <code class=\"py\">print</code> en <code class=\"py\">input</code> horen bij Python. Woorden als <code class=\"py\">naam</code> en <code class=\"py\">eten</code> bedenk je zelf. Kies namen waaraan je later nog ziet wat erin zit.",
        en: "Words like <code class=\"py\">print</code> and <code class=\"py\">input</code> belong to Python. Words like <code class=\"py\">name</code> and <code class=\"py\">food</code> are made up by you. Choose names that tell you later what is in them."
      },
      {
        nl: "Bij <code class=\"py\">print</code> zet een komma vanzelf een spatie tussen de stukken. In Scratch moest je die spatie zelf typen.",
        en: "In <code class=\"py\">print</code>, a comma puts a space between the pieces by itself. In Scratch you had to type that space yourself."
      }
    ],
    check: [
      { nl: "Het programma noemt mijn naam.", en: "The program uses my name." },
      { nl: "Bij de tweede vraag reageert het op mijn lievelingseten.", en: "After the second question it responds to my favourite food." }
    ],
    think: {
      nl: "In Scratch zat elk antwoord in hetzelfde blok antwoord. Wat is het voordeel van een eigen naam voor elk antwoord?",
      en: "In Scratch every answer went into the same answer block. What is the advantage of a separate name for each answer?"
    },
    learn: {
      nl: "<b>Variabelen.</b> Met = bewaar je iets onder een naam die je zelf kiest. Zo onthoudt je programma meer antwoorden tegelijk.",
      en: "<b>Variables.</b> With = you store something under a name you choose. That way your program remembers several answers at once."
    },
    extras: [
      {
        nl: "Vraag hoe oud iemand is en zeg hoe oud diegene volgend jaar is. <code class=\"py\">int</code> maakt van de tekst die je typt een getal. Wat gebeurt er als je een woord typt in plaats van een getal?",
        en: "Ask how old someone is and say how old they will be next year. <code class=\"py\">int</code> turns the text you type into a number. What happens if you type a word instead of a number?",
        code: `{{leeftijd|age}} = int(input("{{Hoe oud ben je? |How old are you? }}"))
print("{{Volgend jaar ben je|Next year you will be}}", {{leeftijd|age}} + 1)`
      },
      {
        nl: "Stel een paar vragen en vertel daarna een kort, gek verhaal waarin alle antwoorden voorkomen.",
        en: "Ask a few questions and then tell a short, silly story that uses all the answers."
      }
    ]
  },

  {
    title: { nl: "Tekenen met de schildpad", en: "Drawing with the turtle" },
    concept: { nl: "Herhalen met for", en: "Loops with for" },
    scratch: 2,
    intro: {
      nl: "Een schildpad loopt over het scherm en tekent een lijn waar hij loopt, zoals de pen in Scratch. Je laat hem een vierkant en een ster tekenen met een herhaling.",
      en: "A turtle walks across the screen and draws a line where it goes, like the pen in Scratch. You make it draw a square and a star with a loop."
    },
    steps: [
      {
        nl: "Begin een nieuw programma, bewaar het als tekenen.py en typ dit over. Zet voor de twee regels onder <code class=\"py\">for</code> vier spaties. Thonny doet dat vanzelf als je na de dubbele punt op Enter drukt.",
        en: "Start a new program, save it as drawing.py and type this. Put four spaces in front of the two lines under <code class=\"py\">for</code>. Thonny does this by itself when you press Enter after the colon.",
        code: `import turtle

t = turtle.Turtle()

for i in range(4):
    t.forward(100)
    t.left(90)

turtle.done()`,
        blocks: `when flag clicked
pen down
repeat (4)
  move (100) steps
  turn left (90) degrees
end`
      },
      {
        nl: "Start het programma. De schildpad tekent een vierkant.",
        en: "Run the program. The turtle draws a square."
      },
      {
        nl: "De regels die vier spaties naar rechts staan, worden herhaald. Zo weet Python wat bij de herhaling hoort, zoals de blokken in de bek van <b>herhaal</b> in Scratch.",
        en: "The lines that are four spaces to the right are repeated. That is how Python knows what belongs to the loop, like the blocks inside <b>repeat</b> in Scratch."
      },
      {
        nl: "Maak nu een ster. Vervang de herhaling door deze regels.",
        en: "Now make a star. Replace the loop with these lines.",
        code: `t.color("red")
for i in range(5):
    t.forward(150)
    t.right(144)`
      },
      {
        nl: "Waarom 144? Bij deze ster draait de schildpad in totaal twee keer helemaal rond. Twee keer rond is 720 graden, en 720 gedeeld door 5 is 144.",
        en: "Why 144? For this star the turtle turns all the way round twice in total. Twice round is 720 degrees, and 720 divided by 5 is 144."
      }
    ],
    check: [
      { nl: "Het vierkant is dicht.", en: "The square is closed." },
      { nl: "De ster heeft vijf punten en is rood.", en: "The star has five points and is red." }
    ],
    think: {
      nl: "Wat gebeurt er als je de spaties voor <code class=\"py\">t.left(90)</code> weghaalt? Probeer het en leg uit waarom.",
      en: "What happens if you remove the spaces in front of <code class=\"py\">t.left(90)</code>? Try it and explain why."
    },
    learn: {
      nl: "<b>Herhalen met for.</b> <code class=\"py\">for i in range(4):</code> herhaalt de regels eronder vier keer, net als <b>herhaal 4</b> in Scratch. Wat bij de herhaling hoort, zie je aan de spaties.",
      en: "<b>Loops with for.</b> <code class=\"py\">for i in range(4):</code> repeats the lines below it four times, just like <b>repeat 4</b> in Scratch. You can see what belongs to the loop from the spaces."
    },
    extras: [
      {
        nl: "Laat de gebruiker kiezen hoeveel zijden de figuur krijgt.",
        en: "Let the user choose how many sides the shape has.",
        code: `{{zijden|sides}} = int(input("{{Hoeveel zijden? |How many sides? }}"))
for i in range({{zijden|sides}}):
    t.forward(80)
    t.left(360 / {{zijden|sides}})`
      },
      {
        nl: "Teken een spiraal. Zet <code class=\"py\">print(i)</code> in de herhaling om te zien wat <code class=\"py\">i</code> doet.",
        en: "Draw a spiral. Put <code class=\"py\">print(i)</code> inside the loop to see what <code class=\"py\">i</code> does.",
        code: `for i in range(60):
    t.forward(i * 4)
    t.left(91)`
      }
    ]
  },

  {
    title: { nl: "Raad het getal", en: "Guess the number" },
    concept: { nl: "Herhalen tot iets klopt", en: "Repeat until something is true" },
    scratch: 5,
    intro: {
      nl: "De computer bedenkt een geheim getal en jij raadt het. Na elke gok zegt het programma of het hoger of lager is.",
      en: "The computer thinks of a secret number and you guess it. After each guess the program says whether it is higher or lower."
    },
    steps: [
      {
        nl: "Begin een nieuw programma, bewaar het als raden.py en typ dit over.",
        en: "Start a new program, save it as guess.py and type this.",
        code: `import random

{{geheim|secret}} = random.randint(1, 100)
{{gok|guess}} = 0
{{beurten|tries}} = 0

while {{gok|guess}} != {{geheim|secret}}:
    {{gok|guess}} = int(input("{{Jouw gok? |Your guess? }}"))
    {{beurten|tries}} = {{beurten|tries}} + 1
    if {{gok|guess}} < {{geheim|secret}}:
        print("{{Hoger!|Higher!}}")
    elif {{gok|guess}} > {{geheim|secret}}:
        print("{{Lager!|Lower!}}")

print("{{Goed geraden in|You got it in}}", {{beurten|tries}}, "{{beurten.|tries.}}")`,
        blocks: `when flag clicked
set [{{geheim|secret}} v] to (pick random (1) to (100))
ask [{{Jouw gok?|Your guess?}}] and wait
repeat until <(answer) = ({{geheim|secret}})>
  if <(answer) < ({{geheim|secret}})> then
    say [{{Hoger!|Higher!}}] for (1) seconds
  else
    say [{{Lager!|Lower!}}] for (1) seconds
  end
  ask [{{Jouw gok?|Your guess?}}] and wait
end
say [{{Goed geraden!|You got it!}}]`
      },
      {
        nl: "Speel een paar keer. Het geheime getal is elke keer anders.",
        en: "Play a few times. The secret number is different every time."
      },
      {
        nl: "<code class=\"py\">while</code> herhaalt zolang iets waar is. Hier is dat zolang je gok niet het geheime getal is. <code class=\"py\">!=</code> betekent is niet gelijk aan.",
        en: "<code class=\"py\">while</code> repeats as long as something is true. Here that is as long as your guess is not the secret number. <code class=\"py\">!=</code> means is not equal to."
      },
      {
        nl: "Met <code class=\"py\">if</code>, <code class=\"py\">elif</code> en <code class=\"py\">else</code> kies je tussen meer dan twee wegen. <code class=\"py\">elif</code> is een afkorting van else if, dus anders als.",
        en: "With <code class=\"py\">if</code>, <code class=\"py\">elif</code> and <code class=\"py\">else</code> you choose between more than two paths. <code class=\"py\">elif</code> is short for else if."
      }
    ],
    check: [
      { nl: "Het programma zegt correct of het getal hoger of lager is.", en: "The program correctly says whether the number is higher or lower." },
      { nl: "Bij het goede getal stopt het en zegt het hoeveel beurten je nodig had.", en: "At the right number it stops and says how many tries you needed." }
    ],
    think: {
      nl: "Wat is de slimste manier om te raden? Hoeveel beurten heb je dan hoogstens nodig voor een getal van 1 tot 100?",
      en: "What is the smartest way to guess? How many tries do you need at most then, for a number from 1 to 100?"
    },
    learn: {
      nl: "<b>Herhalen tot iets klopt.</b> Met <code class=\"py\">while</code> weet je van tevoren niet hoe vaak er herhaald wordt, net als bij <b>herhaal tot</b> in Scratch. Het stopt pas als de voorwaarde niet meer waar is.",
      en: "<b>Repeat until something is true.</b> With <code class=\"py\">while</code> you do not know in advance how often it repeats, just like <b>repeat until</b> in Scratch. It only stops when the condition is no longer true."
    },
    extras: [
      {
        nl: "Geef de speler hoogstens zeven beurten. Is het getal dan nog niet geraden, dan verliest de speler.",
        en: "Give the player seven tries at most. If the number has not been guessed by then, the player loses."
      },
      {
        nl: "Draai het om. Jij bedenkt een getal en de computer raadt. Jij typt hoger, lager of goed. Hoe laat je de computer slim raden?",
        en: "Turn it around. You think of a number and the computer guesses. You type higher, lower or right. How do you make the computer guess cleverly?"
      }
    ]
  },

  {
    title: { nl: "Een quiz met een lijst", en: "A quiz with a list" },
    concept: { nl: "Lijsten", en: "Lists" },
    scratch: 8,
    intro: {
      nl: "Je maakt de quiz uit Scratch-missie 8 opnieuw. De vragen en de antwoorden staan nu in lijsten, zodat je makkelijk vragen toevoegt.",
      en: "You remake the quiz from Scratch mission 8. The questions and answers are now in lists, so you can easily add questions."
    },
    steps: [
      {
        nl: "Begin een nieuw programma, bewaar het als quiz.py en typ dit over.",
        en: "Start a new program, save it as quiz.py and type this.",
        code: `{{vragen|questions}} = ["{{Hoeveel poten heeft een spin?|How many legs does a spider have?}}",
          "{{Wat is de hoofdstad van Frankrijk?|What is the capital of France?}}",
          "{{Hoeveel dagen heeft een schrikkeljaar?|How many days are there in a leap year?}}"]
{{antwoorden|answers}} = ["8", "{{parijs|paris}}", "366"]
{{punten|score}} = 0

for i in range(len({{vragen|questions}})):
    {{antwoord|answer}} = input({{vragen|questions}}[i] + " ")
    if {{antwoord|answer}}.strip().lower() == {{antwoorden|answers}}[i]:
        print("{{Goed!|Correct!}}")
        {{punten|score}} = {{punten|score}} + 1
    else:
        print("{{Helaas, het antwoord is|Not quite, the answer is}}", {{antwoorden|answers}}[i])

print("{{Je score is|Your score is}}", {{punten|score}}, "{{van de|out of}}", len({{vragen|questions}}))`,
        blocks: `ask [{{Hoeveel poten heeft een spin?|How many legs does a spider have?}}] and wait
if <(answer) = (8)> then
  say [{{Goed!|Correct!}}] for (2) seconds
  change [{{punten|score}} v] by (1)
else
  say [{{Helaas, het zijn er 8.|Not quite, the answer is 8.}}] for (2) seconds
end`
      },
      {
        nl: "Speel de quiz. Typ bij de tweede vraag het antwoord een keer met een hoofdletter.",
        en: "Play the quiz. For the second question, type the answer once with a capital letter."
      },
      {
        nl: "Een lijst staat tussen blokhaken en bewaart meer dingen onder één naam. Python begint te tellen bij 0, dus <code class=\"py\">vragen[0]</code> is de eerste vraag.",
        en: "A list goes between square brackets and keeps several things under one name. Python starts counting at 0, so <code class=\"py\">questions[0]</code> is the first question."
      }
    ],
    box: {
      kind: "let-op",
      nl: "In Scratch telde Parijs met een hoofdletter ook als parijs. Python is strenger, want voor Python zijn een hoofdletter en een kleine letter verschillende tekens. Daarom maakt <code class=\"py\">.lower()</code> het antwoord helemaal klein, en haalt <code class=\"py\">.strip()</code> spaties aan het begin en het eind weg.",
      en: "In Scratch, Paris with a capital letter also counted as paris. Python is stricter, because to Python a capital letter and a small letter are different characters. That is why <code class=\"py\">.lower()</code> makes the answer all lower case, and <code class=\"py\">.strip()</code> removes spaces at the start and the end."
    },
    check: [
      { nl: "Elke vraag komt één keer langs.", en: "Every question is asked once." },
      { nl: "Parijs en parijs tellen allebei als goed.", en: "Paris and paris both count as correct." },
      { nl: "Aan het eind klopt de score.", en: "At the end the score is correct." }
    ],
    think: {
      nl: "Waarom staan de antwoorden in de lijst met kleine letters?",
      en: "Why are the answers in the list written in lower case?"
    },
    learn: {
      nl: "<b>Lijsten.</b> Een lijst bewaart meer dingen in een vaste volgorde onder één naam. Met een nummer tussen blokhaken haal je er één ding uit.",
      en: "<b>Lists.</b> A list keeps several things in a fixed order under one name. With a number between square brackets you take one thing out."
    },
    extras: [
      {
        nl: "Voeg vragen toe over iets waar jij veel van weet. Zoek de antwoorden na in een boek of op een betrouwbare site.",
        en: "Add questions about something you know a lot about. Check the answers in a book or on a reliable website."
      },
      {
        nl: "Laat aan het eind een compliment zien dat afhangt van de score. Gebruik <code class=\"py\">if</code> en <code class=\"py\">elif</code>.",
        en: "Show a compliment at the end that depends on the score. Use <code class=\"py\">if</code> and <code class=\"py\">elif</code>."
      },
      {
        nl: "Laat bij een vraag meer antwoorden goed zijn, zoals 8 en acht. Zet per vraag een lijst met goede antwoorden en gebruik <code class=\"py\">in</code>.",
        en: "Let a question have more than one right answer, such as 8 and eight. Make a list of right answers for each question and use <code class=\"py\">in</code>.",
        code: `{{antwoorden|answers}} = [["8", "{{acht|eight}}"], ["{{parijs|paris}}"], ["366"]]
if {{antwoord|answer}}.strip().lower() in {{antwoorden|answers}}[i]:`
      }
    ]
  },

  {
    title: { nl: "Besturen met de pijltjes", en: "Steer with the arrow keys" },
    concept: { nl: "Functies en gebeurtenissen", en: "Functions and events" },
    scratch: 4,
    intro: {
      nl: "Je bestuurt de schildpad met de pijltjestoetsen, zoals de sprite in Scratch-missie 4. Je maakt daarvoor je eigen opdrachten.",
      en: "You steer the turtle with the arrow keys, like the sprite in Scratch mission 4. To do this you make your own commands."
    },
    steps: [
      {
        nl: "Begin een nieuw programma, bewaar het als besturen.py en typ dit over.",
        en: "Start a new program, save it as steer.py and type this.",
        code: `import turtle

{{scherm|screen}} = turtle.Screen()
t = turtle.Turtle()
t.shape("turtle")

def {{rechts|right}}():
    t.setheading(0)
    t.forward(10)

def {{links|left}}():
    t.setheading(180)
    t.forward(10)

def {{omhoog|up}}():
    t.setheading(90)
    t.forward(10)

def {{omlaag|down}}():
    t.setheading(270)
    t.forward(10)

{{scherm|screen}}.onkey({{rechts|right}}, "Right")
{{scherm|screen}}.onkey({{links|left}}, "Left")
{{scherm|screen}}.onkey({{omhoog|up}}, "Up")
{{scherm|screen}}.onkey({{omlaag|down}}, "Down")
{{scherm|screen}}.listen()
turtle.done()`,
        blocks: `when [right arrow v] key pressed
point in direction (90)
move (10) steps`
      },
      {
        nl: "Start het programma, klik één keer in het venster van de schildpad en gebruik de pijltjestoetsen.",
        en: "Run the program, click once in the turtle's window and use the arrow keys."
      },
      {
        nl: "Met <code class=\"py\">def</code> maak je een eigen opdracht, die in Python een functie heet. Het is hetzelfde als een eigen blok bij Mijn blokken in Scratch. De regels eronder doet Python pas als de functie gebruikt wordt.",
        en: "With <code class=\"py\">def</code> you make your own command, which Python calls a function. It is the same as your own block in My Blocks in Scratch. Python only runs the lines below it when the function is used."
      },
      {
        nl: "Met <code class=\"py\">onkey</code> zeg je welke functie Python gebruikt als iemand een toets indrukt. Dat is wat in Scratch het startblok deed.",
        en: "With <code class=\"py\">onkey</code> you tell Python which function to use when someone presses a key. That is what the hat block did in Scratch."
      }
    ],
    box: {
      kind: "leer",
      nl: "In Scratch kijkt de sprite naar rechts bij richting 90. Bij de schildpad is rechts 0 graden en omhoog 90 graden. Elk programma heeft zijn eigen afspraken, en die zoek je op als je iets nieuws gebruikt.",
      en: "In Scratch a sprite faces right at direction 90. For the turtle, right is 0 degrees and up is 90 degrees. Every program has its own conventions, and you look them up when you use something new."
    },
    check: [
      { nl: "De schildpad gaat alle vier de kanten op.", en: "The turtle goes in all four directions." },
      { nl: "De schildpad kijkt steeds de kant op waar hij heen gaat.", en: "The turtle always faces the way it is going." }
    ],
    think: {
      nl: "In Scratch had elke toets een eigen programma met een startblok. Welke regels doen in Python hetzelfde werk?",
      en: "In Scratch each key had its own program with a hat block. Which lines do the same job in Python?"
    },
    learn: {
      nl: "<b>Functies en gebeurtenissen.</b> Met <code class=\"py\">def</code> maak je een eigen opdracht, en met <code class=\"py\">onkey</code> koppel je die aan een toets.",
      en: "<b>Functions and events.</b> With <code class=\"py\">def</code> you make your own command, and with <code class=\"py\">onkey</code> you connect it to a key."
    },
    extras: [
      {
        nl: "Laat de spatiebalk de pen op en neer zetten, zodat je kunt tekenen waar je wilt.",
        en: "Make the space bar lift and lower the pen, so you can draw wherever you like.",
        code: `def pen():
    if t.isdown():
        t.penup()
    else:
        t.pendown()

{{scherm|screen}}.onkey(pen, "space")`
      },
      {
        nl: "Zet <code class=\"py\">print(t.position())</code> in elke functie. Vergelijk wat je ziet met x en y in Scratch.",
        en: "Put <code class=\"py\">print(t.position())</code> in each function. Compare what you see with x and y in Scratch."
      },
      {
        nl: "Maak toetsen voor kleuren, bijvoorbeeld r voor rood en b voor blauw.",
        en: "Make keys for colours, for example r for red and b for blue."
      }
    ]
  },

  {
    title: { nl: "Je eigen project in Python", en: "Your own project in Python" },
    concept: { nl: "Plannen, testen en verbeteren", en: "Planning, testing and improving" },
    intro: {
      nl: "Je bedenkt zelf iets en maakt het in Python. Het is een programma dat van jou is en dat op elke computer met Python werkt.",
      en: "You come up with something yourself and make it in Python. It is a program that belongs to you and runs on any computer with Python."
    },
    steps: [
      { nl: "Kies een idee. Weet je nog niets, kijk dan bij de ideeën onderaan.", en: "Choose an idea. If you have none yet, look at the ideas at the bottom." },
      { nl: "Schrijf eerst op papier wat je programma moet doen, in gewone zinnen en in de goede volgorde.", en: "First write on paper what your program should do, in ordinary sentences and in the right order." },
      { nl: "Maak het kleinste stukje dat al werkt, en test na elk nieuw stukje.", en: "Make the smallest part that already works, and test after every new part." },
      { nl: "Zet uitleg in je programma met een # ervoor. Python slaat die regels over, maar jij en anderen begrijpen je programma er later beter door.", en: "Put explanations in your program with a # in front. Python skips those lines, but they help you and others understand your program later." },
      { nl: "Bewaar je programma geregeld, en zet een kopie op een tweede plek, zoals een USB-stick.", en: "Save your program often, and put a copy in a second place, such as a USB stick." },
      { nl: "Laat iemand anders je programma proberen zonder uitleg. Kijk waar diegene vastloopt en verbeter dat.", en: "Let someone else try your program without explaining it. Watch where they get stuck and improve that." }
    ],
    check: [
      { nl: "Iemand anders kan mijn programma gebruiken zonder dat ik het uitleg.", en: "Someone else can use my program without me explaining it." },
      { nl: "In mijn programma staat uitleg met een #.", en: "My program contains explanations with a #." },
      { nl: "Mijn programma staat op twee plekken.", en: "My program is saved in two places." }
    ],
    think: {
      nl: "Wat zou je in Python kunnen maken dat je in Scratch niet kon maken?",
      en: "What could you make in Python that you could not make in Scratch?"
    },
    learn: {
      nl: "<b>Plannen en verbeteren.</b> Zo werken programmeurs ook. Ze maken eerst een klein stuk dat werkt en bouwen dat stap voor stap uit.",
      en: "<b>Planning and improving.</b> This is how programmers work too. They first make a small part that works and build on it step by step."
    },
    extrasTitle: { nl: "Ideeën", en: "Ideas" },
    extras: [
      { nl: "Galgje, waarbij de speler letter voor letter een woord raadt.", en: "Hangman, where the player guesses a word letter by letter." },
      { nl: "Een rekenoefenaar die sommen bedenkt en bijhoudt hoeveel er goed zijn.", en: "A maths trainer that makes up sums and keeps track of how many are right." },
      { nl: "Een verhaal waarin de speler kiest wat er gebeurt.", en: "A story in which the player chooses what happens." },
      { nl: "Een Scratch-project van jezelf, opnieuw gemaakt in Python.", en: "One of your own Scratch projects, remade in Python." },
      { nl: "Een hulpje voor jezelf, zoals een programma dat bijhoudt hoeveel zakgeld je hebt gespaard.", en: "A little helper for yourself, such as a program that keeps track of how much pocket money you have saved." }
    ]
  }
];
