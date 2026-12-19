import {
    AllClassicCards,
    BasicCardID, CardID,
    EventCardID,
    getCardById,
    IBuyInfo,
    IEra,
    Region,
    ValidRegion,
} from "../../types/core";
import { getAllExtensions } from "../../extensions/registry";
import {
    chooseDiscard,
    IChooseDiscardArg,
    IChooseEventArg, IChooseHandArg, ICommentArg,
    IPayAdditionalCostArgs,
    IPeekArgs,
    IPlayCardInfo,
    IShowBoardStatusProps, IShowCompetitionResultArgs, ITargetChooseArgs, IUpdateSlotProps
} from "../../game/moves";
import {argChangePlayerSettingHOF, argChooseRegionHOF, argSetupGameModeHOF, LocaleSettings, moveHOF} from "./common";
import buyCard from "../../components/buy-card";

const chose = " chose "
const cards = {
    "B01": "Literary Film",
    "B02": "Commercial Film",
    "B03": "B-Movie",
    "B04": "Bad Film",
    "B05": "Classic Film",
    "B06": "Deficit Film",
    "B07": "Fund",
    'E01': 'Establishment of Hollywood',
    'E02': 'World War I',
    'E03': 'Avant-garde',
    'E04': 'Academy Award',
    'E05': 'Paramount Judgement',
    'E06': 'Cannes International Film  Festival',
    'E07': 'LES CHAIERS DU CINEMA',
    'E08': 'Khrushchev\'s "unfreeze"',
    'E09': 'Rising of Bollywood',
    'E10': 'Dismantling of HAYS CODE',
    'E11': 'Film Authorship',
    'E12': 'New Wave of Film',
    'E13': 'Globalization',
    'E14': 'New Media',
    '1101': 'D.W.Griffith',
    '1102': 'Thomas Edison',
    '1103': 'Intolerance, 1916',
    '1104': 'The Great Train Robbery, 1903',
    '1105': 'The Jazz Singer, 1927',
    '1106': 'The General, 1926',
    '1107': 'The Gold Rush, 1925',
    '1108': 'Nanook of the North, 1922',
    '1109': 'King Kong, 1933',
    '1110': 'Greed, 1924',
    '1201': 'Georges Méliès',
    '1202': 'Lumière Brothers',
    '1203': 'Expressionism',
    '1204': 'Swedish School',
    '1205': 'Nosferatu',
    '1206': 'The Passion of the Joan of Arc,1928',
    '1207': 'A Trip to the Moon, 1902',
    '1208': 'Fantomas, 1913',
    '1209': 'The Phantom Carriage, 1921',
    '1210': 'Employees Leaving the Lumière Factory, 1885',
    '1211': 'The Assassination of the Duke of Guise, 1908',
    '1301': 'Montage School',
    '1302': 'Sergei M. Eisenstein',
    '1303': 'Kino Eye',
    '1304': 'Mother, 1926',
    '1305': 'Battleship Potemkin, 1925',
    '1306': 'Man with a Movie Camera1929',
    '1307': 'Father Sergius, 1918',
    '1308': 'Earth, 1930',
    '2101': 'Classic Hollywood',
    '2102': 'John Ford',
    '2103': 'Alfred Hitchcock',
    '2104': 'Film Noir',
    '2105': 'Orson Welles',
    '2106': 'Gone With the Wind',
    '2107': 'Stagecoach',
    '2108': 'Singin\' in the Rain',
    '2109': 'Citizen Kane',
    '2110': 'White Heat',
    '2111': 'Sunset Blvid',
    '2112': 'Ben-hur',
    '2113': 'The Maltese Falcon',
    '2114': 'Vertigo',
    '2201': 'Neorealism',
    '2202': 'Federico Fellini',
    '2203': 'David Lean',
    '2204': 'Poetic Realism',
    '2205': 'Jean Renoir',
    '2206': 'The Rules of the Game',
    '2207': 'The Bicycle Thieves',
    '2208': 'M',
    '2209': 'The Road',
    '2210': 'Diary of a Country Priest',
    '2211': 'Napoleon',
    '2212': 'Daybreak',
    '2213': 'The Wages of Fear',
    '2214': 'Lawrence of Arabia',
    '2301': 'Socialist Realism',
    '2302': 'Mikhail Kalatozov',
    '2303': 'Chapaev',
    '2304': 'Ballad of a Solider',
    '2305': 'The Cranes are Flying',
    '2306': 'Canal',
    '2307': 'Shadows of Forgotten Ancestors',
    '2308': 'The Young Guard',
    '2309': 'Alexander Nevsky, 1938',
    '2401': 'Akira Kurosawa',
    '2402': 'Chusheng Cai',
    '2403': 'Spring in a small town',
    '2404': 'The Spring River Flows East',
    '2405': 'Alam Ara',
    '2406': 'Seven Samurai',
    '2407': 'Pather Panchali',
    '2408': 'The Goddess',
    '2409': 'Godzilla',
    '2410': 'This Life of Mine',
    '2411': 'Tokyo Story',
    '3101': 'New Hollywood',
    '3102': 'Steven Spielberg',
    '3103': 'The Godfather',
    '3104': 'Star War',
    '3105': 'New York School',
    '3106': 'Martin Scorsese',
    '3107': 'Roger Corman',
    '3108': 'Titanic',
    '3109': '2001: A Space Odyssey',
    '3110': 'The Exorcist',
    '3111': 'Bonnie and Clyde',
    '3112': 'Taxi Driver',
    '3113': 'Raiders of the Lost Ark',
    '3114': 'The Longest Yard',
    '3115': 'Butch Cassidy and the Sundance Kid',
    '3116': 'The Shining',
    '3201': 'New Wave',
    '3202': 'Francois Truffaut',
    '3203': 'Ingmar Bergman',
    '3204': 'Left Bank Group',
    '3205': 'The Godsun',
    '3206': 'Fitzcarraldo',
    '3207': 'Last Year at Marienbad',
    '3208': 'Eight and a Half',
    '3209': 'Jules and Jim',
    '3210': 'Golden Eye',
    '3211': 'The Adventure',
    '3212': 'Persona',
    '3213': 'Kes',
    '3301': 'Andrei Tarkovsky',
    '3302': 'Sergi Bondarchuk',
    '3303': 'Three Colors: Blue',
    '3304': 'Poem movie',
    '3305': 'War and peace',
    '3306': 'Underground',
    '3307': 'Office Romance',
    '3308': 'The Red and the White',
    '3309': 'Solaris',
    '3310': 'Triumph Over Violence',
    '3311': 'The Diamond Arm',
    '3312': 'Marketa Lazarova',
    '3401': 'Zhang Yimou',
    '3402': 'Kar Wai Wong',
    '3403': 'Abbas Kiarostami',
    '3404': 'Farwell My Concubine',
    '3405': 'Chungking Express',
    '3406': 'A Better Tomorrow',
    '3407': 'Sholay',
    '3408': 'Red Sorghum',
    '3409': 'Hibiscus Town',
    '3410': 'A Touch of Zen',
    '3411': 'Seopyeonje',
    '3412': 'The Scent of Green Papaya',
    '3413': 'The Boys from Fengkuei',
    '3414': 'Taste of Cherry',
    '4001': 'French Impressionism',
    '4002': 'Masala Film',
    '4003': 'American Independent Film',
    '4004': 'Polish School',
    '4005': 'Modernist Film',
    '4006': 'Third Cinema',
    '4007': 'Kitchen Sink Film',
    '4008': 'High-Concept Film',
	
    '5001': 'Silent Film',
	'5002': 'West Film',
	'5003': 'Brighton School',
	'5004': 'Experimental Film',

    '5201': 'Plague Film School',
    '5202': 'Spaghetti Western',
    '5203': 'Epic Film',
    '5204': 'Drama Film School',
    '5205': 'Chocolate School',

    '5206': 'Star System',
    '5207': 'Interior Drama Film',
    '5208': 'Black Wave',
    '5209': 'Martial Arts Film',

    '52681': 'Essay Film',
    '52682': 'Berlin School',
    '52683': 'Mexican Film',
    '52684': 'Sun Tribe Film',

    '52691': 'Tech: Stop Motion',
    '52692': 'Tech: Stunt Film',
    '52693': 'Tech: Sound Film',
    '52694': 'Tech: Technicolor',

    '52701': 'Tech: Zoom Lens',
    '52702': 'Tech: 3D Film',

    '6001': 'New Drama',
    '6002': 'Czechoslovak Film',
    'enableSchoolExtensionDawn': 'Enable Daybreak Extension',
    '6003': 'New Czechoslovak Film',
	'6004': 'Auteur film',

    '6111': 'The Birth of a Nation',
    '6121': "Baby's Lunch",
    '6131': "The Cameraman's Revenge",
    '6211': 'Stanley Donen',
    '6213': 'William Wyler',
    '6212': 'Touch of Evil',
    '6221': 'Jean Vigo',
    '6222': 'Zero for Conduct',
    '6231': 'Andrzej Wajda',
    '6232': 'Knife in the Water',
    '6241': 'Solitary Island',
    '6242': 'Floating Weeds',
    '6243': 'Ishiro Honda',
    '6311': 'Stanley Kubrick',
    '6312': 'Alien',
    '6313': 'Jurassic Park',
    '6314': 'The Terminator',
    '6321': 'Jean-Pierre Melville',
    '6322': 'The Living Daylights',
    '6323': 'Wings of Desire',
    '6331': 'Emir Kusturica',
    '6332': 'Love',
    '6333': 'Ashes and Diamonds',
    '6341': 'Hou Hsiao-hsien',
    '6342': 'New Cinema',
    '6343': 'Yellow Earth',
};
const region = {
    [Region.NA] : "North America",
    [Region.WE] : "West Europe",
    [Region.EE] : "East Europe",
    [Region.ASIA] : "Asia",
    [Region.EXTENSION] : "School Extension",
    [Region.EXTENSION1] : "Muki & QM Extension",
    [Region.EXTENSION2] : "Muki Extension2",
    [Region.MONTHLY_SCHOOL] : "Monthly School",
    [Region.NONE] : "Any Region",
};
const numToValue = (value: number = 1): string => value.toString();

