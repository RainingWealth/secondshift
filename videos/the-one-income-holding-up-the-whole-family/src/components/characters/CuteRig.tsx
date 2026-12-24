import React from 'react';
import {COPY} from '../../config/copy';
import {clamp01, hexMix} from '../../lib/anim';
import {C, FONT} from '../../config/theme';

export type EpisodeLook = 'brotherA' | 'brotherB' | 'brotherC' | 'brotherD' | 'father' | 'mother' | 'girl' | 'boy' | 'grandpa' | 'grandma';
export type Ep58Look = 'ben' | 'mei' | 'ahhock' | 'customerRep' | 'supplierRep' | 'driver' | 'worker1' | 'worker2' | 'worker3';
export type MaternityLook = 'daddy' | 'mummy' | 'doctor';
export type WillLook = 'lawyerM' | 'eldestBro' | 'secondBro' | 'amandaCream';
export type SuccessionLook = 'mrsTan' | 'vincent' | 'vincentYoung' | 'robert' | 'robertYoung' | 'adviser';
export type CuteLook = 'founder' | 'partner' | 'daniel' | 'rachel' | SuccessionLook | WillLook | EpisodeLook | Ep58Look | MaternityLook | 'amanda' | 'kelvin' | 'adrian' | 'lawyer' | 'staff1' | 'staff2' | 'staff3' | 'staff4';
export type CuteExpression = 'smug' | 'frozenGrin' | 'deadpan' | 'neutral' | 'confident' | 'happy' | 'worried' | 'stunned' | 'concerned' | 'reflective' | 'determined' | 'distant' | 'warmSmile' | 'laugh' | 'angry' | 'cross' | 'expectant' | 'hurt' | 'sad' | 'alarmed' | 'guilty' | 'praying' | 'tearyJoy' | 'shocked' | 'melt' | 'cheer';
export type CutePosture = 'seated' | 'standing';
export type CuteView = 'front' | 'threeQuarter' | 'profile';
export type CuteGesture = 'rest' | 'onTable' | 'holding' | 'pointing' | 'signing' | 'chin' | 'armsCrossed' | 'presenting' | 'fistsUp' | 'handshake' | 'phone' | 'clipboardChest' | 'tablet' | 'holdingPaper' | 'mugHold' | 'wave' | 'handsOnHead' | 'praying' | 'wipeTear' | 'cradle' | 'clapSmall' | 'phoneBoth';
export type CuteItem = 'mug' | 'tablet' | 'clipboard' | 'paper' | 'phone' | 'letter';
export type CuteRigProps = {
  look: CuteLook; expression?: CuteExpression; posture?: CutePosture; view?: CuteView; gesture?: CuteGesture;
  gaze?: {x?: number; y?: number}; size?: number; position?: {x: number; y: number}; t?: number; dim?: number;
  /** Draw the rig's own chair when seated. Turn off if the scene supplies one. */
  chair?: boolean;
  /** Optional carried accessory; defaults on for the standing father with a resting arm. */
  briefcase?: boolean;
  /** Mirror the complete rig without changing face or wardrobe. */
  facing?: 'left' | 'right';
  /** Held object drawn at the lead hand (needs a gesture that raises it). */
  item?: CuteItem;
  /** Mug tip progress 0..1 (1 = falling away from the hand). */
  slip?: number;
  /** Text lines drawn on the held tablet / paper / letter / clipboard. */
  itemTitle?: string; itemValue?: string; itemTone?: string;
  /** Hurry pose 0..1: forward lean and a running stride driven by t. */
  run?: number;
  /** Extra rotation of the body group in degrees (acting lean). */
  lean?: number;
  /** Slump 0..1: shoulders and head sink. */
  slump?: number;
  /** 'arms' draws only arms, hands and held item, so they can be layered over a table drawn after the body. */
  part?: 'all' | 'arms';
  /** Speaking mouth, 0..1 open. Replaces the expression's mouth while above 0. */
  talk?: number;
  /** Replace either arm's elbow and wrist (rig units). Left and right are screen sides before mirroring. */
  arms?: {left?: ArmPose; right?: ArmPose};
  /** Drawn behind the body instead of the chair, and legs drawn instead of the rig's own. Neither leans with the torso. */
  backNode?: React.ReactNode; legsNode?: React.ReactNode;
  /** Drawn over the torso and arms, and over the face. */
  overArms?: React.ReactNode; headExtra?: React.ReactNode;
  /** Argument face: no blink, no blush, slanted lids, turned-down open mouth. */
  fierce?: boolean;
  /** Head size relative to the body, e.g. to make a child read as a child. */
  headScale?: number;
  /** Hurt, tired face: no blush, no blink, mouth corners down even while speaking. */
  sorrow?: boolean;
  /** Upper eyelids: drop 0..1 of the eye, slant >0 lowers the inner corner (anger), <0 the outer (sorrow). */
  lids?: Lids;
};
export type Lids = {drop: number; slant: number};
export type ArmPose = {elbow: [number, number]; wrist: [number, number]};

