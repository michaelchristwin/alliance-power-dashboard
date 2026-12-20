import { RollupV1ABI } from "./abis/RollupV1.abi";
import { RollupV2ABI } from "./abis/RollupV2.abi";

export const RollupV1 = {
  address: "0xf8f2d4315DB5db38f3e5c45D0bCd59959c603d9b",
  abi: RollupV1ABI,
} as const;

export const RollupV2 = {
  address: "0x9a9ED9b9A9BEC10d1B5E41b1873E78d19501D5Fa",
  abi: RollupV2ABI,
} as const;