const argValue = {a: numToValue};

const argRegion = {
    a: (value: Region = Region.NONE): string => {
        return region[value]
    }
}
const bracketCardName = (id: string = "E02") => {
    return `【${getCardName(id)}】`
};
const era = {
    0: "Invention",
    1: "Classic",
    2: "Modern",
};
const eventName = {
    'E01': 'Every company upgrade industry or aesthetics level once',
    'E02': 'Company with highest industry level discard 1 card, Company with highest aesthetics level discard 1 card, every company get 2 deposit',
    'E03': 'Every company get its second action point (Note: Do not add action point if you already have a second one)  * If this event is discarded, also execute its effect.',
    'E04': 'Company with highest prestige buy a 【Commercial Film】and put it into hand, every company buy a 【Classic Film】 for free.',
    'E05': 'Company with no building in north america draw one card, calculate the sum of industry level, aesthetics level, industry and aesthetics marks of current school of every company, lowest company gain 3 deposits',
    'E06': 'Company with no building in west europe buy a 【Bad Film】 for free, every company buy a【Classic Film】 for free.',
    'E07': 'Every company choose one company buy a [Bad film], Any company size smaller than 5 change to 5.',
    'E08': '【Unfreeze】 slot is activated, calculate the sum of industry level, aesthetics level, industry and aesthetics marks of current school of every company, lowest company upgrade aesthetics level once',
    'E09': '【Bollywood】 slot activated, company with the lowest aesthetics level upgrade aesthetics level once, company with the lowest aesthetics level upgrade aesthetics level once.',
    'E10': 'Each company whose prestige is higher than you ,gain 4 extra prestige',
    'E11': 'Every person card in your hand, discard, deck and archive gain 4 extra prestige',
    'E12': 'Gain prestige according to your industry and aesthetics level.',
    'E13': 'If your company have 4/3/2/1 champions form different regions, gain 20/12/6/1 extra prestige',
    'E14': 'Every champion and share give you 1 extra prestige',
};

