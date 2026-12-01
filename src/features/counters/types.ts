export type CounterMode = "simple" | "repeat";
export type CounterType = "stitch" | "row" | "other";

export interface Counter {
  id: string;
  name: string;
  mode: CounterMode;
  type: CounterType;

  currentRow: number;
  totalRows: number;
  repeatLength: number;
  repeatsDone: number;

  totalStitches: number;
  stitches: number;
  increases: number;
  decreases: number;

  counter: number;

  createdAt: number;
  updatedAt: number;
}