type Hair = 'bob' | 'combed' | 'short' | 'bun' | 'pony' | 'curly' | 'crop';
type Wardrobe = 'overshirt' | 'cardigan' | 'shirt' | 'sweater' | 'shawl' | 'polo' | 'blouse';
type Palette = {skin: string; shade: string; hair: string; hairHi: string; shirt: string; jacket: string; jacketHi: string; edge: string; trousers: string; iris: string; hairStyle: Hair; female?: boolean; glasses?: boolean; glassStyle?: 'round' | 'thin'; sideburns?: string; lanyard?: boolean; rolled?: boolean; bodyW?: number; pen?: boolean; heavyBrow?: boolean; tuft?: boolean; watch?: boolean; casual?: boolean; grey?: boolean; wardrobe?: Wardrobe; tie?: boolean; stature?: number; facialInk?: string; cap?: string; capHi?: string; headScale?: number; gown?: boolean; brow2?: string; looseTie?: boolean; ruffled?: boolean; tiredEyes?: boolean};
const base = {iris: '#6A4330', hairHi: '#6B5557'};
export const CUTE_PALETTES: Record<CuteLook, Palette> = {
  founder: {...base, skin: '#E6B48D', shade: '#C98F68', hair: '#20232A', hairHi: '#535962', shirt: '#263B56', jacket: '#263B56', jacketHi: '#405773', edge: '#14243B', trousers: '#293442', hairStyle: 'combed', wardrobe: 'shirt', sideburns: '#9A9A94', glasses: true, glassStyle: 'thin', tiredEyes: true, grey: true},
  partner: {...base, skin: '#EDBF9A', shade: '#C58F6C', hair: '#282D2B', hairHi: '#535D54', shirt: '#526657', jacket: '#526657', jacketHi: '#708775', edge: '#34493C', trousers: '#303A36', hairStyle: 'crop', wardrobe: 'shirt', sideburns: '#9EAAA0', grey: true},
  daniel: {...base, skin: '#F0C6A5', shade: '#CB9574', hair: '#191C23', hairHi: '#424650', shirt: '#F5EBDD', jacket: '#233650', jacketHi: '#3A506B', edge: '#15253B', trousers: '#303B4B', hairStyle: 'short', wardrobe: 'overshirt', tuft: true, ruffled: true},
  rachel: {...base, skin: '#F2C9AC', shade: '#CE9B7E', hair: '#1C2028', hairHi: '#454A54', shirt: '#497C7A', jacket: '#497C7A', jacketHi: '#659692', edge: '#2C5556', trousers: '#303D49', hairStyle: 'bob', female: true, wardrobe: 'sweater'},
  mrsTan: {...base, skin: '#F0C3A1', shade: '#CA9475', hair: '#242126', hairHi: '#46424A', shirt: '#17181C', jacket: '#17181C', jacketHi: '#303137', edge: '#0C0D11', trousers: '#282A30', hairStyle: 'bob', female: true, wardrobe: 'blouse', tiredEyes: true, stature: .96},
  vincent: {...base, skin: '#E6B58F', shade: '#BF8864', hair: '#24252B', hairHi: '#484A53', shirt: '#F8F7F2', jacket: '#1D304E', jacketHi: '#344B6A', edge: '#101E33', trousers: '#243047', hairStyle: 'short', sideburns: '#939498', looseTie: true, ruffled: true},
  vincentYoung: {...base, skin: '#E6B58F', shade: '#BF8864', hair: '#181A20', hairHi: '#383C46', shirt: '#C4DEEF', jacket: '#C4DEEF', jacketHi: '#E1EFF7', edge: '#7F9DB4', trousers: '#29374B', hairStyle: 'combed', wardrobe: 'shirt'},
  robert: {...base, skin: '#EDBF9A', shade: '#C58F6C', hair: '#292C2B', hairHi: '#505750', shirt: '#F4F0E5', jacket: '#4B5347', jacketHi: '#687160', edge: '#30382F', trousers: '#333C39', hairStyle: 'combed', sideburns: '#A0A39C', grey: true, glasses: true, glassStyle: 'thin'},
  robertYoung: {...base, skin: '#EDBF9A', shade: '#C58F6C', hair: '#1C201F', hairHi: '#3E4641', shirt: '#FAF8F0', jacket: '#FAF8F0', jacketHi: '#FFFFFF', edge: '#BBBDB7', trousers: '#333C39', hairStyle: 'combed', glasses: true, glassStyle: 'thin', wardrobe: 'shirt'},
  adviser: {...base, skin: '#EEC09D', shade: '#C58C6E', hair: '#252129', hairHi: '#4E4553', shirt: '#F4F3EB', jacket: '#216F75', jacketHi: '#398D91', edge: '#164C55', trousers: '#263741', hairStyle: 'bun', female: true, stature: .97},
  brotherA: {...base, skin: '#EDBB95', shade: '#C88C67', hair: '#25252C', hairHi: '#54525B', shirt: '#EAE4D7', jacket: '#263C59', jacketHi: '#405773', edge: '#17283D', trousers: '#2B303A', hairStyle: 'combed', glasses: true, wardrobe: 'cardigan'},
  brotherB: {...base, skin: '#DCA57C', shade: '#B67E58', hair: '#222226', hairHi: '#55535B', shirt: '#41454D', jacket: '#41454D', jacketHi: '#5D6169', edge: '#272B34', trousers: '#252D3A', hairStyle: 'short', wardrobe: 'shirt'},
  brotherC: {...base, skin: '#F2C8A5', shade: '#CE9774', hair: '#3D302A', hairHi: '#725E4D', shirt: '#AD8C48', jacket: '#AD8C48', jacketHi: '#C5AB6C', edge: '#786334', trousers: '#3B3C3B', hairStyle: 'crop', wardrobe: 'sweater'},
  brotherD: {...base, skin: '#E9B591', shade: '#C28762', hair: '#29282B', hairHi: '#5C5654', shirt: '#416C69', jacket: '#416C69', jacketHi: '#658D85', edge: '#2C4B4C', trousers: '#303C45', hairStyle: 'curly', wardrobe: 'shirt'},
  father: {...base, skin: '#E6B48D', shade: '#C98F68', hair: '#29292E', hairHi: '#5C5963', shirt: '#E9E3D6', jacket: '#E9E3D6', jacketHi: '#F6F0E4', edge: '#B6B2A8', trousers: '#2C394E', hairStyle: 'combed', wardrobe: 'shirt', tie: true},
  mother: {...base, skin: '#F0C8A6', shade: '#C98F78', hair: '#332729', hairHi: '#70575A', shirt: '#EDE4D8', jacket: '#886E72', jacketHi: '#A18A8B', edge: '#5D4A51', trousers: '#3E3F4B', hairStyle: 'bob', female: true, wardrobe: 'cardigan'},
  girl: {...base, skin: '#F0C8A6', shade: '#CD9976', hair: '#33292A', hairHi: '#715B58', shirt: '#BEA373', jacket: '#BEA373', jacketHi: '#D8BF93', edge: '#927A51', trousers: '#455460', hairStyle: 'pony', female: true, wardrobe: 'sweater', stature: .72},
  boy: {...base, skin: '#E8B791', shade: '#C68D68', hair: '#27272B', hairHi: '#60595B', shirt: '#607D85', jacket: '#607D85', jacketHi: '#819CA1', edge: '#3F5864', trousers: '#354252', hairStyle: 'short', wardrobe: 'sweater', stature: .75},
  grandpa: {...base, skin: '#DDB28F', shade: '#B88865', hair: '#D8D8CF', hairHi: '#F4F0E6', shirt: '#E8E1D2', jacket: '#626D62', jacketHi: '#879080', edge: '#404E47', trousers: '#41464D', hairStyle: 'combed', glasses: true, wardrobe: 'cardigan', stature: .97, facialInk: '#62584F'},
  grandma: {...base, skin: '#F0C8A6', shade: '#C99B7A', hair: '#BEBBBC', hairHi: '#E4DED7', shirt: '#E4D8C4', jacket: '#9A8974', jacketHi: '#C1AD8C', edge: '#6B6056', trousers: '#4F4A4D', hairStyle: 'bun', female: true, wardrobe: 'shawl', stature: .94, facialInk: '#716267'},
  ben: {...base, skin: '#EFBE98', shade: '#CB8F6B', hair: '#17181D', hairHi: '#4A4E5A', shirt: '#E8EEF7', jacket: '#1F3A66', jacketHi: '#3A5A8E', edge: '#13233F', trousers: '#2D3440', hairStyle: 'short', glasses: true, glassStyle: 'round', watch: true, wardrobe: 'shirt', rolled: true, bodyW: 1.1, heavyBrow: true, tuft: true},
  mei: {...base, skin: '#F2C7A5', shade: '#CE9774', hair: '#15151A', hairHi: '#4B4C57', shirt: '#F6EBDD', jacket: '#D69A3E', jacketHi: '#EAB963', edge: '#9A6A24', trousers: '#2D3440', hairStyle: 'bob', female: true, glasses: true, glassStyle: 'thin', wardrobe: 'shirt', lanyard: true, stature: 0.9},
  ahhock: {...base, skin: '#D79E74', shade: '#B27650', hair: '#1D1B1D', hairHi: '#53504F', shirt: '#E9E3D6', jacket: '#3A7F7C', jacketHi: '#5BA09A', edge: '#235451', trousers: '#2A3036', hairStyle: 'crop', wardrobe: 'polo', sideburns: '#A8A8A6', bodyW: 1.2, stature: 0.9, pen: true, heavyBrow: true},
  customerRep: {...base, skin: '#EDBB95', shade: '#C88C67', hair: '#22222A', hairHi: '#55535B', shirt: '#F1EDE6', jacket: '#5A5F70', jacketHi: '#7B8196', edge: '#34384A', trousers: '#2D3342', hairStyle: 'combed', wardrobe: 'shirt', tie: true},
  supplierRep: {...base, skin: '#E3AE87', shade: '#BF8760', hair: '#26211F', hairHi: '#5B5350', shirt: '#E9ECEF', jacket: '#6B4F6E', jacketHi: '#8B6D8E', edge: '#44304A', trousers: '#2D3138', hairStyle: 'crop', wardrobe: 'shirt'},
  driver: {...base, skin: '#CF946C', shade: '#A96F4C', hair: '#1B1B1E', hairHi: '#505058', shirt: '#E8E3D6', jacket: '#C4682E', jacketHi: '#DE8750', edge: '#8A4619', trousers: '#2F3640', hairStyle: 'short', wardrobe: 'polo', bodyW: 1.08},
  worker1: {...base, skin: '#DCA57C', shade: '#B67E58', hair: '#231C1A', hairHi: '#59504D', shirt: '#E8E3D6', jacket: '#3A7F7C', jacketHi: '#5BA09A', edge: '#235451', trousers: '#2A3036', hairStyle: 'short', wardrobe: 'polo'},
  worker2: {...base, skin: '#F2C8A5', shade: '#CE9774', hair: '#1D1E25', hairHi: '#4B4C57', shirt: '#E8E3D6', jacket: '#3A7F7C', jacketHi: '#5BA09A', edge: '#235451', trousers: '#2A3036', hairStyle: 'pony', female: true, wardrobe: 'polo', stature: 0.92},
  worker3: {...base, skin: '#E9B591', shade: '#C28762', hair: '#2A2422', hairHi: '#5B5350', shirt: '#E8E3D6', jacket: '#3A7F7C', jacketHi: '#5BA09A', edge: '#235451', trousers: '#2A3036', hairStyle: 'crop', wardrobe: 'polo', bodyW: 1.1},
  lawyerM: {...base, skin: '#E8B88F', shade: '#C58C66', hair: '#8D8C91', hairHi: '#C8C6CB', shirt: '#F4F1EA', jacket: '#1B2234', jacketHi: '#2D3750', edge: '#0E1424', trousers: '#1B2234', hairStyle: 'combed', glasses: true, glassStyle: 'thin', wardrobe: 'shirt', tie: true, sideburns: '#A8A6AB', stature: 1.0, brow2: '#8D8C91'},
  eldestBro: {...base, skin: '#EDBB95', shade: '#C88C67', hair: '#1E1F26', hairHi: '#52505A', shirt: '#EAF1F8', jacket: '#B4CDE6', jacketHi: '#D3E3F3', edge: '#7E9BBA', trousers: '#2B3340', hairStyle: 'combed', wardrobe: 'shirt', stature: 1.0, watch: true},
  secondBro: {...base, skin: '#DFA77E', shade: '#BA8059', hair: '#25201F', hairHi: '#5B5452', shirt: '#E8E3D6', jacket: '#6F7F4A', jacketHi: '#93A56A', edge: '#46532B', trousers: '#3A3F46', hairStyle: 'crop', wardrobe: 'polo', bodyW: 1.06, stature: 0.98},
  amandaCream: {...base, skin: '#F3C7A5', shade: '#D2976F', hair: '#2C1F22', hairHi: '#6B5154', shirt: '#FFF6E8', jacket: '#F0E2CB', jacketHi: '#FFF8EC', edge: '#BFAA86', trousers: '#2B3B59', hairStyle: 'bob', female: true, wardrobe: 'shirt', stature: 0.94},
  amanda: {...base, skin: '#F2C3A0', shade: '#D2926F', hair: '#2E2022', shirt: '#FFF6E8', jacket: '#2C4A7C', jacketHi: '#45699F', edge: '#16294A', trousers: '#2B3B59', hairStyle: 'bob', female: true, glasses: true, watch: true, grey: true},
  kelvin: {...base, skin: '#EDBB95', shade: '#C88C67', hair: '#1E1F27', hairHi: '#565A68', shirt: '#4C5768', jacket: '#4C5768', jacketHi: '#687488', edge: '#2B3340', trousers: '#2E3848', hairStyle: 'combed'},
  adrian: {...base, skin: '#F0BF99', shade: '#CB906B', hair: '#22222A', hairHi: '#5B5964', shirt: '#8793A5', jacket: '#8793A5', jacketHi: '#A5B0C0', edge: '#56627A', trousers: '#414B60', hairStyle: 'short', casual: true},
  lawyer: {...base, skin: '#F4C9A9', shade: '#D29B79', hair: '#2A2123', shirt: '#F4EFE7', jacket: '#4D505F', jacketHi: '#6B7082', edge: '#2D303C', trousers: '#383C4A', hairStyle: 'bun', female: true},
  staff1: {...base, skin: '#DCA57C', shade: '#B67E58', hair: '#231C1A', shirt: '#4F8C86', jacket: '#4F8C86', jacketHi: '#72ADA5', edge: '#2F5C59', trousers: '#3B4A60', hairStyle: 'short'},
  staff2: {...base, skin: '#F2C8A5', shade: '#CE9774', hair: '#1D1E25', shirt: '#C08560', jacket: '#C08560', jacketHi: '#D8A47E', edge: '#87593D', trousers: '#3B4A60', hairStyle: 'bob', female: true},
  staff3: {...base, skin: '#E9B591', shade: '#C28762', hair: '#2A2422', shirt: '#6685A8', jacket: '#6685A8', jacketHi: '#88A6C6', edge: '#445C79', trousers: '#3B4A60', hairStyle: 'combed'},
  daddy: {...base, skin: '#F0C09B', shade: '#CF9570', hair: '#1A1A20', hairHi: '#4F505C', shirt: '#E9EEF7', jacket: '#263F6E', jacketHi: '#3F5E96', edge: '#15264A', trousers: '#37404F', hairStyle: 'short', glasses: true, glassStyle: 'round', wardrobe: 'shirt', tuft: true, headScale: 1.1, bodyW: 1.0, stature: 0.98},
  mummy: {...base, skin: '#F5CBAB', shade: '#D49C7C', hair: '#4A3329', hairHi: '#7C5C4C', shirt: '#F9DDE4', jacket: '#F4B9CB', jacketHi: '#FAD3DF', edge: '#C98399', trousers: '#F4B9CB', hairStyle: 'bun', female: true, wardrobe: 'sweater', gown: true, headScale: 1.1, stature: 0.93},
  doctor: {...base, skin: '#E8B58E', shade: '#C58A64', hair: '#2A2527', hairHi: '#5B5456', shirt: '#2F9E99', jacket: '#2F9E99', jacketHi: '#59C2BC', edge: '#1D6B68', trousers: '#2A8A86', hairStyle: 'crop', casual: true, sideburns: '#B8B6B2', cap: '#38AFA9', capHi: '#7ADAD3', headScale: 1.08, bodyW: 1.06, stature: 1.0},
  staff4: {...base, skin: '#CF946C', shade: '#A96F4C', hair: '#1B1B1E', shirt: '#7D9466', jacket: '#7D9466', jacketHi: '#9CB384', edge: '#546543', trousers: '#3B4A60', hairStyle: 'pony', female: true},
};