const getCardName = (cardId: string): string => {
    if (cardId in BasicCardID) {
        // @ts-ignore
        return cards[cardId];
    }
    if (cardId in AllClassicCards) {
        // @ts-ignore
        return cards[cardId.slice(1)]
    }
    if (cardId in EventCardID) {
        // @ts-ignore
        return eventName[cardId]
    }
    if (cardId.startsWith('V')) {
        const cardEra = parseInt(cardId.slice(1, 2)) - 1;
        const cardRegion = parseInt(cardId.slice(2, 3)) - 1;
        const cardRank = parseInt(cardId.slice(3, 4));
        // @ts-ignore
        return `${rank[cardRank]} ${region[cardRegion]} in ${era[cardEra]} Era`
    }
    return `unknown card${cardId}`
}
const setting: LocaleSettings = {
    mode: "Game Mode",
    team: "2V2 Team Mode",
    normal: "Complete Mode",
    newbie: "Newbie Mode",
    enableSchoolExtension: "Enable school extension",
    enableSchoolExtensionMuki: "Enable Muki school extension",
    enableSchoolExtensionMuki2: "Enable Muki school extension 2",
    enableSchoolExtensionQM: "Enable QM school extension",
    enableExtensionChaosMedia: "Enable Chaos Media extension",
    randomFirst: "Random First Player",
    fixedFirst: "Fixed First Player",
    allRandom: "Random Order",
    anonymousRandom: "Anonymous Random",
    order: "Turn Order",
    changeSetting: "Change Game Setting",
    disableUndo: "Disable Undo",
    enableSchoolExtensionDawn: "Enable Daybreak Extension",
    enableSchoolExtensionTech: "Enable Tech Innovation Extension",
    enableSchoolExtensionVisual: "Enable Visual Spectacle Extension",

    testModeCinema: "[Optional] Cinema: +1 resource, +1 prestige",
    testModeEnd180: "[Optional] Game End: 180 VP",

    customOptions: "Custom Options",

    recommendedSettings: "Recommended",
    presetClassic: "Classic Base",
    presetWild: "Wild All-In",
    presetLatest: "Latest Releases",

    extensionMode: "Extension Mode",
    extensionMode_none: "normal Extension mode",
    extensionMode_four: "4-Extension-school mode",
    extensionMode_fixed: "fixed-Extension mode",

    enableDirectedSchool: "Enable directed schools",
    directedSchool: "Directed schools",
    directedSchoolHint: "Pick schools for each era: 2 picks are both fixed; with 1 pick that school is fixed and the other is drawn at random; with no pick the era stays fully random. Directed picks ignore the industry / aesthetics and share-region constraints.",
    directedSchoolEra: "Era",
    directedSchoolNoCards: "No available schools in this era",
    directedSchoolClear: "Clear",
    directedSchoolConfirm: "OK",
};
const argSetupGameMode = argSetupGameModeHOF(chose, setting);

const argDrawnCards = {
    args: (cards:CardID[]): string => {
        return `drew ${cards.map(c=>getCardName(c))}`;
    }
}
const argConcede = {
    args: (): string => {
        return ` conceded from the game`
    }
}
const argCardName = {
    a: (value: string = "E02"): string => {
        return `${getCardName(value)}`
    }
};
const argTimes = {
    a: (value: number = 1): string => {
        if (value <= 1) {
            return `once`;
        } else {
            if (value === 2) {
                return `twice`;
            } else {
                return `${value} times`;
            }
        }
    },
}
const argPeek = {
    args: (arg: IPeekArgs[]) => {
        const a = arg[0]
        let t = "Peeked cards on top of the deck"
        a.shownCards.forEach(c => t += bracketCardName(c));
        if (a.card !== null) {
            t += `and chose ${bracketCardName(a.card)} to add to hand`
        }
        return t;
    }
}
const argShowCompetitionResult = {
    args: (arg: IShowCompetitionResultArgs[]): string => {
        let i = arg[0].info;
        let t = "CompetitionResult:"
        let progress = i.progress;
        t += `delta VP:${progress} `
        return t;
    }
}
const argShowBoardStatus = {
    args: (arg: IShowBoardStatusProps[]): string => {
        let t = "Board:";
        if (arg[0].regions.length > 0) {
            arg[0].regions.forEach((r, idx) => {
                const cardRegion: ValidRegion = idx;
                t += region[cardRegion];
                t += ':';
                if (r.legend.card !== null) {
                    t += "legend:"
                    t += bracketCardName(r.legend.card)
                }
                if (r.normal.filter(s => s.card !== null).length > 0) {
                    t += "normal:"
                    r.normal.forEach(c => {
                        if (c.card !== null) {
                            t += bracketCardName(c.card
                            )
                        }
                    })
                }
            })
        } else {
            t += "School: "
            arg[0].school.forEach(c => {
                if (c.card !== null) {
                    t += bracketCardName(c.card)
                }
            })
            t += "Film: "
            arg[0].film.forEach(c => {
                if (c.card !== null) {
                    t += bracketCardName(c.card
                    )
                }
            })
        }
        return t;
    }
}
const argBreakthrough = {
    args: (arg: IPlayCardInfo[]): string => {
        let a = arg[0]
        let t = " spent "
        if (a.res === 2) t += " 2 resources"
        if (a.res === 1) t += " 1 resource 1 deposit"
        if (a.res === 0) t += " 2 deposits"
        t += " for breakthrough"
        t += bracketCardName(a.card)
        return t
    }
}
const argPlayCard = {
    args: (arg: IPlayCardInfo[]): string => {
        let a = arg[0]
        let t = " played "
        t += bracketCardName(a.card)
        return t
    }
}
const argBuyCard = {
    args: (arg: IBuyInfo[]): string => {
        let a = arg[0]
        let t = " bought "
        t += bracketCardName(a.target);
        t += " with ";
        if (a.resource > 0) {
            if (a.resource > 1) {
                t += `${a.resource} resource`
            } else {
                t += `${a.resource} resources`
            }
        }
        if (a.deposit > 0) {
            if (a.deposit > 1) {
                t += `${a.deposit} deposits`
            } else {
                t += `${a.deposit} deposit`
            }
        }
        if (a.helper.length > 0) {
            t += " and "
            a.helper.forEach(h => t += bracketCardName(h))
        }
        return t
    }
}

