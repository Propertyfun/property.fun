/**
 * The question bank. The law is that of England and Wales unless a question
 * says otherwise. Check facts against the source before changing them, and when
 * adding one, make sure no other question gives its answer away.
 */

export type Question = {
  question: string;
  /** The right answer always comes first here. They're shuffled in the game. */
  answers: [right: string, string, string, string];
  /** Shown once the question is answered */
  fact: string;
};

/** Each round of the game draws from its own, harder, list. */
export const rounds = ["easy", "medium", "hard", "final"] as const;
export type Round = (typeof rounds)[number];

export const questions: Record<Round, Question[]> = {
  easy: [
    {
      question: "What does an auctioneer bang to end the bidding?",
      answers: ["A gavel", "A tambourine", "A stapler", "A front door"],
      fact: "Plenty of auctioneers use a small block with no handle instead.",
    },
    {
      question: "“Going once, going twice…” What comes next?",
      answers: ["Sold!", "Snap!", "Bingo!", "Timber!"],
      fact: "It gives everyone a fair last chance to bid.",
    },
    {
      question: "What is each item in an auction called?",
      answers: ["A lot", "A plot", "A slot", "A pot"],
      fact: "One lot can be a single garage or a whole street.",
    },
    {
      question: "What is the lowest price a seller will accept called?",
      answers: ["The reserve", "The premium", "The deposit", "The increment"],
      fact: "It’s normally kept between the seller and the auctioneer.",
    },
    {
      question: "Where will a bidder find the title, searches and contract?",
      answers: [
        "The legal pack",
        "The backpack",
        "The ice pack",
        "The six-pack",
      ],
      fact: "Bidders should have a solicitor check it before the auction.",
    },
    {
      question: "The reserve has been met. Who gets the lot?",
      answers: [
        "The highest bidder",
        "The loudest bidder",
        "The first bidder",
        "The best-dressed bidder",
      ],
      fact: "Nice shoes are optional.",
    },
    {
      question: "What do bidders in the room often hold up to bid?",
      answers: [
        "A numbered paddle",
        "An umbrella",
        "A house key",
        "A red card",
      ],
      fact: "The number tells the auctioneer who is bidding.",
    },
    {
      question: "What is the list of everything for sale called?",
      answers: ["The catalogue", "The menu", "The register", "The playlist"],
      fact: "Property catalogues usually come out a few weeks before the sale.",
    },
    {
      question:
        "Bidding stops well below the reserve. What happens to the lot?",
      answers: [
        "It goes unsold",
        "The last bidder gets it",
        "The auctioneer buys it",
        "Everyone chips in",
      ],
      fact: "Many unsold lots find a buyer soon after the auction.",
    },
    {
      question: "The bid is £200,000, rising in £5,000 steps. What’s next?",
      answers: ["£205,000", "£200,005", "£250,000", "£200,500"],
      fact: "The auctioneer decides the steps, called increments.",
    },
    {
      question: "Which TV show follows homes bought at auction and done up?",
      answers: [
        "Homes Under the Hammer",
        "Grand Designs",
        "Escape to the Country",
        "Location, Location, Location",
      ],
      fact: "It has been on the BBC since 2003.",
    },
    {
      question: "What is a proxy bid?",
      answers: [
        "A bid made on your behalf",
        "A bid made by mistake",
        "A bid of exactly £1",
        "A bid made after the sale",
      ],
      fact: "You set your limit, and someone bids up to it for you.",
    },
    {
      question: "Which auction house did James Christie found in 1766?",
      answers: ["Christie’s", "Sotheby’s", "Bonhams", "James & Sons"],
      fact: "Sotheby’s is older still, dating from 1744.",
    },
    {
      question: "What should a sensible bidder decide before the auction?",
      answers: [
        "Their maximum bid",
        "Their victory dance",
        "The reserve price",
        "The hammer’s name",
      ],
      fact: "Fees and tax come on top of the bid, so allow for those too.",
    },
    {
      question: "What is the winning bid also known as?",
      answers: [
        "The hammer price",
        "The nail price",
        "The guide price",
        "The ladder price",
      ],
      fact: "It’s the price when the hammer falls, before any fees.",
    },
    {
      question: "What does a guide price give bidders?",
      answers: [
        "An idea of the likely price",
        "The exact final price",
        "Directions to the property",
        "The seller’s phone number",
      ],
      fact: "The final price can still end up well above it.",
    },
    {
      question: "What is the seller of a property often called?",
      answers: ["The vendor", "The vandal", "The bidder", "The tenant"],
      fact: "You’ll see the word all over auction paperwork.",
    },
    {
      question:
        "At a traditional auction, when does the winner pay the deposit?",
      answers: [
        "On the day",
        "After a month",
        "Once they’ve moved in",
        "When they feel ready",
      ],
      fact: "So bidders need the money ready before they raise a hand.",
    },
    {
      question: "What is a bidding war?",
      answers: [
        "Bidders pushing up the price",
        "Two auctions on one day",
        "A fight over parking",
        "A row about the reserve",
      ],
      fact: "Great news for the seller, less so for the winner’s wallet.",
    },
    {
      question: "What does it mean if a house is “going under the hammer”?",
      answers: [
        "It’s being auctioned",
        "It’s being demolished",
        "It’s being repaired",
        "It’s being repossessed",
      ],
      fact: "The hammer is another name for the gavel.",
    },
    {
      question: "Which online auction site began in 1995 as AuctionWeb?",
      answers: ["eBay", "Amazon", "Rightmove", "Gumtree"],
      fact: "One of its first sales was a broken laser pointer.",
    },
    {
      question: "What does a freehold house come with?",
      answers: [
        "The land it stands on",
        "Free furniture",
        "Free council tax",
        "A free garage",
      ],
      fact: "With a leasehold, you own it for a set number of years.",
    },
    {
      question: "What should a bidder do before auction day?",
      answers: [
        "View the property",
        "Paint the property",
        "Move in early",
        "Tell rivals their limit",
      ],
      fact: "Most auctioneers arrange set viewing times.",
    },
    {
      question: "What does a building survey tell a buyer about?",
      answers: [
        "The property’s condition",
        "The neighbours’ jobs",
        "The seller’s reserve",
        "The bidders’ budgets",
      ],
      fact: "It’s best done before the auction, as it’s too late afterwards.",
    },
    {
      question: "What will an auctioneer want to see before you bid?",
      answers: [
        "Proof of who you are",
        "Your holiday photos",
        "Your school reports",
        "Your best poker face",
      ],
      fact: "A passport or driving licence usually does the job.",
    },
    {
      question: "The auctioneer says “Do I hear £300,000?” What do they want?",
      answers: [
        "A bid of £300,000",
        "A bid of £3",
        "Total silence",
        "A better microphone",
      ],
      fact: "If nobody bites, they may ask for a smaller step up.",
    },
    {
      question: "What does “sold as seen” mean?",
      answers: [
        "In its current condition",
        "With a full guarantee",
        "Only if you’ve visited",
        "With all repairs done",
      ],
      fact: "What you see is what you get, damp and all.",
    },
    {
      question:
        "Your limit is £300,000 and the bid is £310,000. What should you do?",
      answers: [
        "Stop bidding",
        "Bid £320,000",
        "Bid £310,001",
        "Shout at the winner",
      ],
      fact: "There’s always another lot, and another auction.",
    },
    {
      question: "What is the stand an auctioneer speaks from called?",
      answers: ["A rostrum", "A rosette", "A roster", "A rotunda"],
      fact: "You can see one on the hill above.",
    },
    {
      question: "Who should check the legal paperwork for a bidder?",
      answers: [
        "A solicitor",
        "A plumber",
        "The underbidder",
        "A removal firm",
      ],
      fact: "Problems are much cheaper to find before the hammer falls.",
    },
    {
      question: "What is the underbidder?",
      answers: [
        "The second-highest bidder",
        "The lowest bidder",
        "A bidder in the basement",
        "The auctioneer’s assistant",
      ],
      fact: "They may get a call if the winner drops out.",
    },
    {
      question: "What does “vacant possession” mean?",
      answers: [
        "Empty when you complete",
        "Haunted",
        "Tenants are included",
        "It has no windows",
      ],
      fact: "Rubbish and old furniture should normally be gone too.",
    },
    {
      question: "A lot is sold with a sitting tenant. What does the buyer get?",
      answers: [
        "Someone already renting it",
        "A free sofa",
        "A house-sitter",
        "A comfy armchair",
      ],
      fact: "The buyer becomes the new landlord.",
    },
    {
      question: "What does a mid-terraced house share with its neighbours?",
      answers: [
        "Its side walls",
        "Its front door",
        "Its kitchen",
        "Its postcode lottery ticket",
      ],
      fact: "These are known as party walls.",
    },
    {
      question:
        "The hammer falls at £100,000, plus a 2% buyer’s fee. How much is the fee?",
      answers: ["£2,000", "£200", "£20,000", "£1,002"],
      fact: "Always read the small print for fees like this.",
    },
    {
      question: "What is an auctioneer warning you about with “fair warning”?",
      answers: [
        "The hammer is about to fall",
        "The building is on fire",
        "Your bid is too high",
        "Lunch is nearly over",
      ],
      fact: "It’s your last chance to bid.",
    },
    {
      question:
        "You scratch your nose during the bidding. Have you bought a house?",
      answers: [
        "Almost certainly not",
        "Yes, always",
        "Only on Tuesdays",
        "Yes, if it’s the left side",
      ],
      fact: "Auctioneers know a bid from an itch, and will check if unsure.",
    },
    {
      question: "What does it mean to buy “sight unseen”?",
      answers: [
        "Without viewing it first",
        "With your eyes closed",
        "At night",
        "Without telling anyone",
      ],
      fact: "It’s a gamble, even with good photos.",
    },
    {
      question:
        "Which is the best rating on an Energy Performance Certificate?",
      answers: ["Band A", "Band G", "Band E", "Band Z"],
      fact: "The scale runs down to G, the least efficient.",
    },
    {
      question: "What is the opening bid?",
      answers: [
        "The first bid",
        "The highest bid",
        "The winning bid",
        "A bid on a door",
      ],
      fact: "It’s often well below the guide price.",
    },
  ],

  medium: [
    {
      question:
        "How much deposit does a buyer usually pay at a traditional auction?",
      answers: ["10%", "1%", "25%", "50%"],
      fact: "Many auctioneers also set a minimum amount for cheaper lots.",
    },
    {
      question:
        "The guide is a single figure. How close to it must the reserve be, under advertising rulings?",
      answers: ["Within 10%", "Within 1%", "Within 25%", "Within 50%"],
      fact: "If the guide is a range, the reserve has to fall inside it.",
    },
    {
      question:
        "When is completion under the Common Auction Conditions, if no date is given?",
      answers: [
        "After 20 business days",
        "After 5 business days",
        "After 60 business days",
        "After 6 months",
      ],
      fact: "The special conditions can set a different date.",
    },
    {
      question: "What does an addendum tell bidders about?",
      answers: [
        "Late changes to the details",
        "Who else is bidding",
        "The seller’s reserve",
        "Results of the last sale",
      ],
      fact: "Auctioneers point bidders to it before the sale starts.",
    },
    {
      question: "In law, what is a bid?",
      answers: [
        "An offer",
        "An acceptance",
        "A completed contract",
        "A deposit",
      ],
      fact: "The auctioneer accepts it by bringing down the hammer.",
    },
    {
      question: "What happens to the price in a Dutch auction?",
      answers: [
        "It starts high and falls",
        "It starts low and rises",
        "It never changes",
        "It’s drawn from a hat",
      ],
      fact: "The first person to accept the price wins. It’s used to sell flowers.",
    },
    {
      question:
        "What does the winner of a conditional auction usually pay first?",
      answers: [
        "A reservation fee",
        "The full price",
        "The seller’s mortgage",
        "The first year’s rent",
      ],
      fact: "Contracts aren’t exchanged until later, unlike a traditional sale.",
    },
    {
      question:
        "How long does the modern method of auction usually allow to exchange and complete?",
      answers: ["56 days", "7 days", "14 days", "365 days"],
      fact: "That’s normally 28 days to exchange, then 28 more to complete.",
    },
    {
      question: "A lot is marked “sold prior”. What happened?",
      answers: [
        "It sold before the auction",
        "It sold to a monastery",
        "It sold at the last auction",
        "It failed to sell",
      ],
      fact: "Sellers can accept an early offer, so keen buyers should ask.",
    },
    {
      question:
        "The special and general conditions disagree. Which normally wins?",
      answers: [
        "The special conditions",
        "The general conditions",
        "Whichever is longer",
        "Neither, so the sale is void",
      ],
      fact: "Special conditions are written for that one lot, so read them closely.",
    },
    {
      question: "Who does the auctioneer mainly act for?",
      answers: ["The seller", "The buyer", "The lender", "The Land Registry"],
      fact: "They must still treat bidders fairly and not mislead them.",
    },
    {
      question: "Why must property auctioneers check a buyer’s identity?",
      answers: [
        "Money laundering rules",
        "Building regulations",
        "Planning law",
        "The Highway Code",
      ],
      fact: "Sellers have to be checked too.",
    },
    {
      question:
        "In England, how long after completion must a stamp duty return be filed?",
      answers: ["14 days", "7 days", "60 days", "90 days"],
      fact: "It was 30 days until March 2019.",
    },
    {
      question: "What do buyers in Wales pay instead of Stamp Duty Land Tax?",
      answers: [
        "Land Transaction Tax",
        "Land and Buildings Transaction Tax",
        "Welsh Property Levy",
        "Nothing at all",
      ],
      fact: "Land and Buildings Transaction Tax is the Scottish version.",
    },
    {
      question: "How long does an Energy Performance Certificate last?",
      answers: ["10 years", "1 year", "5 years", "25 years"],
      fact: "Most homes need one to be marketed, and auctions are no exception.",
    },
    {
      question:
        "Bidding stops just short of the reserve. What can the auctioneer do?",
      answers: [
        "Refer the bid to the seller",
        "Sell without asking",
        "Fine the last bidder",
        "Add the difference themselves",
      ],
      fact: "The seller can then agree to the bid, or turn it down.",
    },
    {
      question: "What is a buyer’s premium?",
      answers: [
        "A fee added to the hammer price",
        "A discount for paying early",
        "A bonus paid to the seller",
        "Insurance for the building",
      ],
      fact: "It has to be made clear to bidders before the sale.",
    },
    {
      question:
        "Someone bids in the last seconds of a timed online auction. What usually happens?",
      answers: [
        "The clock is extended",
        "The bid is refused",
        "The price doubles",
        "The sale is cancelled",
      ],
      fact: "It stops people winning with a last-second bid, known as sniping.",
    },
    {
      question: "What is a bid taken “off the wall”?",
      answers: [
        "One the auctioneer made up",
        "One sent by post",
        "One made by a builder",
        "One from outside the room",
      ],
      fact: "It’s also called a chandelier bid.",
    },
    {
      question: "What is a commission bid?",
      answers: [
        "One left with the auctioneer in advance",
        "One that pays the auctioneer extra",
        "One made by an estate agent",
        "One that can’t be beaten",
      ],
      fact: "The auctioneer bids for the absent buyer, up to their limit.",
    },
    {
      question:
        "A buyer exchanges at auction but never completes. What do they usually lose?",
      answers: [
        "Their deposit",
        "Their driving licence",
        "Nothing",
        "Their right to vote",
      ],
      fact: "The seller may also claim any loss when the property is resold.",
    },
    {
      question: "What does a local authority search reveal?",
      answers: [
        "Planning and road matters",
        "The seller’s debts",
        "The neighbours’ incomes",
        "The property’s last survey",
      ],
      fact: "The answers come from the local council.",
    },
    {
      question: "Who keeps the register of who owns land in England and Wales?",
      answers: [
        "HM Land Registry",
        "HM Treasury",
        "Companies House",
        "The Valuation Office Agency",
      ],
      fact: "Anyone can pay a small fee for a copy of a title.",
    },
    {
      question: "What is a bridging loan?",
      answers: [
        "Short-term finance",
        "A grant for bridges",
        "A 40-year mortgage",
        "A loan from the seller",
      ],
      fact: "Auction buyers often use one to complete on time.",
    },
    {
      question: "Who usually appoints an LPA receiver to sell a property?",
      answers: ["The lender", "The tenant", "The council", "The auctioneer"],
      fact: "LPA stands for the Law of Property Act 1925.",
    },
    {
      question:
        "What needs to be granted before most executors can complete a sale?",
      answers: [
        "Probate",
        "Planning permission",
        "A mortgage",
        "A demolition order",
      ],
      fact: "Look out for this one in the special conditions.",
    },
    {
      question: "What does the “C” in RICS stand for?",
      answers: ["Chartered", "Certified", "Commercial", "Conveyancing"],
      fact: "It’s the Royal Institution of Chartered Surveyors.",
    },
    {
      question: "NAVA is a body for auctioneers and who else?",
      answers: ["Valuers", "Vendors", "Vets", "Vicars"],
      fact: "It’s the National Association of Valuers and Auctioneers.",
    },
    {
      question: "What does The Property Ombudsman do?",
      answers: [
        "Settles complaints about agents",
        "Sets house prices",
        "Grants planning permission",
        "Trains surveyors",
      ],
      fact: "Estate agents have to belong to an approved redress scheme.",
    },
    {
      question: "What is the usual open auction, where bids go up, known as?",
      answers: [
        "An English auction",
        "A French auction",
        "A Swiss auction",
        "A Spanish auction",
      ],
      fact: "It’s the kind you’ll see in most salerooms.",
    },
    {
      question: "Why should bidders be wary of a very short lease?",
      answers: [
        "It can be hard to mortgage",
        "It can’t be sold",
        "It doubles council tax",
        "It bans pets by law",
      ],
      fact: "Extending a lease can also be expensive.",
    },
    {
      question: "What is a flying freehold?",
      answers: [
        "Part that sits over someone else’s land",
        "A home near an airport",
        "A house on stilts",
        "A freehold sold within a day",
      ],
      fact: "A room above a shared passage is a common example.",
    },
    {
      question: "What does a restrictive covenant do?",
      answers: [
        "Limits how land can be used",
        "Limits who can bid",
        "Fixes the sale price",
        "Freezes the ground rent",
      ],
      fact: "Some are very old, and can still be enforced.",
    },
    {
      question: "What is an easement?",
      answers: [
        "A right over someone else’s land",
        "A discount on stamp duty",
        "A relaxed planning rule",
        "A gap between two lots",
      ],
      fact: "A right of way is the best-known kind.",
    },
    {
      question:
        "A seller has “opted to tax” a commercial lot. What may be added to the price?",
      answers: ["VAT", "Income tax", "Inheritance tax", "Council tax"],
      fact: "On a big lot that’s a costly thing to miss.",
    },
    {
      question: "What does an overage clause give the seller?",
      answers: [
        "A share of future gains",
        "Extra time to move out",
        "A higher deposit",
        "The right to buy it back",
      ],
      fact: "It’s common on land that might get planning permission.",
    },
    {
      question: "What does HMO stand for?",
      answers: [
        "House in multiple occupation",
        "Home mortgage option",
        "House marketed online",
        "Heritage managed object",
      ],
      fact: "Many of them need a licence from the council.",
    },
    {
      question: "Which plant is most likely to worry a mortgage lender?",
      answers: [
        "Japanese knotweed",
        "English lavender",
        "Common ivy",
        "Stinging nettles",
      ],
      fact: "Lenders often want a professional treatment plan.",
    },
    {
      question: "What is a peppercorn rent?",
      answers: [
        "A token or nominal rent",
        "Rent paid in food",
        "Rent on a restaurant",
        "Rent paid every week",
      ],
      fact: "It keeps the lease valid without any real money changing hands.",
    },
    {
      question: "In a sealed-bid sale, what can’t bidders see?",
      answers: [
        "Each other’s bids",
        "The property",
        "The address",
        "The deadline",
      ],
      fact: "Everyone puts in their best offer by a set time.",
    },
  ],

  hard: [
    {
      question:
        "What must auction conditions say, under the Sale of Land by Auction Act 1867?",
      answers: [
        "Whether there is a reserve",
        "How much the reserve is",
        "Why the seller is selling",
        "Who the last owner was",
      ],
      fact: "They must also say if the seller has reserved a right to bid.",
    },
    {
      question: "What did the case of Payne v Cave decide a bidder can do?",
      answers: [
        "Withdraw before the hammer falls",
        "Withdraw after the hammer falls",
        "Inspect the seller’s accounts",
        "Demand to see the reserve",
      ],
      fact: "A bid is only an offer, so it can be taken back until it’s accepted.",
    },
    {
      question:
        "In Harris v Nickerson, a bidder travelled to a sale but the lots were withdrawn. What did he win?",
      answers: [
        "Nothing",
        "His travel costs",
        "The lots",
        "Double his travel costs",
      ],
      fact: "Advertising an auction isn’t a promise that the lots will be sold.",
    },
    {
      question:
        "In Barry v Davies, a lot offered without reserve was held back because bids were low. Who was liable?",
      answers: [
        "The auctioneer",
        "The highest bidder",
        "The underbidder",
        "Nobody",
      ],
      fact: "“Without reserve” is a promise to sell to the highest genuine bidder.",
    },
    {
      question: "What does the Auctions (Bidding Agreements) Act 1927 target?",
      answers: [
        "Dealers paying rivals not to bid",
        "Auctions held on Sundays",
        "Bids made by telephone",
        "Auctioneers talking too fast",
      ],
      fact: "Groups of dealers who do this are known as a ring.",
    },
    {
      question:
        "What are the conditions of an auction sale called in Scotland?",
      answers: [
        "Articles of roup",
        "Deeds of croft",
        "Letters of kirk",
        "Rules of ceilidh",
      ],
      fact: "Roup is an old Scots word for an auction.",
    },
    {
      question:
        "Land contracts normally need signed writing. Which sale is exempt, under a 1989 Act?",
      answers: [
        "A public auction",
        "A sale to a relative",
        "A sale under £50,000",
        "A sale of farmland",
      ],
      fact: "That’s why the contract is made as soon as the hammer falls.",
    },
    {
      question:
        "Which Act replaced the 2008 unfair trading regulations in April 2025?",
      answers: [
        "Digital Markets, Competition and Consumers Act",
        "Consumer Rights Act",
        "Renters’ Rights Act",
        "Estate Agents Act",
      ],
      fact: "Leaving out material information can breach it.",
    },
    {
      question:
        "What must an agent disclose under section 21 of the Estate Agents Act 1979?",
      answers: [
        "A personal interest in the property",
        "The number of viewings",
        "Their annual turnover",
        "The seller’s mortgage balance",
      ],
      fact: "They must do so before negotiating with anyone.",
    },
    {
      question: "When did bidding end in an old candle auction?",
      answers: [
        "When the flame went out",
        "When the candle was lit",
        "When wax hit the table",
        "When someone blew it out",
      ],
      fact: "Samuel Pepys wrote about seeing ships sold this way.",
    },
    {
      question: "What does the winner pay in a Vickrey auction?",
      answers: [
        "The second-highest bid",
        "Their own bid",
        "The average bid",
        "The lowest bid",
      ],
      fact: "Bids are sealed, and it pays to bid what you think it’s worth.",
    },
    {
      question: "Who auctioned off the Roman Empire in AD 193?",
      answers: [
        "The Praetorian Guard",
        "The Senate",
        "The Vestal Virgins",
        "Julius Caesar",
      ],
      fact: "Didius Julianus won. He was killed about nine weeks later.",
    },
    {
      question:
        "Before a block of flats is auctioned, who may have a right of first refusal?",
      answers: [
        "The tenants",
        "The council",
        "The neighbours",
        "The managing agent",
      ],
      fact: "It comes from the Landlord and Tenant Act 1987.",
    },
    {
      question: "Who supervises estate agency businesses for money laundering?",
      answers: ["HMRC", "Ofcom", "The Land Registry", "The Bank of England"],
      fact: "Trading without registering is a criminal offence.",
    },
    {
      question:
        "Under the Common Auction Conditions, how high can the seller bid?",
      answers: [
        "Below the reserve only",
        "Up to double the reserve",
        "As high as they like",
        "Up to the guide price plus 10%",
      ],
      fact: "They can’t bid at the reserve or above it.",
    },
    {
      question:
        "Roman auctions were held “sub hasta”. What were they held under?",
      answers: ["A spear", "A statue", "An olive tree", "A bridge"],
      fact: "The spear showed that a sale had public authority.",
    },
    {
      question: "The word “auction” comes from the Latin for what?",
      answers: ["Increase", "Shout", "Hammer", "Bargain"],
      fact: "The Latin word is “augere”.",
    },
    {
      question: "What is the “winner’s curse”?",
      answers: [
        "Paying more than it’s worth",
        "Losing the deposit",
        "Winning two lots at once",
        "Never winning again",
      ],
      fact: "The keenest bidder is often the one who guessed too high.",
    },
    {
      question: "Which Act covers auctions of goods, such as furniture?",
      answers: [
        "Sale of Goods Act 1979",
        "Estate Agents Act 1979",
        "Law of Property Act 1925",
        "Housing Act 1988",
      ],
      fact: "Section 57 says the sale is complete when the hammer falls.",
    },
    {
      question: "What does TOGC stand for in the special conditions?",
      answers: [
        "Transfer of a going concern",
        "Terms of general contract",
        "Title on grant of consent",
        "Tenancy of ground and cellar",
      ],
      fact: "If a sale qualifies, no VAT is charged on it.",
    },
    {
      question:
        "How long must a squatter usually occupy registered land before applying to own it?",
      answers: ["10 years", "2 years", "5 years", "30 years"],
      fact: "The owner is then told, and can object.",
    },
    {
      question: "What could chancel repair liability make a homeowner pay for?",
      answers: [
        "Church repairs",
        "Canal repairs",
        "Castle repairs",
        "Chimney repairs",
      ],
      fact: "It dates back to medieval times.",
    },
    {
      question: "What is a Section 106 agreement about?",
      answers: [
        "Planning obligations",
        "Party walls",
        "Rent arrears",
        "Auction fees",
      ],
      fact: "It’s made with the council, often to fund affordable homes.",
    },
    {
      question: "Who answers the enquiries on form CON29?",
      answers: [
        "The local authority",
        "The seller",
        "The auctioneer",
        "The mortgage lender",
      ],
      fact: "It covers things like road schemes and planning decisions.",
    },
    {
      question: "Who receives a suspicious activity report?",
      answers: [
        "National Crime Agency",
        "Financial Ombudsman",
        "The Land Registry",
        "Trading Standards",
      ],
      fact: "Tipping off the person it’s about can be a crime.",
    },
    {
      question:
        "What’s the most ground rent allowed on most new long home leases since June 2022?",
      answers: [
        "A peppercorn",
        "£250 a year",
        "£10 a year",
        "0.1% of the value",
      ],
      fact: "In practice, that means nothing at all.",
    },
    {
      question:
        "What is the lowest EPC rating most rented homes can have in England and Wales?",
      answers: ["Band E", "Band C", "Band D", "Band G"],
      fact: "The government plans a tougher standard from 2030.",
    },
    {
      question: "What does possessory title usually suggest about the owner?",
      answers: [
        "They can’t fully prove ownership",
        "They live there full-time",
        "They have paid off the mortgage",
        "They share it with a tenant",
      ],
      fact: "The deeds may be lost, or the land may have been claimed by use.",
    },
    {
      question:
        "Which city has what’s said to be the world’s oldest auction house?",
      answers: ["Stockholm", "London", "Vienna", "Paris"],
      fact: "Stockholms Auktionsverk is older than both Sotheby’s and Christie’s.",
    },
    {
      question:
        "A buyer misses completion under the Common Auction Conditions. How long does a notice to complete give them?",
      answers: [
        "10 business days",
        "2 business days",
        "30 business days",
        "60 business days",
      ],
      fact: "The seller has to be ready to complete before serving it.",
    },
  ],

  final: [
    {
      question:
        "Flats are to be auctioned. When must tenants be served a first refusal notice under section 5B?",
      answers: [
        "4 to 6 months before",
        "1 to 2 months before",
        "2 to 4 months before",
        "9 to 12 months before",
      ],
      fact: "It’s section 5B of the Landlord and Tenant Act 1987.",
    },
    {
      question:
        "The seller of land has reserved a right to bid. Who may use it under the 1867 Act?",
      answers: [
        "The seller or one person for them",
        "The seller and up to three others",
        "Only the seller’s solicitor",
        "Anyone the seller chooses",
      ],
      fact: "It’s section 6 of the Sale of Land by Auction Act 1867.",
    },
    {
      question: "What was being auctioned in the case of Barry v Davies?",
      answers: [
        "Engine analysers",
        "Dairy cows",
        "Terraced houses",
        "Grandfather clocks",
      ],
      fact: "Two of them, for which Mr Barry bid £200 each.",
    },
    {
      question: "In which year was the case of Payne v Cave decided?",
      answers: ["1789", "1689", "1889", "1989"],
      fact: "The French Revolution began that summer.",
    },
    {
      question:
        "What is the longest prison sentence for a dealer in an illegal bidding ring?",
      answers: ["2 years", "6 months", "5 years", "10 years"],
      fact: "It was set by the Auctions (Bidding Agreements) Act 1969.",
    },
    {
      question:
        "After how many years can possessory freehold title normally be upgraded to absolute?",
      answers: ["12 years", "6 years", "20 years", "30 years"],
      fact: "It’s in section 62 of the Land Registration Act 2002.",
    },
    {
      question: "In which year was Stockholms Auktionsverk founded?",
      answers: ["1674", "1574", "1774", "1874"],
      fact: "It had a monopoly on auctions in the city until 1972.",
    },
    {
      question:
        "Who was the losing bidder when the Roman Empire was auctioned?",
      answers: ["Sulpicianus", "Severus", "Pertinax", "Commodus"],
      fact: "He was the father-in-law of the emperor who had just been killed.",
    },
    {
      question: "What was sold at the first Sotheby’s auction?",
      answers: ["Books", "Paintings", "Racehorses", "Furniture"],
      fact: "Its founder, Samuel Baker, was a bookseller.",
    },
    {
      question:
        "What was the hammer price of Leonardo’s Salvator Mundi, before fees?",
      answers: ["$400 million", "$300 million", "$350 million", "$500 million"],
      fact: "Fees took the total to $450.3 million at Christie’s in 2017.",
    },
  ],
};
