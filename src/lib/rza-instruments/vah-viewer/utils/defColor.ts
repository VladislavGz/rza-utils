import { COLORS } from "./COLORS";

let counter = -1;

function getNextColor() {
    counter++;
    if (counter > COLORS.length - 1) reset();
    return COLORS[counter];
}

function reset() {
    counter = -1;
}

export const defaultColorApi = {
    getNextColor,
    reset
}