type Mouth = 'stiffSmile' | 'level' | 'smirk' | 'smile' | 'soft' | 'open' | 'flat' | 'frown' | 'o' | 'shout';
const FACE: Record<CuteExpression, {browIn: number; browOut: number; mouth: Mouth; eye: number; blush: number; tilt: number; closed?: boolean; shut?: boolean; tear?: boolean}> = {
  smug: {browIn: 0, browOut: -4, mouth: 'smirk', eye: .8, blush: .35, tilt: 0},
  frozenGrin: {browIn: -14, browOut: -14, mouth: 'stiffSmile', eye: 1.24, blush: .12, tilt: 0},
  deadpan: {browIn: 0, browOut: 0, mouth: 'level', eye: .5, blush: .12, tilt: 0},
  praying: {browIn: -15, browOut: 8, mouth: 'frown', eye: 1, blush: 0.4, tilt: 4, shut: true},
  tearyJoy: {browIn: -9, browOut: -6, mouth: 'open', eye: 1, blush: 1, tilt: 4, closed: true, tear: true},
  shocked: {browIn: -16, browOut: -10, mouth: 'o', eye: 1.22, blush: 0.45, tilt: 0},
  melt: {browIn: -7, browOut: -6, mouth: 'smile', eye: 1, blush: 1, tilt: 6, closed: true, tear: true},
  cheer: {browIn: -5, browOut: -5, mouth: 'open', eye: 1, blush: 1, tilt: 2, closed: true},
  neutral: {browIn: 0, browOut: 0, mouth: 'soft', eye: 1, blush: 0.55, tilt: 0},
  confident: {browIn: 1, browOut: -5, mouth: 'smile', eye: 1, blush: 0.6, tilt: -2},
  happy: {browIn: -4, browOut: -4, mouth: 'open', eye: 1, blush: 0.85, tilt: 3, closed: true},
  worried: {browIn: -13, browOut: 7, mouth: 'frown', eye: 0.96, blush: 0.25, tilt: 3},
  stunned: {browIn: -15, browOut: -9, mouth: 'o', eye: 1.12, blush: 0.2, tilt: 0},
  concerned: {browIn: -8, browOut: 3, mouth: 'flat', eye: 1, blush: 0.4, tilt: 2},
  reflective: {browIn: -5, browOut: 3, mouth: 'flat', eye: 0.82, blush: 0.4, tilt: 5},
  determined: {browIn: 5, browOut: -4, mouth: 'flat', eye: 0.92, blush: 0.45, tilt: 0},
  distant: {browIn: -5, browOut: 3, mouth: 'flat', eye: 0.82, blush: 0.3, tilt: 4},
  warmSmile: {browIn: -2, browOut: -3, mouth: 'smile', eye: 1, blush: 0.65, tilt: 1},
  laugh: {browIn: -4, browOut: -4, mouth: 'open', eye: 1, blush: 0.85, tilt: 3, closed: true},
  sad: {browIn: -12, browOut: 7, mouth: 'frown', eye: 0.78, blush: 0.2, tilt: 5},
  alarmed: {browIn: -15, browOut: -9, mouth: 'shout', eye: 1.14, blush: 0.35, tilt: -1},
  guilty: {browIn: -9, browOut: 4, mouth: 'flat', eye: 0.8, blush: 0.5, tilt: 6},
  // Argument faces: inner brows down, flushed cheeks, no tears.
  angry: {browIn: 11, browOut: -9, mouth: 'shout', eye: 0.9, blush: 0.9, tilt: -2},
  expectant: {browIn: -4, browOut: -6, mouth: 'smile', eye: 1.04, blush: 0.7, tilt: 2},
  hurt: {browIn: -14, browOut: 8, mouth: 'frown', eye: 1.0, blush: 0.12, tilt: 4},
  cross: {browIn: 9, browOut: -6, mouth: 'frown', eye: 0.88, blush: 0.7, tilt: -1},
};

const dimColor = (c: string, dim: number) => (dim > 0 ? hexMix(c, '#0A1020', clamp01(dim)) : c);
type Pt = [number, number];


const TONE: Record<string, string> = {amber: '#C98A22', red: '#D04545', cyan: '#148A97', navy: '#101827'};
/** Text that stays readable when the rig is mirrored (facing left). */
const FlipText: React.FC<{x: number; y: number; flip: boolean; size: number; weight?: number; fill: string; anchor?: 'start' | 'middle' | 'end'; spacing?: number; children: React.ReactNode}> = ({x, y, flip, size, weight = 800, fill, anchor = 'middle', spacing = 0, children}) => (
  <g transform={`translate(${x} ${y}) ${flip ? 'scale(-1 1)' : ''}`}>
    <text x={0} y={0} textAnchor={anchor} fontFamily={FONT.display} fontSize={size} fontWeight={weight} fill={fill} letterSpacing={spacing}>{children}</text>
  </g>
);

