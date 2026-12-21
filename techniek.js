// Gesprekken over de techniek zelf, bij de leerlijn. Elk gesprek heeft een korte tekst voor kinderen,
// iets om te proberen, gespreksvragen en een toelichting voor de begeleider.

const TECH_UI = {
  title: { nl: "Over de techniek", en: "About technology" },
  intro: {
    nl: "Programmeren is één kant van de techniek. De andere kant is wie de techniek maakt, wat er met je gegevens gebeurt en hoe je zelf de baas blijft. Daar gaan deze gesprekken over. Lees de tekst, probeer de opdracht en praat erover met anderen.",
    en: "Programming is one side of technology. The other side is who makes it, what happens to your data and how you stay in charge yourself. These conversations are about that. Read the text, try the activity and talk about it with others."
  },
  topic: { nl: "Gesprek", en: "Conversation" },
  tryIt: { nl: "Probeer het", en: "Try it" },
  talk: { nl: "Praat erover", en: "Talk about it" },
  teacher: { nl: "Voor de begeleider", en: "For the teacher" },
  fits: { nl: "Past goed bij", en: "Fits well with" },
  all: { nl: "Alle gesprekken", en: "All conversations" },
  next: { nl: "Volgend gesprek", en: "Next conversation" },
  prev: { nl: "Vorig gesprek", en: "Previous conversation" }
};

