import {CardID, getCardById, IEra, SchoolCardID} from "../types/core";

/**
 * 流派扩开关（与 setupGameMode 参数同名，可直接把设置对象传进来）
 */
export interface ISchoolExtensionToggles {
    enableSchoolExtension?: boolean;
    enableSchoolExtensionMuki?: boolean;
    enableSchoolExtensionMuki2?: boolean;
    enableSchoolExtensionQM?: boolean;
    enableSchoolExtensionDawn?: boolean;
    enableSchoolExtensionTech?: boolean;
    enableSchoolExtensionVisual?: boolean;
}

/** 一个「流派扩」卡池 */
export interface ISchoolExtensionPack {
    id: string;
    cards: SchoolCardID[];
}

/**
 * 定向流派：key 为时代序号（"0" = Ⅰ，"1" = Ⅱ，"2" = Ⅲ），
 * value 为该时代指定出现的流派（最多 2 个）。未指定的时代仍然随机抽取。
 */
export type DirectedSchoolMap = { [era: string]: SchoolCardID[] };

/** 流派分类：工业 / 美学 / 双修（用于「每时代2个」的工美约束） */
export type SchoolKind = "industry" | "aesthetics" | "dual";

/**
 * 流派分类判定：
 * 依次判定——先比购买需求的 ⚙/📖 等级要求，再比携带的 ⚙/📖 标志；
 * 均相同则视为「双修」，可同时充当工业 / 美学流派。
 */
export const schoolCardType = (id: CardID): SchoolKind => {
    const card = getCardById(id);
    if (card.cost.industry > card.cost.aesthetics) return "industry";
    if (card.cost.aesthetics > card.cost.industry) return "aesthetics";
    if (card.industry > card.aesthetics) return "industry";
    if (card.aesthetics > card.industry) return "aesthetics";
    return "dual";
};

/**
 * 按当前启用的扩展组装「流派扩」卡池。
 * 特殊：Muki 扩（Muki扩 + Muki扩2）与 QM 扩视为同一个流派扩（合并为同一卡池）。
 */
export function buildEnabledSchoolPacks(toggles: ISchoolExtensionToggles): ISchoolExtensionPack[] {
    const packs: ISchoolExtensionPack[] = [];
    if (toggles.enableSchoolExtension) {
        packs.push({
            id: "yang",
            cards: [
                SchoolCardID.S4001, SchoolCardID.S4002, SchoolCardID.S4003, SchoolCardID.S4004,
                SchoolCardID.S4005, SchoolCardID.S4006, SchoolCardID.S4007, SchoolCardID.S4008,
            ],
        });
    }
    // Muki 扩（Muki扩 + Muki扩2）与 QM 扩视为同一个流派扩：合并为同一个卡池参与抽取。
    // 该卡池覆盖Ⅰ/Ⅱ/Ⅲ 三个时代：Muki扩=Ⅰ，Muki扩2=Ⅱ/Ⅲ，QM=Ⅱ。
    const mukiQmCards: SchoolCardID[] = [];
    if (toggles.enableSchoolExtensionMuki) {
        mukiQmCards.push(
            SchoolCardID.S5001, SchoolCardID.S5002, SchoolCardID.S5003, SchoolCardID.S5004,
        );
    }
    if (toggles.enableSchoolExtensionMuki2) {
        mukiQmCards.push(
            SchoolCardID.S5201, SchoolCardID.S5202, SchoolCardID.S5203, SchoolCardID.S5204, SchoolCardID.S5205,
            SchoolCardID.S5206, SchoolCardID.S5207, SchoolCardID.S5208, SchoolCardID.S5209,
        );
    }
    if (toggles.enableSchoolExtensionQM) {
        mukiQmCards.push(
            SchoolCardID.S6001, SchoolCardID.S6002, SchoolCardID.S6003,
        );
    }
    if (mukiQmCards.length > 0) {
        packs.push({id: "muki_qm", cards: mukiQmCards});
    }
    if (toggles.enableSchoolExtensionDawn) {
        packs.push({
            id: "dawn",
            cards: [
                SchoolCardID.S52681, SchoolCardID.S52682, SchoolCardID.S52683, SchoolCardID.S52684,
            ],
        });
    }
    if (toggles.enableSchoolExtensionTech) {
        packs.push({
            id: "tech",
            cards: [
                SchoolCardID.S52691, SchoolCardID.S52692, SchoolCardID.S52693, SchoolCardID.S52694,
            ],
        });
    }
    if (toggles.enableSchoolExtensionVisual) {
        packs.push({
            id: "visual",
            cards: [SchoolCardID.S52701, SchoolCardID.S52702],
        });
    }
    return packs;
}

/** 指定时代可选的流派（按卡池顺序去重） */
export function schoolCandidatesByEra(packs: ISchoolExtensionPack[], era: IEra): SchoolCardID[] {
    const result: SchoolCardID[] = [];
    packs.forEach(pack => pack.cards.forEach(id => {
        if (result.includes(id)) return;
        if (getCardById(id).era === era) result.push(id);
    }));
    return result;
}

/**
 * 清洗定向流派设置：
 * 只保留「当前启用卡池中确实存在」且不重复的流派，每个时代最多 2 个；
 * 不足 2 个的时代会在抽牌时回退为随机。
 */
export function sanitizeDirectedSchools(
    map: DirectedSchoolMap | null | undefined,
    packs: ISchoolExtensionPack[]
): DirectedSchoolMap {
    const result: DirectedSchoolMap = {};
    if (!map) return result;
    const eras: IEra[] = [IEra.ONE, IEra.TWO, IEra.THREE];
    eras.forEach(era => {
        const key = String(era);
        const candidates = schoolCandidatesByEra(packs, era);
        const raw = Array.isArray(map[key]) ? map[key] : [];
        const picked: SchoolCardID[] = [];
        for (const id of raw) {
            if (picked.length >= 2) break;
            if (!candidates.includes(id)) continue;
            if (picked.includes(id)) continue;
            picked.push(id);
        }
        if (picked.length > 0) result[key] = picked;
    });
    return result;
}