const argChooseEvent = {
    args: (arg: IChooseEventArg[]): string => {
        let a = arg[0]
        let t = chose
        t += cards[a.event]
        t += eventName[a.event]
        return t
    }
}
const argDrawCard = {
    args: (): string => {
        return " drew one card with action point."
    }
}
const argChooseRegion =argChooseRegionHOF(chose,region);
const argChooseTarget = {
    args: (arg: ITargetChooseArgs[]): string => {
        let a = arg[0]
        let t = chose
        t += a.targetName
        return t
    }
}
const argRequestEndTurn = {
    args: (): string => {
        return " requested end turn."
    }
}
const argChooseHand = {
    args: (arg: IChooseHandArg[]): string => {
        let a = arg[0]
        let t = chose
        t += bracketCardName(a.hand)
        return t
    }
}
const argChooseDiscard = {
    args: (arg: IChooseDiscardArg[]): string => {
        let a = arg[0]
        let t = chose
        t += bracketCardName(a.discard)
        return t
    }
}

const argCompetitionCard = {
    args: (): string => {
        return " played a card for competition"
    }
}
const argUpdateSlot = {
    args: (arg: IUpdateSlotProps[]): string => {
        return ` updated ${bracketCardName(arg[0].cardId)}`
    }
}
const argComment = {
    args: (arg: ICommentArg[]): string => {
        let a = arg[0]
        let t = chose
        if (a.comment === null) {
            t += " removed comment on"
            t += bracketCardName(a.target)
        } else {
            t += " commented "
            t += bracketCardName(a.target)
            t += " as "
            t += bracketCardName(a.comment)
        }
        return t
    }
}
const argConfirmRespond = {
    args: (arg: string[]): string => {
        let a = arg[0]
        if (a === "yes") {
            return " chose to execute optional effect."
        } else {
            return " chose to not execute optional effect"
        }
    }
}
const argPayAdditionalCost = {
    args: (arg: IPayAdditionalCostArgs[]) => {
        let t = " paid an extra fee of "
        const a = arg[0];
        if (a.res > 0) {
            t += `${a.res} resource(s)`
        }
        if (a.deposit > 0) {
            t += `${a.deposit} deposit`
        }
        return t
    }
}
const classicFilmAutoMoveMode = {
    MODE_NAME: "Classic Film:",
    NO_AUTO: "Choose Effect",
    DRAW_CARD: "Auto Draw Card",
    AESTHETICS_AWARD: "Auto Aesthetics Award",
};
const argChangePlayerSetting = argChangePlayerSettingHOF(chose,classicFilmAutoMoveMode);
const rank = {
    1: "Champion of",
    2: "Runner up of",
    3: "Third place of",
}
const movesI18n = moveHOF(
    argBreakthrough,
    argBuyCard,
    argChangePlayerSetting,
    argChooseEvent,
    argChooseHand,
    argChooseDiscard,
    argChooseRegion,
    argChooseTarget,
    argComment,
    argCompetitionCard,
    argConcede,
    argConfirmRespond,
    argDrawCard,
    argPayAdditionalCost,
    argPeek,
    argPlayCard,
    argRequestEndTurn,
    argSetupGameMode,
    argShowBoardStatus,
    argShowCompetitionResult,
    argUpdateSlot
)
const en = {
    rank: rank,
    setting: setting,
    drawer: {
        singlePlayer: "Single player vs AI",
        singlePlayer3p: "Single player vs AI(3 person)",
        singlePlayer4p: "Single player vs AI(4 person)",
        twoPlayer: "Local 2 person multiplayer",
        threePlayer: "Local 3 person multiplayer",
        fourPlayer: "Local 4 person multiplayer",
        pleaseTry: "Please try ",
        lobby: "Remote multiplayer lobby",
        cards: "Card list",
        about: "Rules & Help",
        playerNamePlaceholder: "Whose name is remembered?",
    },
    title: "Film Centenary - Muki Server",
    lobby: {
        copyPrompt: "Copied to clipboard",
        numPlayers: "Players",
        player:"Start as player",
        createPublicMatch: "Create public match",
        createPrivateMatch: "Create match",
        title: "Lobby",
        join: "Join",
        play: "Play",
        leave: "Leave",
        spectate: "Spectate",
        publicGame: "Public",
        privateGame: "Private",
        exitMatch: "Exit match",
        exitLobby: "Exit lobby",
        cannotJoin: "Cannot join this match, you are already in another match",
        shareLink: "Share the following link with your opponent:",
    },
    gameOver: {
        title: "Game Over",
        winner: "Winner:",
        reason: {
            othersConceded: "All other players conceded",
            threeNAChampionAutoWin: "Three Champion in North America",
            championCountAutoWin: "Champion count exceeded",
            finalScoring: "Final Scoring",
        },
        table: {
            board: "Board",
            card: "Cards",
            building: "Building",
            industryAward: "Industry Award",
            aesAward: "Aesthetics Award",
            archive: "Archive",
            events: "Event&Card Scoring",
            total: "Total",
        },
        rank: {
            0: "Champion:",
            1: "Runner up:",
            2: "Third place",
            3: "Fourth place",
        },
    },
    classicFilmAutoMove: classicFilmAutoMoveMode,
    moves: movesI18n,
    eventName: eventName,
    confirm: "OK",
    cancel: "Cancel",
    cardTable: {
        cardId: "Card ID",
        cardName: "Name",
        cost: "Cost",
        prestige: "Prestige",
        effectText: "Effect Text",
        effectIcon: "Effect Icon",
    },
    effect: {
        industryOrAestheticsBreakthrough:"Choose from one breakthrough only industry or aesthetics",
        CompetitionPowerToVp:["Get prestige according to Competition Power",argValue],
        addCompetitionPower: ["Add {{a}} Competition Power", argValue],
        loseCompetitionPower: ["Lose {{a}} Competition Power", argValue],
        noCompetitionFee: "no extra fee for 【competition】",
        minHandCountPlayers: "Company with the fewest card in hand",
        chose: " chose ",
        archiveToEEBuildingVP: "",
        payAdditionalCost: ["Pay {{res}} {{deposit]}.", {
            deposit: (value: number = 1): string => {
                if (value > 0) {
                    if (value > 1) {
                        return `${value} resources`
                    } else {
                        return `${value} resource`
                    }
                } else {
                    return ""
                }
            },
            res: (value: number = 1): string => {
                if (value > 0) {
                    return `${value} deposit`
                } else {
                    return ""
                }
            },
        }],
        industryAndAestheticsBreakthrough: "Do industry and aesthetics breakthrough",
        industryOrAestheticsLevelUp: "Upgrade industry or aesthetics level",
        industryOrAestheticsLevelDown: "Downgrade industry or aesthetics level",
        era: {
            0: " Invention:",
            1: " Classic:",
            2: " Modern:",
        },
        event: ["After {{a}}", argCardName],
        optional: "【optional】",
        loseVpForEachHand: "Lose prestige according to its hand.",
        discardLegend: ["Discard {{a}} legend card(s)", argValue],
        afterBreakthrough: "After you perform a breakthrough action,",
        playedCardInTurnEffect: "Execute the 【play】 effect another card with aesthetics mark you played in this turn.",
        everyOtherCompany: "Every other company",
        everyPlayer: "Every company",
        onYourComment: "After you perform a comment,",
        onAnyOneComment: "After any one perform a comment,",
        onAnyOneUpdate: "After any one update a slot,",
        onAnyInTurnAesAward: "In your turn, after every aesthetics level award",
        doNotLoseVpAfterCompetition: "Do not lose vp after competition",
        discardInSettle: "When you comment or update,",
        threeCards: "Gain 1 extra prestige for every basic card ",
        northAmericaFilm: "Gain 2 extra prestige for each of your north america card.",
        asiaFilm: "Gain 2 extra prestige for each of your asia card.",
        industryNormalOrLegend: "Gain 2 extra prestige for each of your normal or legend card with industry marker.",
        westEuropeCard: "Gain 2 extra prestige for each of your west europe card.",
        alternative: "You may cancel this breakthrough, do following effect instead",
        eastEuropeFilm: ["Gain {{a}} extra prestige for each of your east europe card.", argValue],
        industryLevel: ["Gain {{a}} extra prestige for each of your industry level", argValue],
        aestheticsLevel: ["Gain 2 extra prestige for each of your aesthetics level", argValue],
        maxLevel: ["Gain {{a}} extra prestige for each of your max level", argValue],
        pairLevel: ["Gain {{a}} extra prestige for each of your pair level", argValue],
        personCard: "Gain 4 extra prestige for each of your person card.",
        aesClassic: "Gain 2 extra prestige for each of your normal or legend card with aesthetics marker.",
        NewYorkSchool: " if your industry level is not less than your aesthetics level,execute your aesthetics level bonus once, if your industry level is not less than your aesthetics level execute your industry level bonus once",
        
        French_Imp_buy: "Companies with no school can buy.",
        Samara_buy: "For every champion marker you have, you spend 2 extra resources.",
        American_Independent_Film_buy: "If you have 1 completed building, it costs additional 3 resources. You can't buy this school if you have 2 completed buildings.",
        Polish_School_buy: "The additional payment of resources equal to the absolute value of the difference between industrial level and aesthetic level.",
        Modernist_Film_buy: "Pay 1 extra resource for each industry level you have.",
        Third_Cinema_buy: "You can lose all your deposit and buy this school for free if you have no cards in your hand, no spent action, and possess 7 resources or less.",
        kitchen_sink_buy: "Extra payout resources equal to the number of cards in your hand at the start of the turn.",
        High_Concept_Film_buy: "Pay 1 extra resource for each aesthetics level you have.",
        French_Imp_turnstart: "If your industrial level is equal to your aesthetic level, +1 action. Each time you get at least +3 vp after an action settlement or the entire check phase: +1 resource.",
        Samara: "Your cinema effect has been changed to +1 card, +2 vp. When you breakthrough 1 unmarked film, select 1 item :(1) Industrial breakthrough once; (2) Aesthetic breakthrough once.",
        American_Independent_Film_turnstart: "For each 1 completed building you have, -1 card. Each time you -1 card :+1 deposit, +1 vp.",
        Polish_School: "Each time you put 1 card into the archive (including breakthroughs) or another player's hand :+1 card. Each time you get a base card :+2 vp.",
        Modernist_Film: "After being competed: 1 aesthetic bonus. If you play a card with X aesthetic tokens: X=1: +1 resource, +2 vp  X=2: +1 resource, +2 vp, +1 card X=3:+1 resource, +4 vp, +2 cards.",
        Third_Cinema: "When competed :+1 card, -5 vp for competitor. At the start of the turn, if your aesthetic level is higher than your industry level :+1 cards, +2 deposits.",
        kitchen_sink_turnstart: "-1 vp for each 1 hand you have, and +1 card for every company that has more cards than you. End of Turn: You gain +1 vp for each card played in this turn.",
        High_Concept_Film: "Each industrial symbol for your played card: +1 resource, +1 vp. After competition :+1 competition power, +1 card.",
        schoolExtNonePre: "",

        West_Film: "When building, gain 1 extra share in the corresponding region.",
        Brighton_School: "When your aesthetics level is 2, your aesthetics reward becomes [Resource +1].",
        Experimental_Film: "Whenever you buy a film whose level requirement is higher than your level: +1 deposit, +1 prestige. After losing Experimental Film: +1 industry level, +1 deposit, +1 prestige.",
        Czechoslovakian_Film: "If the difference between your industry and aesthetics levels is 1 or less, resolve your industry and aesthetics rewards one additional time.",
        Czechoslovakian_Film_2: "If the difference between your industry and aesthetics levels is 2 or less: at end of turn, trigger industry and aesthetics rewards one additional time; all your person-card studio effects trigger one additional time.",
        Auteur_film: "After buying a person card: +1 action point, +1 deposit, +1 prestige. Your person-card effect [choose one company in this region without a studio] becomes [choose all other companies in this region without a studio].",

        '5201_effect': "When buying, each insufficient level requirement costs only 1 extra resource. When buying this school.",
        '5201_buy': "Can be bought when any region enters Era III. If East Europe is in Era I/II, gain all East Europe shares.",
        //'5203_buy': "+1 share in any region.",
        '5202_effect': "After you gain +1 card, gain +1 prestige. After being competed, you do not lose prestige.",
        '5203_effect': "When buying or breaking through a film: +1 share in that region. During region scoring, each of your shares grants 1 extra prestige.",
        '5204_effect': "Before you gain +1 card, if your deck is empty: +2 resources, +4 prestige. After being competed, you do not lose prestige.",
        '5205_effect': "If [Final Round] has been triggered, buying different card types gives different rewards:\n" +
            "Legend card: +1 action point;\n" +
            "Normal card: +4 resources;\n" +
            "Basic card: +6 prestige;\n" +
            "Film card: +1 card;\n" +
            "Person card: gain prestige based on that person card's level requirement"
        ,
        //'5206_buy': "-3 prestige, +1 North America share.",
        '5206_effect': "At the start of each turn, for each company with higher prestige than you: +1 prestige. During your turn, whenever your prestige increases and surpasses another company: +1 card. At the end of each turn, for each company with lower prestige than you: pay 1 prestige to gain +1 resource.",
        '5207_effect': "At the start of each turn, if hand size <= industry level: +1 action point. At end of each turn, if cards in your play area >= industry level: +1 deposit, +1 prestige.",
        '5208_buy': "Can be bought when any region is in Era II. If East Europe is in Era I/II, gain all/1 East Europe share(s).",
        '5208_effect': "Whenever you archive an obsolete film or a bad film (including through breakthrough), buy 1 Classic Film for free and +1 card. Your Classic Film can also choose option 3: +1 deposit, +2 prestige.",
        '5209_effect': "When you only have 1 action point left and play an obsolete film: pay 1 deposit to resolve the [Play] effect based on the film's era; if you can't pay, +1 prestige.",

        '52681_buy': "Buy 【Literary Film】 for free. +1 East Europe share.",
        '52681_effect': "When you have exactly 5 cards in hand, after you play a card, [optional] pay 1 prestige to archive that card.",
        EssayFilm_doArchive: "Archive the played card",
        '52682_buy': "If the sum of your levels is 4, choose one: ①+1 industry level; ②+1 aesthetics level. +1 West Europe share.",
        '52682_effect': "Before the recovery phase, if your hand is not empty, after the recovery phase, +1 card and +1 prestige.",
        Dawn_Berlin_buy: "If industry + aesthetics ≤ 4, choose industry or aesthetics +1",
        '52683_buy': "Other companies -1 card, -1 prestige, +1 deposit. +1 North America share.",
        '52683_effect': "After breakthrough, choose one: ①Buy 1 【Commercial Film】 into hand for free; ②Buy 1 【Literary Film】 into hand for free.",
        '52684_buy': "[Buy][Update] once. +1 Asia share. +1 action point.",
        '52684_effect': "Before the recovery phase, if you have no action points, after the recovery phase, archive Sun Tribe Film. After losing Sun Tribe Film: +1 industry level, +7 prestige.",
        '52691_buy': "Place into the archive to take effect. Buy a 【Commercial Film】 for free and place it on top of your deck.",
        '52691_effect': "After drawing cards with an action point: +1 card, +3 prestige.",
        '52692_buy': "Place into the archive to take effect. Breakthrough once for free.",
        '52692_effect': "Whenever your hand size changes by anything other than ±1 around playing a card: +1 prestige.",
        '52693_buy': "Place into the archive to take effect. +2 prestige.",
        '52693_effect': "Each time you lose 1 deposit: +1 prestige.",
        '52694_buy': "Place into the archive to take effect. +2 deposit.",
        '52694_effect': "The first time you reach 40/80/120 prestige: +1 deposit. The first time you reach 150 prestige, choose one: ①+1 industry level; ②+1 aesthetics level.",

        '52701_buy': "Place into the archive to take effect. Choose a region: +3 shares, +2 normal cards, +1 legend card in that region.",
        '52701_effect': "Each time your aesthetics level increases: -2 prestige, then gain prestige equal to your aesthetics level.",
        '52702_buy': "Place into the archive to take effect. Choose one: ①+1 industry level; ②+1 aesthetics level.",
        '52702_effect': "Your competition power cannot be lower than your aesthetics level (but not higher than your industry level).",
        addAction: ["+{{a}} action(s)", argValue],

        '6311_effect': "During this action phase, after you contest: +1 deposit, +1 competition power.",
        '6312_effect': "During this action phase, after your industry reward: +1 card.",
        '6213_naShare2': "If you have at least 2 North America shares, +1 North America share.",
        personCardOnBoardEffect: "Execute the 【play】 effect of a person card on the board according to this card's region.",

        '6342_effect': "After any company [Updates]: +1 card. Each time you lose 1 card, gain +1 resource for each industry icon on that card and +1 prestige for each aesthetics icon on that card. After being competed, you do not lose prestige.",

        obtainNormalOrLegendFilm: "When you get a normal or legend film card.",
        none: "",
        breakthroughResDeduct: ["Execute a free breakthrough action", argValue],
        handToAnyPlayer: ["Give one card in hand to other companies", argValue],
        discardToAnyPlayer: ["Give one card from your discard pile to any company", argValue],
        buyNoneEEFilm: "When buy film card in east europe, 1CP 1VP。",
        extraVp: ["Pay extra {{a}} prestige", argValue],
        inventionEraBreakthroughPrevent: "Cannot breakthrough if it is invention era",
        breakthroughPrevent: "or you cannot execute breakthrough effect of this card",
        pay: "Pay ",
        update: ["Update {{a}}", argTimes],
        noBuildingEE: "All companies without a building in east europe",
        highestVpPlayer: "Company with highest prestige",
        vpNotHighestPlayer: "Companies do not have highest prestige",
        aesLowest: "Company with the lowest aesthetics level,",
        industryLowest: "Company with the lowest industry level",
        peek: ["Show {{count}} cards from top of your deck，{{filter}}{{target}},then discard others", {
            count: (value: number = 1): string => {
                return value.toString()
            },
            target: (e: string): string => {
                if (e === "hand") {
                    return " into hand"
                } else {
                    return "";
                }
            },
            filter: (e: any): string => {
                switch (e.e) {
                    case "choice":
                        if (e.a > 1) {
                            return `choose ${e.a} cards, put them`
                        } else {
                            return `choose ${e.a} card, put them`
                        }
                    case "industry":
                        return "put cards with industry mark"
                    case "era":
                        // @ts-ignore
                        return `put ${era[e.a]} era cards`
                    case "region":
                        // @ts-ignore
                        return `put ${region[e.a]} cards`
                    case "aesthetics":
                        return "put cards with aesthetics mark"
                    default:
                        return ""
                }
            }
        }],
        competition: ["Start a competition {{bonus}}{{onWin}}", {
            bonus: (value: number = 0): string => {
                if (value > 0) {
                    return " with a bonus progress of " + value.toString()
                } else {
                    return "";
                }
            },
            onWin: (e: any): string => {
                if (e.e !== "none") {
                    if (e.e === "anyRegionShareCentral") {
                        return "get an additional share from any region on board if you win."
                    } else if (e.e === "addAction") {
                        return ` and gain ${e.a} action point if you win.`
                    } else {
                        return "get an additional share from " + region[e.r as Region] + " if you win."
                    }
                } else {
                    return "";
                }
            }
        }],
        loseVp: ["Lose {{a}} prestige", argValue],
        loseVpForLevelDiff: "Lose prestige according to the difference between your industry level and aesthetics level",
        loseDeposit: ["Lose {{a}} deposit", argValue],
        beforeCompetition: "Before launching competition,",
        competitionStart: "On competition start,",
        competitionWon: "After you launch competition",
        competitionBonus: ["Competition progress +{{a}} bonus", argValue],
        archive: ["Put {{a}} card(s) into your archive.", argValue],
        industryToVp: "Get prestige according to your industry level",
        aestheticsToVp: "Get prestige according to your aesthetics level",
        resFromIndustry: "Get resource according to your industry level",
        resFromAesthetics: "Get resource according to your aesthetics level",
        aesAward: ["Execute your aesthetics level award {{a}}", argTimes],
        industryAward: ["Execute your industry level award {{a}}", argTimes],
        searchAndArchive: ["Search and archive {{a}}", argCardName],
        draw: ["Draw {{a}} card(s)", argValue],
        discard: ["Discard {{a}} card(s)", argValue],
        discardBasic: ["Discard {{a}} basic card(s)", argValue],
        discardNormalOrLegend: ["Discard {{a}} normal or legend card(s)", argValue],
        discardIndustry: ["Discard {{a}} card(s) with industry mark", argValue],
        discardAesthetics: ["Discard {{a}} card(s) with aesthetics mark", argValue],
        allNoStudioPlayer: ["All company with no studio in {{a}},", argRegion],
        vp: ["{{a}} prestige", argValue],
        addVp: ["Get {{a}} prestige", argValue],
        addExtraVp: ["Get additional {{a}} prestige", argValue],
        res: ["{{a}} resource(s)", argValue],
        addRes: ["get {{a}} resource(s)", argValue],
        deposit: ["{{a}} deposit(s)", argValue],
        loseAnyRegionShare: ["Lose {{a}} share(s) of any region, lose 1 competition power", argValue],
        share: ["Get {{a}} share from {{r}}", argValue],
        shareNA: ["Get {{a}} share from north america", argValue],
        shareWE: ["Get {{a}} share from west europe", argValue],
        shareEE: ["Get {{a}} share from east europe", argValue],
        shareASIA: ["Get {{a}} ", argValue],
        loseShareNA: ["Return {{a}} share of north america", argValue],
        loseShareWE: ["Return {{a}} share of west europe", argValue],
        loseShareEE: ["Return {{a}} share(s) of east europe", argValue],
        loseShareASIA: ["Return {{a}} share(s) of asia", argValue],
        shareToVp: ["Gain prestige according to your share in {{a}} region.", argRegion],
        anyRegionShare: ["Get {{a}} share(s) of any region from board", argValue],
        anyRegionShareCompetition: ["Get {{a}} share(s) of any region from competition opponent", argValue],
        newHollyWoodEff: "Get a share of any region from board (only once per turn)",
        anyRegionShareCentral: ["Get {{a}} share(s) of any region from board,", argValue],
        deductRes: ["deduct {{a}} resource(s) from cost.", argValue],
        extraEffect: " Extra effect:",
        buyAesthetics: "When you buys a card with aesthetics marker,",
        loseVpRespond: "When you lose vp in your turn,",
        othersBuySchool: "When another company buys a school card,",
        turnStart: "On the beginning of every turn",
        turnEnd: "On the end of every turn",
        studio: "All companies with a studio in this region,",
        building: "All companies with a building in this region,，",
        noStudio: "Choose a company without a studio in this region,",
        LES_CHAIERS_DU_CINEMA: "Change company size to 5",
        noBuilding: "Choose a company without a building in this region",
        lose: ["When you lose {{a}},", argCardName],
        school: ["Hand size：{{hand}} action：{{action}}", {
            hand: undefined,
            action: undefined
        }],
        continuous: "【Continuous】",
        scoringHeader: "【Scoring】 At final scoring,",
        playCardHeader: "【Play】",
        buyCardHeader: "【Buy】",
        breakthroughHeader: "【Archive】",
        schoolHeader: "【School】",
        responseHeader: "【Response】： ",
        choice: "Please choose a following effect to execute:",
        comment: ["Comment {{a}}", argTimes],
        industryBreakthrough: ["Industry breakthrough {{a}}", argTimes],
        aestheticsBreakthrough: ["Aesthetics breakthrough{{a}}", argTimes],
        buy: ["Buy 【{{a}}】 for free", argCardName],
        competitionLoserBuy: ["The loser buy [{{a}} ]", argCardName],
        competitionLoserLoseVp: ["The loser lose {{a}} vp", argValue],
        buyCardToHand: ["Buy 【{{a}}】 for free, and add to hand.", argCardName],
        buyCardToDeckTop: ["Buy 【{{a}}】 for free, and put it on top of deck.", argCardName],
        industryLevelUp: ["Upgrade industry level {{a}}", argTimes],
        industryLevelDown: ["Downgrade industry level {{a}}", argTimes],
        industryLevelUpCost: ["Upgrade industry level {{a}} with possible extra cost", argTimes],
        aestheticsLevelUp: ["Upgrade aesthetics level {{a}}", argTimes],
        aestheticsLevelDown: ["Downgrade aesthetics level {{a}}", argTimes],
        aestheticsLevelUpCost: ["Upgrade aesthetics level {{a}} with possible extra cost", argTimes],
        buildCinema: "Build Cinema",
        buildCinemaInRegion: ["Build cinema in {{a}}", argRegion],
        buildStudio: "Build Studio",
        buildStudioInRegion: ["Build studio in {{a}}", argRegion],
        refactor: "Do Refactor",
        skipBreakthrough: "Skip Breakthrough",
    },
    hand: {
        title: "Hands"
    },
    setup: "Initial setup",
    dialog: {
        concede: {
            title: "Do you really want to concede?",
        },
        chooseTarget: {
            title: "Please choose target player of current effect.",
            toggleText: "Choose Target Player",
        },
        peek: {
            choice: "Please choose one card to hand.",
            title: "Peek cards on the top of the deck",
        },
        chooseRegion: {
            title: "Please choose target region of current effect.",
            toggleText: "Choose Region",
        },
        chooseEvent: {
            title: "Please choose event card.",
            toggleText: "Choose Event Card",
        },
        buyCard: {
            basic: "Buy basic card",
            board: "Buy ",
            cost: " Cost:",
            refresh: "Refresh",
        },
        comment: {
            title: "Comment",
            removeCommentCard: "Remove Comment Card",
        },
        chooseEffect: {
            title: "Please choose which effect to execute",
            toggleText: "Choose effect",
        },
        chooseHand: {
            title: "Please choose one card as target of the current effect",
            toggleText: "Choose card for effect",
        },
        chooseDiscard: {
            title: "Please choose one card from your discard pile as target of the current effect",
            toggleText: "Choose card from discard",
        },
        competitionCard: {
            title: "Please choose one card from hand for competition",
            toggleText: "Competition card",
        },
        confirmRespond: {
            title: "Please choose whether or not execute optional effect",
            toggleText: "Confirm Effect",
            yes: "Yes",
            no: "No"
        },
    },
    action: {
        concede: "Concede",
        adjustInSlider: "Adjust pay additional cost with deposit or resource in slider",
        payAdditionalCost: "Pay extra cost",
        comment: "Comment",
        updateSlot: "Update",
        newEraReveal: " revealed: ",
        updateReveal: "Update revealed: ",
        refillReveal: "Refill revealed: ",
        showBoardStatus: "Initial setup",
        draw: "Draw additional card",
        play: "Play",
        breakthrough2Res: "Spend 2 resources for breakthrough",
        breakthrough1Res: "Spend 1 resource 1 deposit for breakthrough",
        breakthrough0Res: "Spend 2 deposits for breakthrough",
        studio: "Build Studio",
        cinema: "Build Cinema",
        aestheticsLevelUp: "Upgrade aesthetics",
        industryLevelUp: "Upgrade industry",
        endStage: "End Stage",
        showCompetitionResult: "Show Competition Result",
        endTurn: "End Turn",
        turnEnd: ["Turn {{a}} ended", argValue],
        endPhase: "End Phase",
        undo: "Undo",
        redo: "Redo",
    },
    playerName: {
        spectator: "Spectator",
        player: "Player",
    },
    disconnected: "Disconnected Please refresh",
    pub: {
        legend: "Legend",
        lastRoundOfGame: "Last Round",
        revealedHand: "Revealed Hand",
        champion: "Champion:",
        gameLog: "Report",
        emptyBuildingSlot: "Empty",
        cinemaORStudio: "Cinema/Studio",
        studio: "Studio",
        cinema: "Cinema",
        bollywood: "Bollywood",
        hollywood: "Hollywood",
        unfreeze: "Unfreeze",
        twoToFourPlayer: "2-4 player",
        threeToFourPlayer: "3-4 player",
        fourPlayerOnly: "4 player",
        handSize: "Hand Size:",
        estimatedFinalScore: " Estimated Final Score",
        events: "Event cards:",
        res: "Resource:",
        competitionPower: "CP:",
        deposit: "Deposit:",
        action: "Action:",
        industry: "Industry level:",
        industryMarker: "Industry:",
        industryRequirement: "Industry requirement:",
        aesthetics: "Aesthetics level:",
        aestheticsMarker: "Aesthetics:",
        aestheticsRequirement: "Aesthetics requirement:",
        vp: "Prestige:",
        share: "Share",
        shareLegend: "Share/Legend Card:",
        region: "Region:",
        era: "Era:",
        school: "School:",
        discard: "Discard",
        allCards: "All cards",
        inferredHands: "Inferred hands",
        deck: "Your deck",
        archive: "Archive",
        playedCards: "Played Cards",
    },
    score: {
        cardName: ['{{rank}} {{region}} in {{era}} Era', {
            era: (e: IEra): string => era[e],
            rank: (rankNum: 1 | 2 | 3): string => rank[rankNum],
            region: (r: Region): string => region[r],
        }],
    },
    card: cards,
    region: region,
    era: era,
}
export default en;
export type Locale = typeof en;