const TOPICS = [
  {
    title: { nl: "Waar staat mijn werk?", en: "Where is my work?" },
    fits: { nl: "Scratch-missie 0 en Python-missie 0", en: "Scratch mission 0 and Python mission 0" },
    text: {
      nl: [
        "Als je iets bewaart, komt het ergens als bestand terecht. Staat het op je eigen computer of op een USB-stick, dan heb jij het in handen.",
        "Veel apps bewaren je werk in de cloud. Dat klinkt als iets in de lucht, maar de cloud is gewoon een grote hal vol computers van een bedrijf. Je werk staat dan op hun computers, en je komt erbij via je account.",
        "Dat is handig, want je kunt overal bij je werk. Maar het bedrijf bepaalt de regels. Stopt de dienst of gaat je account dicht, dan kun je je werk kwijtraken. Dat gebeurde in 2026 met Trinket, een site waar veel kinderen Python leerden. Wie zijn programma's niet op tijd had gedownload, was ze kwijt."
      ],
      en: [
        "When you save something, it ends up somewhere as a file. If it is on your own computer or on a USB stick, you are the one holding it.",
        "Many apps keep your work in the cloud. That sounds like something in the sky, but the cloud is simply a big hall full of a company's computers. Your work is then on their computers, and you reach it through your account.",
        "That is handy, because you can get to your work anywhere. But the company makes the rules. If the service stops or your account is closed, you can lose your work. That happened in 2026 with Trinket, a site where many children learned Python. Anyone who had not downloaded their programs in time lost them."
      ]
    },
    tryIt: {
      nl: "Zoek op je computer een bestand dat je zelf gemaakt hebt, zoals je Scratch-project of je Python-programma. In welke map staat het? Zet er een kopie van op een tweede plek.",
      en: "Find a file on your computer that you made yourself, such as your Scratch project or your Python program. Which folder is it in? Put a copy of it in a second place."
    },
    questions: {
      nl: ["Welke dingen van jou staan in de cloud, zoals foto's of spelletjes?", "Wat zou je missen als een van die diensten morgen stopt?", "Wanneer is de cloud juist handig?"],
      en: ["Which of your things are in the cloud, such as photos or games?", "What would you miss if one of those services stopped tomorrow?", "When is the cloud actually useful?"]
    },
    teacher: {
      nl: "De cloud is een verzamelnaam voor diensten die op computers in datacentra draaien. Trinket kondigde in maart 2026 aan te stoppen en sloot in augustus 2026. Tot dan konden gebruikers hun werk downloaden. De code is daarna open source gemaakt en een andere organisatie houdt een kopie van de site in de lucht.",
      en: "The cloud is a general name for services that run on computers in data centres. Trinket announced in March 2026 that it would close and shut down in August 2026. Until then, users could download their work. The code was then made open source and another organisation keeps a copy of the site running."
    }
  },
  {
    title: { nl: "Wie maakt onze techniek?", en: "Who makes our technology?" },
    fits: { nl: "Elk moment in de leerlijn", en: "Any point in the learning path" },
    text: {
      nl: [
        "Een groot deel van de techniek die we elke dag gebruiken, komt van een paar heel grote bedrijven. Bijna elke telefoon werkt met Android van Google of met iOS van Apple. Veel Chromebooks op scholen werken ook met software van Google.",
        "Wie de software maakt, bepaalt veel. Het bedrijf beslist welke apps je mag installeren, wat je te zien krijgt en hoe lang je apparaat nog updates krijgt.",
        "Er is ook software waarvan iedereen de code mag lezen, veranderen en delen. Dat heet open source. Scratch, Python en Hedy zijn open source, net als Linux en de browser Firefox. Als de makers ermee stoppen, kunnen anderen verder."
      ],
      en: [
        "Much of the technology we use every day comes from a few very large companies. Almost every phone runs Android from Google or iOS from Apple. Many school Chromebooks also run software from Google.",
        "Whoever makes the software decides a lot. The company decides which apps you may install, what you get to see and how long your device keeps getting updates.",
        "There is also software whose code anyone may read, change and share. That is called open source. Scratch, Python and Hedy are open source, and so are Linux and the Firefox browser. If the makers stop, others can carry on."
      ]
    },
    tryIt: {
      nl: "Maak een lijst van de apparaten en apps die je deze week gebruikt hebt. Zoek bij elk op welk bedrijf erachter zit. Welke namen komen vaak terug?",
      en: "Make a list of the devices and apps you used this week. Look up which company is behind each one. Which names keep coming back?"
    },
    questions: {
      nl: ["Is het een probleem als bijna iedereen iets van hetzelfde bedrijf gebruikt? Waarom wel of niet?", "Wat kun je doen als je het niet eens bent met wat een bedrijf beslist?", "Wat is het voordeel van software die iedereen mag lezen en veranderen?"],
      en: ["Is it a problem if almost everyone uses something from the same company? Why or why not?", "What can you do if you disagree with what a company decides?", "What is the advantage of software that anyone may read and change?"]
    },
    teacher: {
      nl: "Android en iOS draaien samen op vrijwel alle smartphones. ChromeOS is van Google. Ook open-sourceprojecten worden vaak door bedrijven gemaakt of betaald. Het verschil zit erin dat anderen verder kunnen als de oorspronkelijke maker stopt.",
      en: "Android and iOS together run on almost all smartphones. ChromeOS is made by Google. Open source projects are also often made or paid for by companies. The difference is that others can carry on if the original maker stops."
    }
  },
  {
    title: { nl: "Waarom zijn gegevens zo waardevol?", en: "Why is data so valuable?" },
    fits: { nl: "Scratch-missie 6 en Python-missie 4", en: "Scratch mission 6 and Python mission 4" },
    text: {
      nl: [
        "Veel apps en sites zijn gratis. Toch verdienen de bedrijven erachter veel geld, en een groot deel daarvan komt van advertenties.",
        "Een advertentie levert meer op als hij past bij wie hem ziet. Daarom houden veel apps bij wat je bekijkt, waar je op klikt, wat je zoekt en soms waar je bent. Uit al die gegevens maken ze een beeld van jou, en daarmee kiezen ze advertenties en filmpjes die je waarschijnlijk aanklikt.",
        "Hoe langer je kijkt, hoe meer advertenties je ziet. Daarom zijn veel apps zo gemaakt dat je moeilijk kunt stoppen, bijvoorbeeld met filmpjes die eindeloos doorgaan.",
        "Gegevens worden ook gebruikt om computers te laten leren, zoals bij chatbots. Wie veel gegevens heeft, kan betere programma's maken en krijgt zo meer invloed."
      ],
      en: [
        "Many apps and websites are free. Yet the companies behind them earn a lot of money, and much of it comes from advertising.",
        "An advert earns more if it suits the person who sees it. That is why many apps keep track of what you watch, what you click on, what you search for and sometimes where you are. From all this data they build a picture of you, and use it to choose adverts and videos you are likely to click.",
        "The longer you watch, the more adverts you see. That is why many apps are designed so that it is hard to stop, for example with videos that never end.",
        "Data is also used to make computers learn, as with chatbots. Whoever has a lot of data can make better programs and so gains more influence."
      ]
    },
    tryIt: {
      nl: "Het raadspel. Elk kind schrijft zonder naam vijf dingen op die het deze week leuk vond. De anderen raden van wie elk briefje is. Hoe snel lukt dat? Een app weet veel meer dan vijf dingen over je.",
      en: "The guessing game. Each child writes down, without their name, five things they enjoyed this week. The others guess whose note is whose. How quickly can they tell? An app knows far more than five things about you."
    },
    questions: {
      nl: ["Is een gratis app echt gratis? Waarmee betaal je?", "Welke gegevens vind jij niet erg om te delen, en welke wel?", "Merk je weleens dat een app je langer vasthoudt dan je wilde?"],
      en: ["Is a free app really free? What do you pay with?", "Which data do you not mind sharing, and which do you?", "Do you ever notice an app keeping you longer than you wanted?"]
    },
    teacher: {
      nl: "De moederbedrijven van Google en Facebook verdienen het grootste deel van hun omzet met advertenties. Het raadspel laat zien dat een paar gegevens samen al veel over iemand zeggen. Laat de kinderen alleen dingen opschrijven die ze ook willen delen.",
      en: "The parent companies of Google and Facebook earn most of their revenue from advertising. The guessing game shows that a few pieces of data together already say a lot about someone. Let the children only write down things they are happy to share."
    }
  },
  {
    title: { nl: "Privacy, jouw gegevens zijn van jou", en: "Privacy, your data belongs to you" },
    fits: { nl: "Scratch-missie 0, bij de afspraken voor online", en: "Scratch mission 0, with the rules for online" },
    text: {
      nl: [
        "Persoonsgegevens zijn gegevens die over jou gaan, zoals je naam, je adres, een foto van je gezicht, waar je bent en wat je zoekt. Privacy betekent dat jij mag bepalen wie die gegevens krijgt.",
        "Wat eenmaal online staat, krijg je moeilijk weer weg. Iemand kan het kopiëren of doorsturen, en een bedrijf kan het jaren bewaren. Een foto die je nu grappig vindt, wil je over vijf jaar misschien niet meer laten zien.",
        "In Europa beschermt een wet je gegevens, de AVG. Je mag een bedrijf vragen welke gegevens het over je heeft, en je kunt vragen ze te wissen. Ben je in Nederland jonger dan 16, dan moet een ouder vaak toestemming geven voordat een app je gegevens mag gebruiken.",
        "Hoe meer van ons leven via computers gaat, hoe meer gegevens er over ons zijn. Daarom wordt privacy later nog belangrijker dan nu."
      ],
      en: [
        "Personal data is information about you, such as your name, your address, a photo of your face, where you are and what you search for. Privacy means that you get to decide who receives that data.",
        "Once something is online, it is hard to get it removed. Someone can copy or forward it, and a company can keep it for years. A photo you find funny now may be one you do not want to show in five years.",
        "In Europe a law protects your data, the GDPR. You may ask a company which data it holds about you, and you can ask it to delete that data. In many countries a parent must give permission before an app may use a child's data, in the Netherlands for children under 16.",
        "The more of our lives goes through computers, the more data there is about us. That is why privacy will matter even more later than it does now."
      ]
    },
    tryIt: {
      nl: "Kijk samen met een ouder bij de instellingen van een app of tablet. Mag de app je locatie zien, of je camera en je microfoon gebruiken? Zet uit wat de app niet nodig heeft.",
      en: "Together with a parent, look at the settings of an app or tablet. May the app see your location, or use your camera and microphone? Turn off what the app does not need."
    },
    questions: {
      nl: ["Welke gegevens zou je nooit online zetten?", "Waarom zou iemand jouw gegevens willen hebben?", "Hoe kan wat je nu online zet later nog gevolgen hebben?"],
      en: ["Which data would you never put online?", "Why would someone want your data?", "How can what you put online now still matter later?"]
    },
    teacher: {
      nl: "De AVG geldt in de hele Europese Unie. Het recht op inzage en het recht op verwijdering gelden niet onvoorwaardelijk. De leeftijd waaronder een ouder toestemming moet geven voor online diensten ligt in Nederland op 16 jaar, en in andere landen van de EU tussen 13 en 16 jaar.",
      en: "The GDPR applies throughout the European Union. The right of access and the right to erasure are not unconditional. The age below which a parent must consent to online services is 16 in the Netherlands, and between 13 and 16 in other EU countries."
    }
  },
  {
    title: { nl: "Hoe weet een app wat ik leuk vind?", en: "How does an app know what I like?" },
    fits: { nl: "Hedy en Python", en: "Hedy and Python" },
    text: {
      nl: [
        "Een app die filmpjes of muziek aanraadt, kijkt naar wat jij eerder bekeek en naar wat mensen die op jou lijken leuk vonden. Daaruit rekent hij uit wat je waarschijnlijk ook leuk vindt. Zo'n rekenregel heet een algoritme.",
        "Het gevolg is dat je vooral meer krijgt van wat je al kende. Wat je niet te zien krijgt, merk je niet.",
        "Een chatbot heeft geleerd van een enorme hoeveelheid tekst. Bij elke vraag rekent hij uit welke woorden waarschijnlijk volgen. Daardoor klinkt het antwoord bijna altijd zeker, ook als het niet klopt. Een chatbot weet niet uit zichzelf of iets waar is."
      ],
      en: [
        "An app that recommends videos or music looks at what you watched before and at what people similar to you liked. From that it calculates what you will probably like too. Such a calculation rule is called an algorithm.",
        "As a result you mostly get more of what you already knew. What you are not shown, you do not notice.",
        "A chatbot has learned from an enormous amount of text. For each question it calculates which words are likely to come next. That is why its answer almost always sounds sure, even when it is wrong. A chatbot does not know by itself whether something is true."
      ]
    },
    tryIt: {
      nl: "Het voorspelspel. Iemand zegt het begin van een zin, zoals Het was koud, dus ik trok mijn ... De anderen schrijven op welk woord volgt. Welk woord komt het vaakst? Zo kiest een chatbot ook zijn woorden. Stel daarna samen met je begeleider een chatbot een vraag waarvan je het antwoord in een boek kunt nakijken, en vergelijk.",
      en: "The prediction game. Someone says the start of a sentence, such as It was cold, so I put on my ... The others write down which word comes next. Which word comes up most? A chatbot chooses its words in a similar way. Then, together with your teacher, ask a chatbot a question whose answer you can check in a book, and compare."
    },
    questions: {
      nl: ["Hoe weet je of een antwoord klopt?", "Wie bepaalt wat jij te zien krijgt in een app?", "Wat mis je als je alleen ziet wat je al leuk vindt?"],
      en: ["How do you know whether an answer is right?", "Who decides what you get to see in an app?", "What do you miss if you only see what you already like?"]
    },
    teacher: {
      nl: "Dat een chatbot het volgende woord voorspelt, is een vereenvoudiging. Taalmodellen voorspellen stukjes tekst en worden daarna verder getraind, onder meer met beoordelingen door mensen, en sommige zoeken ook op internet. Voor kinderen is de kern dat een antwoord uit een berekening komt en niet vanzelf gecontroleerd is. Veel chatbots hebben een minimumleeftijd in hun voorwaarden, dus doe het nakijken samen.",
      en: "Saying that a chatbot predicts the next word is a simplification. Language models predict pieces of text and are then trained further, partly with ratings by people, and some also search the internet. For children the key point is that an answer comes from a calculation and is not automatically checked. Many chatbots have a minimum age in their terms, so do the checking together."
    }
  },
  {
    title: { nl: "Zelf kunnen, zelf kiezen", en: "Being able to do it yourself" },
    fits: { nl: "Het eind van de leerlijn", en: "The end of the learning path" },
    text: {
      nl: [
        "Wie begrijpt hoe techniek werkt, kan zelf kiezen. Je kunt een andere app nemen als je het niet eens bent met de regels, of zelf een hulpje programmeren dat precies doet wat jij wilt.",
        "Wie alleen kan gebruiken wat anderen maken, moet het doen met wat zij beslissen. Daarom leer je op deze site niet één programma, maar ideeën die overal werken. Een herhaling werkt in Scratch, in Hedy en in Python op dezelfde manier.",
        "Je hoeft niet alles zelf te maken. Het gaat erom dat je snapt wat er gebeurt, zodat je zelf kunt beslissen wat je gebruikt en hoe."
      ],
      en: [
        "If you understand how technology works, you can choose for yourself. You can pick another app if you disagree with its rules, or program a little helper that does exactly what you want.",
        "If you can only use what others make, you have to go along with what they decide. That is why on this site you do not learn one program, but ideas that work everywhere. A loop works the same way in Scratch, in Hedy and in Python.",
        "You do not have to make everything yourself. What matters is that you understand what is going on, so that you can decide for yourself what you use and how."
      ]
    },
    tryIt: {
      nl: "Kies iets kleins dat jij handig zou vinden en maak het zelf in Scratch of in Python. Bewaar het als bestand op je eigen computer. Het is van jou en werkt zonder account.",
      en: "Choose something small that you would find useful and make it yourself in Scratch or Python. Save it as a file on your own computer. It belongs to you and works without an account."
    },
    questions: {
      nl: ["Wat doe je als je lievelingsapp morgen verdwijnt?", "Wat zou je zelf willen kunnen maken?", "Wanneer is het juist slim om iets te gebruiken dat een ander gemaakt heeft?"],
      en: ["What do you do if your favourite app disappears tomorrow?", "What would you like to be able to make yourself?", "When is it actually smart to use something someone else made?"]
    },
    teacher: {
      nl: "Dit gesprek past aan het eind van de leerlijn. Een oude laptop met Linux en Thonny laat goed zien dat een apparaat bruikbaar blijft zonder de software van de oorspronkelijke maker.",
      en: "This conversation fits at the end of the learning path. An old laptop with Linux and Thonny shows well that a device stays useful without its original maker's software."
    }
  }
];