const HeldItem: React.FC<{item: CuteItem; w: Pt; flip: boolean; slip: number; title?: string; value?: string; tone?: string}> = ({item, w, flip, slip, title, value, tone}) => {
  const col = TONE[tone ?? 'navy'] ?? TONE.navy;
  if (item === 'mug') {
    const a = slip * 100;
    return <g transform={`translate(${w[0]} ${w[1]}) translate(0 ${slip * slip * 120}) rotate(${a} 0 -8)`}>
      <rect x="-30" y="-78" width="60" height="68" rx="13" fill="#F4F1EA" stroke="#C9C2B4" strokeWidth="4" />
      <path d="M30 -64 Q58 -64 58 -42 Q58 -22 30 -24" fill="none" stroke="#F4F1EA" strokeWidth="10" strokeLinecap="round" />
      <ellipse cx="0" cy="-76" rx="27" ry="8" fill="#6B4630" />
      <path d="M-18 -50 H18" stroke="#E4DDCD" strokeWidth="5" strokeLinecap="round" />
    </g>;
  }
  if (item === 'tablet') {
    return <g transform={`translate(${w[0]} ${w[1]}) rotate(${flip ? 4 : -4})`}>
      <rect x="-122" y="-196" width="196" height="256" rx="22" fill="#141B29" stroke="#2C3A52" strokeWidth="5" />
      <rect x="-110" y="-184" width="172" height="232" rx="12" fill="#EAF1FB" />
      <rect x="-110" y="-184" width="172" height="34" rx="12" fill="#1F3A66" />
      <FlipText x={-24} y={-160} flip={flip} size={15} weight={800} fill="#FFFFFF" spacing={1.2}>{title ?? ''}</FlipText>
      {[0, 1, 2].map((i) => <rect key={i} x="-98" y={-136 + i * 20} width={i === 1 ? 110 : 140} height="9" rx="4" fill="#C9D4E6" />)}
      <rect x="-100" y="-66" width="152" height="86" rx="12" fill="#FFFFFF" stroke={col} strokeWidth="3" />
      <FlipText x={-24} y={-38} flip={flip} size={13} weight={800} fill="#5B6678" spacing={1.5}>{COPY.budget}</FlipText>
      <FlipText x={-24} y={6} flip={flip} size={30} weight={900} fill={col}>{value ?? ''}</FlipText>
    </g>;
  }
  if (item === 'clipboard') {
    return <g transform={`translate(${w[0]} ${w[1]}) rotate(${flip ? 3 : -3})`}>
      <rect x="-108" y="-150" width="150" height="200" rx="12" fill="#B9824A" stroke="#7A5530" strokeWidth="4" />
      <rect x="-96" y="-132" width="126" height="170" rx="6" fill="#F4F1EA" />
      <rect x="-62" y="-162" width="58" height="26" rx="8" fill="#6B7280" />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M-84 ${-100 + i * 28} H${i % 2 ? 12 : 18}`} stroke="#9AA3B5" strokeWidth="6" strokeLinecap="round" />)}
      {[0, 1, 2].map((i) => <circle key={i} cx="-86" cy={-100 + i * 56} r="0" fill="#9AA3B5" />)}
    </g>;
  }
  if (item === 'paper' || item === 'letter') {
    const isLetter = item === 'letter';
    return <g transform={`translate(${w[0]} ${w[1]}) rotate(${flip ? 5 : -5})`}>
      <path d="M-86 -246 H62 L86 -222 V-36 H-86Z" fill="#FBFAF6" stroke="#B9B3A6" strokeWidth="4" />
      <path d="M62 -246 V-222 H86" fill="#E7E2D6" stroke="#B9B3A6" strokeWidth="3" />
      <rect x="-86" y="-246" width="148" height={isLetter ? 40 : 30} fill={isLetter ? '#D04545' : '#1F3A66'} />
      <FlipText x={-12} y={isLetter ? -218 : -224} flip={flip} size={isLetter ? 24 : 15} weight={900} fill="#FFFFFF" spacing={isLetter ? 3 : 1.5}>{title ?? ''}</FlipText>
      {isLetter ? <g>{(() => {const ws = (value ?? '').split(' '); const l1 = ws.slice(0, -1).join(' '); const l2 = ws.slice(-1).join(' '); return <><FlipText x={-2} y={-170} flip={flip} size={15} weight={800} fill="#2C3A52">{l1}</FlipText><FlipText x={-2} y={-148} flip={flip} size={15} weight={800} fill="#2C3A52">{l2}</FlipText></>;})()}</g>
        : <FlipText x={-2} y={-120} flip={flip} size={28} weight={900} fill={col}>{value ?? ''}</FlipText>}
      {[0, 1, 2, 3].map((i) => <rect key={i} x="-66" y={-120 + (isLetter ? 0 : 36) + i * 22} width={i === 3 ? 70 : 118} height="8" rx="4" fill="#D6D2C6" />)}
    </g>;
  }
  return <g transform={`translate(${w[0]} ${w[1]})`}>
    <rect x="-22" y="-68" width="44" height="76" rx="9" fill="#1A2233" stroke="#34445F" strokeWidth="3" />
    <rect x="-17" y="-60" width="34" height="56" rx="5" fill="#DDE8F7" />
  </g>;
};

/** Approved cute vector face, shared unchanged by every look. Feet anchor at position; adult height about 830 units. */
export const CuteRig: React.FC<CuteRigProps> = ({look, expression = (look === 'robert' || look === 'robertYoung' ? 'warmSmile' : 'neutral'), posture = 'standing', view = 'front', gesture, gaze = {}, size = 1, position = {x: 540, y: 1500}, t, dim = 0, chair = true, briefcase, facing = 'right', item, slip = 0, itemTitle, itemValue, itemTone, run = 0, lean = 0, slump = 0, part = 'all', talk = 0, arms: armsOverride, backNode, legsNode, overArms, headExtra, fierce = false, sorrow = false, lids, headScale}) => {
  const now = t ?? 0;
  const p = CUTE_PALETTES[look];
  const mood = fierce ? {...FACE[expression], blush: 0, browIn: 17, browOut: -12} : sorrow ? {...FACE[expression], blush: 0} : FACE[expression];
  const lid: Lids | undefined = lids ?? (fierce ? {drop: .34, slant: .36} : undefined);
  const poseGesture = gesture ?? (look === 'brotherB' ? 'armsCrossed' : 'rest');
  const uid = React.useId().replace(/:/g, '');
  const d = (c: string) => dimColor(c, dim);
  const offset = {founder: 22, partner: 65, daniel: 24, rachel: 68, mrsTan: 67, vincent: 37, vincentYoung: 37, robert: 53, robertYoung: 53, adviser: 81, brotherA: 17, brotherB: 63, brotherC: 31, brotherD: 104, father: 50, mother: 80, girl: 120, boy: 9, grandpa: 43, grandma: 95, ben: 22, mei: 77, ahhock: 41, customerRep: 58, supplierRep: 88, driver: 12, worker1: 33, worker2: 71, worker3: 99, daddy: 40, mummy: 90, doctor: 60, amanda: 17, lawyerM: 28, eldestBro: 46, secondBro: 84, amandaCream: 5, kelvin: 63, adrian: 31, lawyer: 104, staff1: 50, staff2: 80, staff3: 120, staff4: 9}[look];
  const phase = (((now + offset) % 131) + 131) % 131;
  const blink = phase < 6 && !fierce && !sorrow ? Math.max(0.08, Math.abs(phase - 3) / 3) : 1;
  const breath = Math.sin(now / 27) * 3;
  const sway = Math.sin(now / 71 + offset) * 1.2;
  const seated = posture === 'seated';
  const T = seated ? -440 : -490; // shoulder line
  const B = seated ? -185 : -228; // jacket hem
  const headY = T - 138 + slump * 30;
  const turn = view === 'profile' ? 46 : view === 'threeQuarter' ? 24 : 0;
  const ink = d(p.hair);
  const faceInk = d(p.facialInk ?? p.hair);

  // ---- arms ----
  const armPose = (side: number): {elbow: Pt; wrist: Pt} => {
    const rest = {elbow: [side * 138, T + 135] as Pt, wrist: [side * (seated ? 96 : 136), T + (seated ? 222 : 236)] as Pt};
    const lead = side > 0;
    const forced = lead ? armsOverride?.right : armsOverride?.left;
    if (forced) return forced;
    switch (poseGesture) {
      case 'onTable': return {elbow: [side * 140, T + 150], wrist: [side * 56, T + 208]};
      case 'holding': return {elbow: [side * 144, T + 150], wrist: [side * 62, T + 132]};
      case 'signing': return lead ? {elbow: [140, T + 150], wrist: [30, T + 204]} : {elbow: [-142, T + 150], wrist: [-84, T + 214]};
      case 'pointing': return lead ? {elbow: [172, T + 78], wrist: [252, T + 6]} : rest;
      case 'presenting': return lead ? {elbow: [164, T + 134], wrist: [234, T + 96]} : rest;
      case 'chin': return lead ? {elbow: [128, T + 152], wrist: [46, T + 16]} : {elbow: [-120, T + 160], wrist: [20, T + 172]};
      case 'fistsUp': return {elbow: [side * 150, T + 52], wrist: [side * 150, T - 150 + Math.sin(now / 5 + (lead ? 0 : 1.7)) * 8]};
      case 'handshake': return lead ? {elbow: [152, T + 138], wrist: [262, T + 158]} : rest;
      case 'phoneBoth': return {elbow: [side * 132, T + 160], wrist: [side * 44, T + 134]};
      case 'phone': return lead ? {elbow: [160, T + 70], wrist: [176, T - 92]} : {elbow: [-120, T + 150], wrist: [-50, T + 146]};
      case 'clipboardChest': return lead ? {elbow: [128, T + 150], wrist: [34, T + 128]} : {elbow: [-124, T + 156], wrist: [-34, T + 156]};
      case 'tablet': return lead ? {elbow: [150, T + 158], wrist: [84, T + 150]} : {elbow: [-130, T + 160], wrist: [-70, T + 160]};
      case 'holdingPaper': return lead ? {elbow: [166, T + 92], wrist: [138, T - 6]} : rest;
      case 'mugHold': return lead ? {elbow: [144, T + 152], wrist: [64, T + 138]} : {elbow: [-130, T + 160], wrist: [-70, T + 176]};
      case 'praying': return {elbow: [side * 118, T + 112], wrist: [side * 12, T + 8 + Math.sin(now / 2.2 + (lead ? 0 : 1.9)) * 4]};
      case 'wipeTear': return lead ? {elbow: [150, T + 70], wrist: [88, T - 62]} : {elbow: [-126, T + 156], wrist: [-40, T + 150]};
      case 'cradle': return {elbow: [side * 120, T + 170], wrist: [side * 20, T + 150]};
      case 'clapSmall': return {elbow: [side * 112, T + 132], wrist: [side * (10 + Math.abs(Math.sin(now / 6)) * 34), T + 70]};
      case 'handsOnHead': return {elbow: [side * 156, T - 6], wrist: [side * 112, T - 128]};
      case 'wave': return lead ? {elbow: [176, T + 60], wrist: [214 + Math.sin(now / 4) * 22, T - 30]} : rest;
      case 'armsCrossed': return {elbow: [side * 130, T + 144], wrist: [-side * 48, T + (lead ? 132 : 158)]};
      default: return run > 0.01 ? {elbow: [side * 130, T + 120], wrist: [side * 112, T + 190 + Math.sin(now / 3 + (lead ? 0 : Math.PI)) * 52 * run]} : rest;
    }
  };
  const arm = (side: number) => {
    const s: Pt = [side * 84, T + 46];
    const {elbow: e, wrist: w} = armPose(side);
    const path = `M${s[0]} ${s[1]} Q${e[0]} ${e[1] - 34} ${e[0]} ${e[1]} Q${e[0]} ${e[1] + 14} ${w[0]} ${w[1]}`;
    const dx = w[0] - e[0];
    const dy = w[1] - e[1] - 14;
    const len = Math.hypot(dx, dy) || 1;
    const hx = w[0] + (dx / len) * 20;
    const hy = w[1] + (dy / len) * 20;
    const handAngle = Math.atan2(dy, dx) * 180 / Math.PI - 90;
    const sl = Math.hypot(e[0] - s[0], e[1] - s[1]);
    const sn: Pt = [-(e[1] - s[1]) / sl, (e[0] - s[0]) / sl];
    const wn: Pt = [-dy / len, dx / len];
    const sleeve = `M${s[0] + sn[0] * 34} ${s[1] + sn[1] * 34} Q${e[0] + sn[0] * 30} ${e[1] + sn[1] * 30} ${w[0] + wn[0] * 22} ${w[1] + wn[1] * 22} L${w[0] - wn[0] * 22} ${w[1] - wn[1] * 22} Q${e[0] - sn[0] * 30} ${e[1] - sn[1] * 30} ${s[0] - sn[0] * 34} ${s[1] - sn[1] * 34}Z`;
    return <g key={side}>
      <path d={sleeve} fill={d(p.jacket)} stroke={d(p.edge)} strokeWidth="5" strokeLinejoin="round" />
      {p.rolled ? (() => {
        const mx = e[0] + (w[0] - e[0]) * 0.42, my = e[1] + (w[1] - e[1]) * 0.42;
        const ux = (w[0] - e[0]) / len, uy = (w[1] - e[1]) / len;
        return <g>
          <path d={`M${mx} ${my} L${w[0]} ${w[1]}`} stroke={d(p.shade)} strokeWidth="48" strokeLinecap="round" />
          <path d={`M${mx} ${my} L${w[0]} ${w[1]}`} stroke={d(p.skin)} strokeWidth="42" strokeLinecap="round" />
          <path d={`M${mx - ux * 8} ${my - uy * 8} L${mx + ux * 8} ${my + uy * 8}`} stroke={d(p.jacketHi)} strokeWidth="62" strokeLinecap="butt" />
          <path d={`M${mx + ux * 8} ${my + uy * 8} L${mx + ux * 9} ${my + uy * 9}`} stroke={d(p.edge)} strokeWidth="60" strokeLinecap="butt" opacity="0.55" />
        </g>;
      })() : null}
      <path d={(side > 0 ? armsOverride?.right : armsOverride?.left)
        // a posed arm bends further than the built-in ones: keep the highlight on the sleeve itself
        ? `M${s[0]} ${s[1] - 10} Q${(s[0] + e[0]) / 2} ${(s[1] + e[1]) / 2 - 10} ${.25 * s[0] + .5 * e[0] + .25 * w[0]} ${.25 * s[1] + .5 * e[1] + .25 * w[1] - 10}`
        : `M${s[0]} ${s[1] - 12} Q${e[0]} ${e[1] - 48} ${e[0] + side * 8} ${e[1] - 8}`} fill="none" stroke={d(p.jacketHi)} strokeWidth="9" strokeLinecap="round" opacity="0.8" />
      <g transform={`translate(${w[0]} ${w[1]}) rotate(${handAngle})`}>
        <path d="M-26 -18H26V2H-26Z" fill={d(p.jacketHi)} stroke={d(p.edge)} strokeWidth="3"/>
        <circle cx="17" cy="-8" r="3" fill={d(p.edge)}/>
      </g>
      <g transform={`translate(${hx} ${hy}) rotate(${handAngle})`} fill={d(p.skin)} stroke={d(p.shade)} strokeWidth="2.5">
        <path d="M-21 -22Q0 -29 22 -20L24 16Q16 32 -6 29Q-25 21 -25 3Z"/>
        {[-18, -6, 6, 18].map((x, i) => <rect key={x} x={x - 5} y="14" width="10" height={[26, 34, 32, 23][i]} rx="5"/>)}
        <path d="M-19 -6Q-36 -12 -39 0Q-39 9 -26 20L-13 23"/>
        <path d="M-12 2Q0 10 12 3" fill="none" strokeWidth="2"/>
      </g>
      {p.watch && side < 0 ? <g transform={`translate(${w[0]} ${w[1]}) rotate(${(Math.atan2(dy, dx) * 180) / Math.PI - 90})`}><rect x="-27" y="-8" width="54" height="13" rx="6" fill={d('#E5BE6A')} /><circle cx="0" cy="-2" r="10" fill={d('#FFF1C9')} stroke={d('#B98E3B')} strokeWidth="3" /></g> : null}
    </g>;
  };

  // ---- legs and chair ----
  const shoe = (x: number) => <g><ellipse cx={x} cy="-18" rx="50" ry="24" fill={d('#151B27')} /><ellipse cx={x - 8} cy="-28" rx="22" ry="7" fill={d('#46536A')} opacity="0.7" /></g>;
  const legs = seated
    ? <g>
      <path d={`M-84 ${B - 12} H84 Q108 ${B + 22} 100 ${B + 56} Q50 ${B + 74} 8 ${B + 54} H-8 Q-50 ${B + 74} -100 ${B + 56} Q-108 ${B + 22} -84 ${B - 12}Z`} fill={d(p.trousers)} />
      <path d={`M-58 ${B + 50} L-60 -30 M58 ${B + 50} L60 -30`} stroke={d(p.trousers)} strokeWidth="50" strokeLinecap="round" />
      {shoe(-66)}{shoe(66)}
    </g>
    : run > 0.01 ? (() => {
      const sw = Math.sin(now / 3) * 58 * run, lift = (v: number) => Math.max(0, v) * 34 * run;
      const lx = -48 - sw, rx = 48 + sw;
      const ly = -20 - lift(-Math.sin(now / 3)), ry = -20 - lift(Math.sin(now / 3));
      return <g>
        <path d={`M-52 ${B - 10} L${lx} ${ly - 20}`} stroke={d(p.trousers)} strokeWidth="64" strokeLinecap="round" />
        <path d={`M52 ${B - 10} L${rx} ${ry - 20}`} stroke={d(p.trousers)} strokeWidth="64" strokeLinecap="round" />
        <path d={`M-84 ${B - 14} H84 L70 ${B + 70} H-70Z`} fill={d(p.trousers)} />
        <ellipse cx={lx} cy={ly} rx="50" ry="24" fill={d('#151B27')} /><ellipse cx={rx} cy={ry} rx="50" ry="24" fill={d('#151B27')} />
      </g>;
    })()
    : <g>
      <path d={`M-84 ${B - 14} H84 L78 -46 Q78 -24 46 -24 Q18 -24 16 -48 L6 ${B + 70} H-6 L-16 -48 Q-18 -24 -46 -24 Q-78 -24 -78 -46Z`} fill={d(p.trousers)} />
      {shoe(-52)}{shoe(52)}
    </g>;

  // ---- torso ----
  const torsoPath = `M-48 ${T} Q-108 ${T + 8} -110 ${T + 66} L-118 ${B - 26} Q-120 ${B} -92 ${B + 2} Q0 ${B + 18} 92 ${B + 2} Q120 ${B} 118 ${B - 26} L110 ${T + 66} Q108 ${T + 8} 48 ${T}Z`;
  const torso = <g>
    <rect x="-30" y={T - 36} width="60" height="56" rx="24" fill={d(p.shade)} />
    <path d={torsoPath} fill={d(p.jacket)} stroke={d(p.edge)} strokeWidth="5" />
    {p.wardrobe
      ? <g>
        {p.wardrobe === 'overshirt' ? <g>
          <path d={`M-40 ${T} Q0 ${T + 35} 40 ${T} L48 ${B + 7} H-48Z`} fill={d(p.shirt)} />
          <path d={`M-38 ${T + 1} Q0 ${T + 40} 38 ${T + 1}`} fill="none" stroke={d('#D8CEBF')} strokeWidth="6" />
          <path d={`M-44 ${T} L-25 ${T + 32} L-49 ${T + 64} L-40 ${B + 7} M44 ${T} L25 ${T + 32} L49 ${T + 64} L40 ${B + 7}`} fill="none" stroke={d(p.jacketHi)} strokeWidth="9" />
          <path d={`M60 ${T + 105} H96 V${T + 151} H60Z`} fill="none" stroke={d(p.jacketHi)} strokeWidth="3" />
          {[0, 1, 2].map(i => <circle key={i} cx="51" cy={T + 92 + i * 52} r="4" fill={d('#A8B2BC')} />)}
        </g> : p.wardrobe === 'blouse' ? <g><path d={`M-40 ${T + 3} Q0 ${T + 48} 40 ${T + 3}`} fill="none" stroke={d(p.jacketHi)} strokeWidth="7" /><path d={`M0 ${T + 38} V${T + 90}`} stroke={d(p.edge)} strokeWidth="3" /></g> : p.wardrobe === 'polo' ? <g>
          <path d={`M-46 ${T} L-8 ${T + 40} L0 ${T + 20} L8 ${T + 40} L46 ${T} L64 ${T + 26} L24 ${T + 66} L0 ${T + 48} L-24 ${T + 66} L-64 ${T + 26}Z`} fill={d(p.jacketHi)} stroke={d(p.edge)} strokeWidth="3" strokeLinejoin="round" />
          <path d={`M0 ${T + 48} V${T + 128}`} stroke={d(p.edge)} strokeWidth="4" />
          {[0, 1].map((i) => <circle key={i} cx="0" cy={T + 70 + i * 28} r="4.5" fill={d(p.edge)} />)}
          {p.pen ? <g><rect x="58" y={T + 104} width="46" height="44" rx="6" fill="none" stroke={d(p.edge)} strokeWidth="3" /><rect x="86" y={T + 90} width="7" height="40" rx="3" fill="#C94F4F" /><rect x="86" y={T + 90} width="7" height="9" rx="3" fill="#EDE7DA" /></g> : null}
        </g> : p.wardrobe === 'sweater' ? <g>
          <path d={`M-42 ${T + 2} Q0 ${T + 65} 42 ${T + 2}`} fill="none" stroke={d(p.edge)} strokeWidth="9" />
          <path d={`M-39 ${T + 4} Q0 ${T + 52} 39 ${T + 4}`} fill="none" stroke={d(p.jacketHi)} strokeWidth="8" />
          <path d={`M-99 ${B - 12} Q0 ${B + 3} 99 ${B - 12}`} fill="none" stroke={d(p.edge)} strokeWidth="7" />
          {[-80, -60, -40, -20, 0, 20, 40, 60, 80].map((x) => <path key={x} d={`M${x} ${B - 14} v14`} stroke={d(p.jacketHi)} strokeWidth="3" />)}
        </g> : p.wardrobe === 'shirt' ? <g>
          <path d={`M-43 ${T} L0 ${T + 37} L43 ${T} L60 ${T + 25} L25 ${T + 58} L0 ${T + 37} L-25 ${T + 58} L-60 ${T + 25}Z`} fill={d(p.jacketHi)} stroke={d(p.edge)} strokeWidth="3" />
          <path d={`M0 ${T + 40} V${B + 6}`} stroke={d(p.edge)} strokeWidth="3" />
          {[0, 1, 2].map((i) => <circle key={i} cx="8" cy={T + 90 + i * 48} r="4" fill={d(p.edge)} />)}
          {p.tie ? <g><path d={`M-12 ${T + 36} H12 L17 ${T + 55} L0 ${T + 72} L-17 ${T + 55}Z M-8 ${T + 68} H8 L21 ${T + 161} L0 ${T + 186} L-21 ${T + 161}Z`} fill={d('#3B4B64')} /><path d={`M-5 ${T + 91} L9 ${T + 111} M-9 ${T + 125} L14 ${T + 150}`} stroke={d('#C9A961')} strokeWidth="4" opacity=".7" /></g> : null}
        </g> : <g>
          <path d={`M-45 ${T} Q0 ${T + 25} 45 ${T} L0 ${T + 147}Z`} fill={d(p.shirt)} />
          <path d={`M-45 ${T} L0 ${T + 149} L45 ${T}`} fill="none" stroke={d(p.jacketHi)} strokeWidth="12" strokeLinejoin="round" />
          <path d={`M0 ${T + 148} V${B + 8}`} stroke={d(p.edge)} strokeWidth="4" />
          {[0, 1].map((i) => <circle key={i} cx="11" cy={T + 180 + i * 46} r="6" fill={d('#C9A961')} />)}
          {p.wardrobe === 'shawl' ? <g><path d={`M-50 ${T - 8} Q-106 ${T - 3} -125 ${T + 81} L-59 ${T + 119} L30 ${T + 68} L90 ${T + 142} L127 ${T + 86} Q108 ${T - 3} 50 ${T - 8} Q0 ${T + 47} -50 ${T - 8}Z`} fill={d(p.jacketHi)} stroke={d(p.edge)} strokeWidth="4" /><path d={`M-113 ${T + 79} L-59 ${T + 109} L29 ${T + 58} M38 ${T + 64} L94 ${T + 132}`} fill="none" stroke={d('#E3D2AD')} strokeWidth="5" opacity=".65" /></g> : null}
        </g>}
      </g>
      : p.casual
      ? <g>
        <path d={`M-36 ${T + 1} L0 ${T + 44} L36 ${T + 1}Z`} fill={d(p.skin)} />
        <path d={`M-46 ${T - 2} L0 ${T + 46} L-20 ${T + 58} L-64 ${T + 12}Z M46 ${T - 2} L0 ${T + 46} L20 ${T + 58} L64 ${T + 12}Z`} fill={d(p.jacketHi)} stroke={d(p.edge)} strokeWidth="3" />
        <path d={`M0 ${T + 48} V${B + 6}`} stroke={d(p.edge)} strokeWidth="4" />
        {[0, 1, 2].map((i) => <circle key={i} cx="10" cy={T + 80 + i * 48} r="6" fill={d(p.edge)} />)}
      </g>
      : <g>
        <path d={`M-44 ${T - 1} Q0 ${T + 24} 44 ${T - 1} L0 ${T + 130}Z`} fill={d(p.shirt)} />
        <path d={`M-44 ${T - 1} L-8 ${T + 30} L-30 ${T + 40}Z M44 ${T - 1} L8 ${T + 30} L30 ${T + 40}Z`} fill={d('#FFFFFF')} opacity="0.55" />
        <path d={`M-48 ${T} L-66 ${T + 46} L-44 ${T + 60} L-54 ${T + 72} L0 ${T + 138} L54 ${T + 72} L44 ${T + 60} L66 ${T + 46} L48 ${T} L0 ${T + 122}Z`} fill={d(p.jacketHi)} stroke={d(p.edge)} strokeWidth="3" strokeLinejoin="round" />
        <circle cx="0" cy={T + 166} r="9" fill={d(p.edge)} />
      </g>}
    {p.looseTie ? <g transform={`translate(8 12) rotate(8 0 ${T + 36})`}>
      <path d={`M-12 ${T + 28} H12 L16 ${T + 47} L0 ${T + 61} L-16 ${T + 47}Z M-7 ${T + 58} H7 L19 ${T + 146} L0 ${T + 169} L-19 ${T + 146}Z`} fill={d('#667286')} stroke={d('#263448')} strokeWidth="2" />
      <path d={`M-5 ${T + 85} L11 ${T + 107}`} stroke={d('#A9AFB9')} strokeWidth="4" />
    </g> : null}
    {p.lanyard ? <g>
      <path d={`M-30 ${T + 2} L-10 ${T + 132} M30 ${T + 2} L10 ${T + 132}`} stroke={d(C.cyanDeep)} strokeWidth="8" strokeLinecap="round" />
      <rect x="-20" y={T + 128} width="40" height="54" rx="7" fill="#F4F1EA" stroke={d('#8A94A6')} strokeWidth="3" />
      <rect x="-20" y={T + 128} width="40" height="14" rx="6" fill={d(C.cyan)} />
      <circle cx="0" cy={T + 154} r="8" fill={d('#C7CEDB')} />
    </g> : null}
    <path d={`M-96 ${T + 78} L-102 ${B - 30}`} stroke={d(p.jacketHi)} strokeWidth="10" strokeLinecap="round" opacity="0.65" />
  </g>;

  // ---- head ----
  const face = 'M-152 -10 C-152 -100 -90 -146 0 -146 C90 -146 152 -100 152 -10 C154 34 150 60 130 88 C100 128 56 142 0 142 C-56 142 -100 128 -130 88 C-150 60 -154 34 -152 -10Z';
  const hairBack = () => {
    if (p.hairStyle === 'bob') return <path d="M-170 -10 C-178 -130 -100 -190 0 -190 C100 -190 178 -130 170 -10 L176 108 Q184 172 122 172 Q96 172 92 140 L-92 140 Q-96 172 -122 172 Q-184 172 -176 108Z" fill={ink} />;
    if (p.hairStyle === 'bun') return <g fill={ink}><circle cx="28" cy="-180" r="62" /><path d="M-162 0 C-170 -110 -100 -172 0 -172 C100 -172 170 -110 162 0 L150 56 L-150 56Z" /></g>;
    if (p.hairStyle === 'crop') return <path d="M-153 -12 C-156 -100 -92 -159 0 -159 C92 -159 156 -100 153 -12 L140 10 L-140 10Z" fill={ink} />;
    if (p.hairStyle === 'pony') return <g fill={ink}><path d="M118 -96 Q236 -80 196 46 Q184 92 150 108 Q178 34 130 -16Z" /><path d="M-162 0 C-170 -110 -100 -172 0 -172 C100 -172 170 -110 162 0 L150 56 L-150 56Z" /></g>;
    return <path d="M-158 -6 C-168 -110 -100 -170 0 -170 C100 -170 168 -110 158 -6 L146 24 L-146 24Z" fill={ink} />;
  };
  const hairFront = () => {
    const shine = (path: string) => <path d={path} fill="none" stroke={d(p.hairHi)} strokeWidth="13" strokeLinecap="round" opacity="0.85" />;
    switch (p.hairStyle) {
      case 'crop': return <g><path d="M-152 -7 C-158 -101 -92 -159 0 -159 C92 -159 158 -101 152 -7 L139 8 Q139 -51 106 -74 Q47 -98 -7 -85 Q-67 -75 -104 -79 Q-137 -53 -139 8Z" fill={ink} />{shine('M-92 -119 Q-48 -144 4 -142')}</g>;
      case 'curly': return <g>
        <path d="M-157 3 Q-172 -58 -145 -107 Q-126 -165 -65 -171 Q-7 -198 54 -178 Q125 -167 151 -114 Q176 -65 154 5 L137 12 Q139 -37 112 -63 Q81 -47 55 -69 Q25 -43 -4 -66 Q-34 -43 -62 -69 Q-94 -47 -119 -64 Q-141 -36 -138 13Z" fill={ink} />
        {[-127, -87, -44, 0, 45, 88, 127].map((x, i) => <circle key={x} cx={x} cy={-105 - Math.sin(i / 6 * Math.PI) * 56} r="34" fill={ink} />)}
        {shine('M-107 -128 Q-87 -145 -63 -143')}
        <path d="M8 -153 q22 -18 42 2 M81 -127 q22 -11 35 8" fill="none" stroke={d(p.hairHi)} strokeWidth="8" strokeLinecap="round" opacity=".65" />
      </g>;
      case 'bob': return <g>
        <path d="M-156 14 C-170 -110 -106 -170 0 -170 C112 -170 170 -106 156 14 Q150 40 140 48 Q140 -26 104 -62 Q70 -44 20 -56 Q-12 -66 -26 -92 Q-60 -52 -128 -46 Q-148 -20 -142 48 Q-152 40 -156 14Z" fill={ink} />
        {shine('M-108 -110 Q-72 -144 -22 -150')}
      </g>;
      case 'combed': return <g>
        <path d="M-154 -4 C-166 -112 -104 -168 4 -170 C110 -170 170 -108 154 -4 Q146 6 138 8 Q138 -54 108 -82 Q40 -60 -40 -76 Q-74 -84 -88 -102 Q-96 -78 -126 -66 Q-140 -40 -140 8 Q-148 6 -154 -4Z" fill={ink} />
        {shine('M-48 -142 Q30 -158 96 -122')}
        <path d="M-88 -104 Q-92 -140 -70 -158" stroke={d(p.hairHi)} strokeWidth="5" fill="none" strokeLinecap="round" />
      </g>;
      case 'short': return <g>
        <path d="M-154 -4 C-166 -112 -108 -166 -6 -168 Q14 -196 46 -186 Q36 -172 42 -164 C122 -150 166 -96 154 -4 Q146 6 138 8 Q136 -46 112 -74 L92 -56 L70 -80 L42 -60 L14 -82 L-18 -62 L-48 -84 L-78 -62 L-104 -76 Q-138 -48 -140 8 Q-148 6 -154 -4Z" fill={ink} />
        {shine('M-100 -112 Q-64 -142 -20 -146')}
      </g>;
      default: return <g>
        <path d="M-156 8 C-168 -108 -104 -168 0 -168 C108 -168 168 -108 156 8 Q146 22 140 24 Q138 -50 92 -82 Q20 -40 -66 -58 Q-116 -50 -136 -8 Q-142 8 -140 24 Q-150 18 -156 8Z" fill={ink} />
        {shine('M-104 -112 Q-68 -142 -18 -148')}
      </g>;
    }
  };

  const eye = (x: number, sx: number, key: string) => {
    const open = blink;
    if (mood.shut) return <path key={key} d={`M${x - 30 * sx} 0 Q${x} 26 ${x + 30 * sx} 0`} fill="none" stroke={faceInk} strokeWidth="11" strokeLinecap="round" />;
    if (mood.closed) return <path key={key} d={`M${x - 30 * sx} 16 Q${x} -16 ${x + 30 * sx} 16`} fill="none" stroke={faceInk} strokeWidth="10" strokeLinecap="round" />;
    if (open < 0.75) return <path key={key} d={`M${x - 30 * sx} 6 Q${x} 24 ${x + 30 * sx} 6`} fill="none" stroke={faceInk} strokeWidth="8" strokeLinecap="round" />;
    const ry = 37 * mood.eye * open * (p.tiredEyes ? .84 : 1);
    const gx = Math.max(-5, Math.min(5, gaze.x ?? 0));
    const gy = expression === 'smug' || expression === 'frozenGrin' || expression === 'deadpan' ? 0 : Math.max(-4, Math.min(4, gaze.y ?? 0));
    const id = `${uid}-${key}`;
    const small = expression === 'worried' || expression === 'stunned' || expression === 'frozenGrin';
    return <g key={key}>
      <defs><clipPath id={id}><ellipse cx={x} cy="8" rx={31 * sx} ry={ry} /></clipPath></defs>
      <ellipse cx={x} cy="8" rx={31 * sx} ry={ry} fill="#FFFDF9" />
      <g clipPath={`url(#${id})`}>
        <ellipse cx={x + gx} cy={11 + gy} rx={(small ? 22 : 27) * sx} ry={small ? 27 : 34} fill={d(p.iris)} />
        <ellipse cx={x + gx} cy={7 + gy} rx={(small ? 14 : 18) * sx} ry={small ? 19 : 24} fill={d('#1E1413')} />
        <ellipse cx={x + gx} cy={31 + gy} rx={17 * sx} ry="9" fill={d('#B9805C')} opacity="0.65" />
        <circle cx={x - 10 * sx + gx} cy={-6 + gy} r={small ? 8 : 11} fill="#FFFFFF" />
        <circle cx={x + 11 * sx + gx} cy={23 + gy} r="5" fill="#FFFFFF" />
      </g>
      {lid ? (() => {
        const top = 8 - ry - 8, w = 35 * sx, inner = x < turn ? 1 : -1;
        const mid = 8 - ry + lid.drop * 2 * ry, yIn = mid + lid.slant * ry * .7, yOut = mid - lid.slant * ry * .7;
        const yl = inner > 0 ? yOut : yIn, yr = inner > 0 ? yIn : yOut;
        return <g><path d={`M${x - w} ${top}H${x + w}V${yr}L${x - w} ${yl}Z`} fill={d(p.skin)}/><path d={`M${x - w} ${yl}L${x + w} ${yr}`} stroke={faceInk} strokeWidth="10" strokeLinecap="round"/></g>;
      })() : expression === 'deadpan' ? <g><path d={`M${x - 34 * sx} ${8 - ry * .5} V${8 - ry - 4} H${x + 34 * sx} V${8 - ry * .5}Z`} fill={d(p.skin)}/><path d={`M${x - 31 * sx} ${8 - ry * .5} H${x + 31 * sx}`} stroke={faceInk} strokeWidth="8" strokeLinecap="round" /></g> : <path d={`M${x - 33 * sx} ${8 - ry * 0.55} Q${x} ${8 - ry * 1.32} ${x + 33 * sx} ${8 - ry * 0.55}`} fill="none" stroke={faceInk} strokeWidth="9" strokeLinecap="round" />}
      {p.female ? <path d={`M${x + Math.sign(x - turn) * 31 * sx} ${8 - ry * 0.56} l${Math.sign(x - turn) * 13} -8`} stroke={faceInk} strokeWidth="6" strokeLinecap="round" /> : null}
    </g>;
  };

  const brow = (x: number, side: number) => expression === 'deadpan' ? <path d={`M${x - 24} -52 H${x + 24}`} stroke={faceInk} strokeWidth="8" strokeLinecap="round" /> : <path d={`M${x - side * 24} ${-52 + mood.browIn} Q${x} ${-60 + (mood.browIn + mood.browOut) / 2} ${x + side * 24} ${-52 + mood.browOut}`} fill="none" stroke={faceInk} strokeWidth={p.female ? 8 : p.heavyBrow ? 15 : 11} strokeLinecap="round" />;
  const mouth = () => {
    const line = d('#9A4A48');
    if (fierce) {
      const open = 92 + Math.max(.15, talk) * 34;
      return <g><path d={`M-37 103 Q-34 70 0 70 Q34 70 37 103 Q0 ${2 * open - 103} -37 103Z`} fill={line} stroke={line} strokeWidth="5" strokeLinejoin="round"/>
        <path d="M-25 82 Q0 70 25 82 L23 89 Q0 80 -23 89Z" fill="#FFFDF9"/></g>;
    }
    if (sorrow && talk > 0.08) {
      const h = 6 + talk * 16;
      return <path d={`M-22 ${94 + h * .3} Q-18 78 0 78 Q18 78 22 ${94 + h * .3} Q0 ${82 + h * .5} -22 ${94 + h * .3}Z`} fill={line} stroke={line} strokeWidth="6" strokeLinejoin="round"/>;
    }
    if (talk > 0.08) {
      const h = 12 + talk * 36, w = expression === 'angry' ? 36 : expression === 'sad' || expression === 'hurt' || expression === 'reflective' ? 19 : 25;
      return <g><path d={`M${-w} 78 Q0 ${expression === 'angry' ? 70 : 74} ${w} 78 Q${w * .82} ${78 + h} 0 ${78 + h} Q${-w * .82} ${78 + h} ${-w} 78Z`} fill={line}/>
        {talk > .5 ? <path d={`M${-w * .45} ${72 + h} Q0 ${62 + h} ${w * .45} ${72 + h} Q0 ${82 + h} ${-w * .45} ${72 + h}Z`} fill="#F29A93"/> : null}</g>;
    }
    switch (mood.mouth) {
      case 'stiffSmile': return <g><path d="M-49 77 Q0 69 49 77 L43 99 Q0 107 -43 99Z" fill="#FFFDF9" stroke={line} strokeWidth="5" strokeLinejoin="round" /><path d="M-29 80 V99 M-10 78 V101 M10 78 V101 M29 80 V99" stroke="#D9C6B9" strokeWidth="2" /></g>;
      case 'level': return <path d="M-26 87 H26" stroke={line} strokeWidth="7" strokeLinecap="round" />;
      case 'smirk': return <path d="M-28 85 Q3 101 31 76" fill="none" stroke={line} strokeWidth="7" strokeLinecap="round" />;
      case 'open': return <g><path d="M-28 76 Q0 76 28 76 Q22 110 0 110 Q-22 110 -28 76Z" fill={line} /><path d="M-13 102 Q0 90 13 102 Q0 112 -13 102Z" fill="#F29A93" /></g>;
      case 'shout': return <g><path d="M-34 74 Q0 70 34 74 Q30 118 0 118 Q-30 118 -34 74Z" fill={line} /><path d="M-16 108 Q0 94 16 108 Q0 119 -16 108Z" fill="#F29A93" /></g>;
      case 'o': return <ellipse cx="0" cy="88" rx="12" ry="15" fill={line} />;
      case 'smile': return <path d="M-24 80 Q0 104 24 80" fill="none" stroke={line} strokeWidth="7" strokeLinecap="round" />;
      case 'frown': return <path d="M-17 93 Q0 78 17 93" fill="none" stroke={line} strokeWidth="7" strokeLinecap="round" />;
      case 'flat': return <path d="M-15 87 Q0 84 15 87" fill="none" stroke={line} strokeWidth="7" strokeLinecap="round" />;
      default: return <path d="M-18 82 Q0 96 18 82" fill="none" stroke={line} strokeWidth="6.5" strokeLinecap="round" />;
    }
  };
  const farScale = view === 'front' ? 1 : 0.86;
  const eyeL = -64 + turn * (view === 'profile' ? 1.4 : 1);
  const eyeR = 64 + turn * (view === 'profile' ? 1.25 : 0.8);
  const nearClip = view === 'profile';
  const gStyle = p.glassStyle ?? 'default';
  const gStroke = gStyle === 'round' ? '#161A26' : gStyle === 'thin' ? '#8A7A6C' : '#3A3550';
  const gWidth = gStyle === 'round' ? 8 : gStyle === 'thin' ? 3.5 : 5;
  const gRx = gStyle === 'default' ? 24 : 42;
  const glasses = p.glasses ? <g fill="#CFE6FF" fillOpacity="0.08" stroke={d(gStroke)} strokeWidth={gWidth}>
    <rect x={eyeL - 46} y="-34" width="92" height="84" rx={gRx} />
    <rect x={eyeR - 46 * farScale} y="-34" width={92 * farScale} height="84" rx={gRx} />
    <path d={`M${eyeL + 46} -4 Q${(eyeL + eyeR) / 2} -18 ${eyeR - 46 * farScale} -4 M${eyeL - 46} -4 L-154 -16 M${eyeR + 46 * farScale} -4 L154 -16`} fill="none" />
    <path d={`M${eyeL - 30} -20 l18 -6 M${eyeR - 30} -20 l18 -6`} stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity="0.7" />
  </g> : null;

  const hs = headScale ?? p.headScale ?? 1;
  const head = <g transform={`translate(0 ${headY + breath + (hs - 1) * 120}) rotate(${mood.tilt + sway + slump * 5}) scale(${hs})`}>
    {p.cap ? null : hairBack()}
    {p.hairStyle !== 'bob' ? <g fill={d(p.skin)} stroke={d(p.shade)} strokeWidth="3"><ellipse cx="-150" cy="22" rx="23" ry="29" /><ellipse cx="150" cy="22" rx="23" ry="29" /></g> : null}
    <path d={face} fill={d(p.skin)} />
    <ellipse cx={-100 + turn} cy="62" rx="31" ry="18" fill="#F37F86" opacity={mood.blush * (1 - dim)} />
    <ellipse cx={100 + turn * 0.6} cy="62" rx={31 * farScale} ry="18" fill="#F37F86" opacity={mood.blush * (1 - dim)} />
    <path d={`M${-112 + turn} 56 l-7 13 M${-96 + turn} 56 l-7 13 M${104 + turn * 0.6} 56 l-7 13 M${120 + turn * 0.6} 56 l-7 13`} stroke="#E4626C" strokeWidth="3" strokeLinecap="round" opacity={mood.blush * 0.7 * (1 - dim)} />
    {eye(eyeL, 1, 'l')}
    {nearClip ? eye(eyeR - 14, 0.7, 'r') : eye(eyeR, farScale, 'r')}
    <path d={`M${turn * 1.3 - 6} 56 q8 7 15 0`} fill="none" stroke={d(p.shade)} strokeWidth="5" strokeLinecap="round" />
    <g transform={`translate(${turn} 0)`}>{mouth()}</g>
    {p.tiredEyes ? <g fill="none" stroke={d(p.shade)} strokeWidth="4" strokeLinecap="round" opacity=".6"><path d={`M${eyeL - 23} 49 Q${eyeL} 57 ${eyeL + 22} 49`} /><path d={`M${eyeR - 23} 49 Q${eyeR} 57 ${eyeR + 22} 49`} /></g> : null}
    {brow(eyeL, -1)}
    {brow(eyeR, 1)}
    {glasses}
    {p.cap ? <g>
      <path d="M-160 -2 C-170 -118 -104 -176 0 -178 C108 -176 170 -118 160 -2 Q150 -22 120 -44 Q0 -72 -120 -44 Q-150 -22 -160 -2Z" fill={d(p.cap)} stroke={d(p.edge)} strokeWidth="4" />
      <path d="M-100 -118 Q-50 -154 14 -156" fill="none" stroke={d(p.capHi ?? p.cap)} strokeWidth="13" strokeLinecap="round" opacity="0.85" />
      <path d="M-120 -44 Q0 -72 120 -44" fill="none" stroke={d(p.edge)} strokeWidth="5" opacity="0.5" />
    </g> : hairFront()}
    {p.ruffled ? <path d="M-88 -150 L-108 -177 L-69 -165 L-43 -188 L-37 -167 M65 -157 L99 -173 L91 -147" fill={ink} stroke={ink} strokeWidth="6" strokeLinejoin="round" /> : null}
    {mood.tear ? <g><path d="M96 66 Q86 92 96 106 Q112 92 96 66Z" fill="#BFE8FF" stroke="#7FC4EA" strokeWidth="3" /><circle cx="94" cy="92" r="4" fill="#fff" opacity="0.9" /></g> : null}
    {p.sideburns ? <g fill={d(p.sideburns)} opacity="0.95"><path d="M-146 -6 Q-152 34 -140 66 L-124 64 Q-130 24 -128 -2Z" /><path d="M146 -6 Q152 34 140 66 L124 64 Q130 24 128 -2Z" /></g> : null}
    {headExtra}
    {p.grey ? <path d="M-132 -70 Q-124 -112 -92 -136" fill="none" stroke={d('#B9B4BC')} strokeWidth="5" strokeLinecap="round" opacity="0.75" /> : null}
  </g>;

  const behind = armPose(1).wrist[1] <= T + 40; // chin pose draws the arm over the head
  const rigSize = size * (p.stature ?? 1);
  const chairPalette = p.wardrobe
    ? {back: C.charcoal, edge: C.cyanDeep, legs: C.navy, seat: C.slate}
    : {back: '#40557A', edge: '#66809F', legs: '#2E3F5E', seat: '#56709A'};
  const carriedCase = (briefcase ?? (look === 'father' && !seated && poseGesture === 'rest')) ? <g transform={`translate(160 ${T + 363 + breath * .45})`}>
    <path d="M-34 -69 V-92 Q-34 -105 -20 -105 H20 Q34 -105 34 -92 V-69" fill="none" stroke={d('#7A7166')} strokeWidth="10" />
    <rect x="-99" y="-70" width="198" height="132" rx="15" fill={d('#3B3938')} stroke={d('#746957')} strokeWidth="5" />
    <path d="M-96 -27 Q0 0 96 -27 M-78 -58 V50 M78 -58 V50" fill="none" stroke={d('#81725C')} strokeWidth="3" />
    <rect x="-13" y="-20" width="26" height="20" rx="3" fill={d('#C9A961')} />
  </g> : null;
  const bw = p.bodyW ?? 1;
  const leadWrist = armPose(1).wrist;
  const two = poseGesture === 'phoneBoth';
  const itemNode = item ? <g transform={`translate(0 ${breath * 0.45})${two ? ` translate(0 ${T + 150}) scale(1.7) translate(0 ${-(T + 150)})` : ''}`}><HeldItem item={item} w={two ? [0, T + 150] : [leadWrist[0] * bw, leadWrist[1]]} flip={facing === 'left'} slip={slip} title={itemTitle} value={itemValue} tone={itemTone} /></g> : null;
  const bodyTilt = lean + run * 9 + slump * 3;
  if (part === 'arms') return <g transform={`translate(${position.x} ${position.y}) scale(${facing === 'left' ? -rigSize : rigSize} ${rigSize})`}>
    <g transform={`rotate(${bodyTilt} 0 -228)`}>
      <g transform={`translate(0 ${breath * 0.45})`}><g transform={`scale(${bw} 1)`}>{arm(-1)}{arm(1)}</g></g>
      {itemNode}
    </g>
  </g>;
  return <g transform={`translate(${position.x} ${position.y}) scale(${facing === 'left' ? -rigSize : rigSize} ${rigSize})`}>
    <ellipse cx="0" cy="-4" rx="150" ry="17" fill="#000000" opacity="0.22" />
    {backNode}
    {legsNode}
    <g transform={`rotate(${bodyTilt} 0 -228)`}>
      {seated && chair && !backNode ? <g>
        <rect x="-148" y={T - 6} width="296" height={-T - 150} rx="46" fill={d(chairPalette.back)} stroke={d(chairPalette.edge)} strokeWidth="7" />
        <path d={`M-118 ${B + 66} V-12 M118 ${B + 66} V-12`} stroke={d(chairPalette.legs)} strokeWidth="20" strokeLinecap="round" />
        <rect x="-164" y={B + 28} width="328" height="42" rx="21" fill={d(chairPalette.seat)} />
      </g> : null}
      {legsNode ? null : <g transform={`scale(${bw} 1)`}>{legs}</g>}
      {carriedCase}
      <g transform={`translate(0 ${breath * 0.45})`}><g transform={`scale(${bw} 1)`}>{torso}{arm(-1)}{behind ? null : arm(1)}</g>{overArms}</g>
      {head}
      {behind ? <g transform={`translate(0 ${breath * 0.45})`}><g transform={`scale(${bw} 1)`}>{arm(1)}</g></g> : null}
      {itemNode}
    </g>
  </g>;
};

export default CuteRig;
