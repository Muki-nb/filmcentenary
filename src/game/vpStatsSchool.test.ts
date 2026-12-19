import {CreateGameReducer, InitializeGame} from "boardgame.io/internal";
import {FilmCentenaryGame} from "../Game";
import {BasicCardID, ExtensionMode, GameMode, GameTurnOrder, getCardById, PersonCardID, SchoolCardID} from "../types/core";
import {checkS5205, endTurnEffect, getExtraScoreForFinal} from "./util";

jest.mock("./logger", () => ({logger: {info: () => {}, debug: () => {}, warn: () => {}, error: () => {}}}));

const setupArgs = {
    order: GameTurnOrder.FIXED,
    mode: GameMode.NORMAL,
    enableSchoolExtension: true,
    enableSchoolExtensionMuki: true,
    enableSchoolExtensionMuki2: true,
    enableSchoolExtensionDawn: true,
    enableSchoolExtensionTech: true,
    enableSchoolExtensionVisual: true,
    enableSchoolExtensionQM: true,
    enableExtensionChaosMedia: false,
    extensionMode: ExtensionMode.NONE,
    disableUndo: true,
    testModeCinema: false,
    testModeEnd180: false,
};

const makeMove = (type: string, args: any, playerID: string) => ({
    type: "MAKE_MOVE",
    payload: {type, args: [args], playerID},
});

const setupGame = () => {
    const game = {...FilmCentenaryGame, seed: "vp-school"};
    const reducer = CreateGameReducer({game, isClient: false});
    const state = reducer(InitializeGame({game, numPlayers: 4}), makeMove("setupGameMode", setupArgs, "0") as any);
    return JSON.parse(JSON.stringify(state.G));
};

describe("分数来源统计：流派计分归属", () => {
    it("流派触发效果计入「卡牌效果」并归属到流派卡", () => {
        const G = setupGame();
        const ctx: any = {currentPlayer: "0", numPlayers: 4};

        G.pub[0].vpStats = {source: {}, card: {}};
        G.e.vpContext = null;
        G.pub[0].school = SchoolCardID.S5205;
        G.pending.lastRoundOfGame = true;
        checkS5205(G, ctx, getCardById(BasicCardID.B01), "0");

        expect(G.pub[0].vpStats.source).toEqual({"卡牌效果": 6});
        expect(G.pub[0].vpStats.card[SchoolCardID.S5205]).toEqual({"卡牌效果": 6});
    });

    it("回合结束时触发的流派效果同样归属到流派卡", () => {
        const G = setupGame();
        const ctx: any = {currentPlayer: "1", numPlayers: 4};

        G.pub[1].vpStats = {source: {}, card: {}};
        G.pub[1].school = SchoolCardID.S4007;
        G.pub[1].playedCardInTurn = [BasicCardID.B01];
        endTurnEffect(G, ctx, "1");

        expect(G.pub[1].vpStats.card[SchoolCardID.S4007]).toEqual({"卡牌效果": 1});
    });

    it("流派终局效果计入终局来源统计", () => {
        const G = setupGame();
        const ctx: any = {currentPlayer: "0", numPlayers: 4};

        G.pub[2].vpStatsFinal = {source: {}, card: {}};
        G.pub[2].school = SchoolCardID.S6002;
        G.pub[2].industry = 3;
        G.pub[2].aesthetics = 3;
        getExtraScoreForFinal(G, ctx, "2");

        expect(G.pub[2].vpStatsFinal.card[SchoolCardID.S6002]["卡牌效果"]).toBe(12);
    });
});

describe("分数来源统计：终局大奖", () => {
    it("工业大奖按牌归属，美学大奖只记来源合计", () => {
        const G = setupGame();
        const ctx: any = {currentPlayer: "3", numPlayers: 4};

        G.pub[3].vp = 10;
        G.pub[3].industry = 10;
        G.pub[3].aesthetics = 10;
        G.secretInfo.playerDecks[3].push(PersonCardID.P1101);
        getExtraScoreForFinal(G, ctx, "3");

        const f = G.pub[3].finalScoring;
        const stats = G.pub[3].vpStatsFinal;
        expect(f.industryAward).toBeGreaterThan(0);
        expect(stats.source["工业大奖"]).toBe(f.industryAward);
        expect(stats.source["美学大奖"]).toBe(2);
        expect(stats.source["美学奖励"]).toBeUndefined();
        expect(stats.source["其他效果"]).toBeUndefined();

        const attributed = Object.values(stats.card)
            .reduce((sum, sources) => sum + (sources["工业大奖"] || 0), 0);
        expect(attributed).toBe(f.industryAward);
    });
});
