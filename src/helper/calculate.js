import { convertToMeter } from "./convertToMeter";

export const calculateVolume = ({panjang, lebar, tinggi, panjangUnit, lebarUnit, tinggiUnit}) => {
    if (!panjang || !lebar || !tinggi) return 0;

    const panjangM = convertToMeter(panjang, panjangUnit);
    const lebarM = convertToMeter(lebar, lebarUnit);
    const tinggiM = convertToMeter(tinggi, tinggiUnit);

    return (panjangM * lebarM * tinggiM).toFixed(6);
};

// Hitung luas (panjang x lebar) dalam m²
export const calculateArea = ({panjang, tinggi, panjangUnit, tinggiUnit}) => {
    if (!panjang || !tinggi) return 0;

    const panjangM = convertToMeter(panjang, panjangUnit);
    const lebarM = convertToMeter(tinggi, tinggiUnit);

    return (panjangM * lebarM).toFixed(3);
};