import { Counter } from "./types";

export function incrementCounter(counter: Counter): Counter {
  if (counter.type === "row") {
    if (counter.mode === "simple") {
      counter.currentRow++;
    } else if (counter.mode === "repeat") {
      if (counter.currentRow < counter.repeatLength) {
        counter.currentRow++;
      } else if (counter.currentRow === counter.repeatLength) {
        counter.currentRow = 1;
        counter.repeatsDone++;
      }
    }
    counter.totalRows++;
    counter.updatedAt = Date.now();
    var newCounter = { ...counter };
    return newCounter;
  } else if (counter.type === "stitch") {
    counter.stitches++;
    counter.increases++;
    counter.totalStitches++;
    counter.updatedAt = Date.now();
    var newCounter = { ...counter };
    return newCounter;
  } else if (counter.type === "other") {
    counter.counter++;
    counter.updatedAt = Date.now();
    var newCounter = { ...counter };
    return newCounter;
  }
  return counter;
}

export function decrementCounter(counter: Counter): Counter {
  if (counter.type === "row") {
    if (counter.mode === "simple") {
      if (counter.currentRow > 0) {
        counter.currentRow--;
      }
    } else if (counter.mode === "repeat") {
      if (counter.currentRow > 1) {
        counter.currentRow--;
      } else if (counter.currentRow === 1 && counter.repeatsDone > 0) {
        counter.currentRow = counter.repeatLength;
        counter.repeatsDone--;
      }
    }
    counter.totalRows--;
    counter.updatedAt = Date.now();
    var newCounter = { ...counter };
    return newCounter;
  } else if (counter.type === "stitch") {
    if (counter.stitches > 0) {
      counter.stitches--;
      counter.decreases++;
      counter.totalStitches--;
    }
    counter.updatedAt = Date.now();
    var newCounter = { ...counter };
    return newCounter;
  } else if (counter.type === "other") {
    counter.counter--;
    counter.updatedAt = Date.now();
    var newCounter = { ...counter };
    return newCounter;
  }
  return counter;
}

export function resetCounter(counter: Counter): Counter {
  if (counter.type == "stitch") {
    counter.stitches = 0;
    counter.increases = 0;
    counter.decreases = 0;
  } else if (counter.type == "row") {
    if (counter.mode === "simple") {
      counter.currentRow = 0;
    } else if (counter.mode === "repeat") {
      counter.currentRow = 0;
      counter.repeatsDone = 0;
    }
  } else if (counter.type == "other") {
    counter.counter = 0;
  }
  counter.updatedAt = Date.now();
  var newCounter = { ...counter };
  return newCounter;
}
export function resetGlobalCounter(counter: Counter): Counter {
  counter.stitches = 0;
  counter.mode = "simple";
  counter.type = "other";
  counter.name = "Counter";
  counter.currentRow = 0;
  counter.totalRows = 0;
  counter.repeatLength = 0;
  counter.repeatsDone = 0;
  counter.increases = 0;
  counter.decreases = 0;
  counter.totalStitches = 0;
  counter.counter = 0;
  counter.updatedAt = Date.now();
  var newCounter = { ...counter };
  return newCounter;
}

// export function increaseStitches(counter: Counter): Counter {
//   if (counter.type === "stitch") {
//     counter.stitches++;
//     counter.increases++;
//     counter.totalStitches++;
//     counter.updatedAt = Date.now();
//     var newCounter = { ...counter };
//     return newCounter;
//   } else if (counter.type === "other") {
//     counter.counter++;
//     counter.updatedAt = Date.now();
//     var newCounter = { ...counter };
//     return newCounter;
//   }
//   return counter;
// }

// export function decreaseStitches(counter: Counter): Counter {
//   if (counter.type === "stitch") {
//     if (counter.stitches > 0) {
//       counter.stitches--;
//       counter.decreases++;
//       counter.totalStitches--;
//     }
//     counter.updatedAt = Date.now();
//     var newCounter = { ...counter };
//     return newCounter;
//   } else return counter;
// }

export function setCounterName(counter: Counter, name: string): Counter {
  counter.name = name;
  counter.updatedAt = Date.now();
  var newCounter = { ...counter };
  return newCounter;
}

export function setCounterMode(
  counter: Counter,
  mode: "simple" | "repeat",
): Counter {
  counter.mode = mode;
  counter.updatedAt = Date.now();
  var newCounter = { ...counter };
  return newCounter;
}

export function setCounterType(
  counter: Counter,
  type: "stitch" | "row" | "other",
): Counter {
  counter.type = type;
  counter.updatedAt = Date.now();
  var newCounter = { ...counter };
  return newCounter;
}

export function createCounter(name: string): Counter {
  return {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    name,
    mode: "simple",
    type: "other",
    currentRow: 0,
    repeatLength: 0,
    repeatsDone: 0,
    totalRows: 0,
    stitches: 0,
    increases: 0,
    decreases: 0,
    totalStitches: 0,
    counter: 0,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };
}
