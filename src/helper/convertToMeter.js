export const convertToMeter = (value, unit) => {
    const conversions = {
        'mm': 0.001,
        'cm': 0.01,
        'dm': 0.1,
        'm': 1,
        'km': 1000,
        'in': 0.0254,
        'ft': 0.3048,
    };
    return parseFloat(value).toFixed(2) * conversions[unit];
};