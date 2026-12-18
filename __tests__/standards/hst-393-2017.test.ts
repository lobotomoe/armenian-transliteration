import { transliterate } from "../../src";

const hst = (text: string) => transliterate(text, { standard: "hst-393-2017" });

/**
 * Every example of Appendix 1 of ՀՍՏ 393-2017 (System B), in table order.
 * Two examples disagree with the table itself and are kept out of this list:
 * the rows for ձ and յ write Փառանձեմ as "Parandzem" and Փայլակ as "Paylak",
 * while the row for փ gives ph and writes Փայլակ as "Phaylak".
 */
const APPENDIX_1_EXAMPLES: readonly (readonly [string, string])[] = [
  ["Ադամ", "Adam"],
  ["Անի", "Ani"],
  ["Արեգ", "Areg"],
  ["Գագիկ", "Gagik"],
  ["Բագրատ", "Bagrat"],
  ["Բալասան", "Balasan"],
  ["Բավական", "Bavakan"],
  ["Գարիկ", "Garik"],
  ["Գայանե", "Gayane"],
  ["Գարեգին", "Garegin"],
  ["Դերենիկ", "Derenik"],
  ["Դարեջան", "Darejan"],
  ["Վարդան", "Vardan"],
  ["Երվանդ", "Yervand"],
  ["Երանուհի", "Yeranuhi"],
  ["Մեսրոպ", "Mesrop"],
  ["Նարինե", "Narine"],
  ["Կարինե", "Karine"],
  ["Զաբել", "Zabel"],
  ["Զանան", "Zanan"],
  ["Զավեն", "Zaven"],
  ["Էդգար", "Edgar"],
  ["Էլզա", "Elza"],
  ["Ընձակ", "Indzak"],
  ["Ըղձուհի", "Ighdzuhi"],
  ["Թաթուլ", "Thathul"],
  ["Թագուհի", "Thaguhi"],
  ["Ժիրայր", "Zhirayr"],
  ["Ժաննա", "Zhanna"],
  ["Իշխան", "Ishkhan"],
  ["Իսկուհի", "Iskuhi"],
  ["Լիլյա", "Lilya"],
  ["Լևոն", "Levon"],
  ["Խանդութ", "Khanduth"],
  ["Խաչիկ", "Khachik"],
  ["Ծատուր", "Tsatur"],
  ["Կարեն", "Karen"],
  ["Համեստ", "Hamest"],
  ["Հովիկ", "Hovik"],
  ["Մուշեղ", "Mushegh"],
  ["Աղամիր", "Aghamir"],
  ["Տաճատ", "Tatchat"],
  ["Ճուտիկ", "Tchutik"],
  ["Միսակ", "Misak"],
  ["Մայա", "Maya"],
  ["Մանյա", "Manya"],
  ["Նարեկ", "Narek"],
  ["Շուշան", "Shushan"],
  ["Շամիրամ", "Shamiram"],
  ["Ոսկան", "Voskan"],
  ["Ոստանիկ", "Vostanik"],
  ["Պողոս", "Poghos"],
  ["Մարո", "Maro"],
  ["Սարո", "Saro"],
  ["Չինար", "Chinar"],
  ["Պարույր", "Paruyr"],
  ["Ջանիկ", "Janik"],
  ["Ռազմիկ", "Razmik"],
  ["Ռաֆայել", "Rafayel"],
  ["Ռիմա", "Rima"],
  ["Սեդրակ", "Sedrak"],
  ["Ամասիկ", "Amasik"],
  ["Իսաբել", "Isabel"],
  ["Վարվառա", "Varvara"],
  ["Վարսենիկ", "Varsenik"],
  ["Տաթև", "Tathev"],
  ["Տիգրան", "Tigran"],
  ["Ռաֆֆի", "Raffi"],
  ["Ցոլակ", "Colak"],
  ["Ուստիան", "Ustian"],
  ["Փայլակ", "Phaylak"],
  ["Քրիստինե", "Qristine"],
  ["Քուչակ", "Quchak"],
  ["Պարգև", "Pargev"],
  ["Օվսաննա", "Ovsanna"],
  ["Օնիկ", "Onik"],
  ["Ֆրիդա", "Frida"],
  ["Ֆարհադ", "Farhad"],
];

describe("hst-393-2017 standard (System B)", () => {
  test.each(APPENDIX_1_EXAMPLES)("Appendix 1: %s → %s", (armenian, latin) => {
    expect(hst(armenian)).toBe(latin);
  });

  test("ե is e after a vowel, not ye", () => {
    expect(hst("Մարիետա")).toBe("Marieta");
  });

  test("initial ո is vo even before վ", () => {
    expect(hst("Ովսեփ")).toBe("Vovseph");
  });

  test("ու and և keep one value in every position", () => {
    expect(hst("Ուրարտու")).toBe("Urartu");
    expect(hst("Երևան")).toBe("Yerevan");
    expect(hst("ևս")).toBe("evs");
  });

  test("classical եւ reads as և", () => {
    expect(hst("Ղեւոնդ")).toBe("Ghevond");
  });

  test("digraphs follow the case of the word", () => {
    expect(hst("ԹԱԳՈՒՀԻ")).toBe("THAGUHI");
    expect(hst("ՃՈՒՏԻԿ")).toBe("TCHUTIK");
    expect(hst("ԵՐՎԱՆԴ")).toBe("YERVAND");
  });
});
