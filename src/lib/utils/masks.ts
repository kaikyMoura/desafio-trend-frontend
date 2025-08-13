/**
 * Apply CNPJ mask
 * @param value - The value to apply the mask to
 * @returns The masked value
 */
export const applyCnpjMask = (value: string) => {
    const numbers = value.replace(/\D/g, '');
    return numbers.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, '$1.$2.$3/$4-$5');
};

/**
 * Apply phone mask
 * @param value - The value to apply the mask to
 * @returns The masked value
 */
export const applyPhoneMask = (value: string) => {
    const numbers = value.replace(/\D/g, '');
    if (numbers.length <= 10) {
        return numbers.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
    } else {
        return numbers.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
    }
};

/**
 * Apply CEP mask
 * @param value - The value to apply the mask to
 * @returns The masked value
 */
export const applyCepMask = (value: string) => {
    const numbers = value.replace(/\D/g, '');
    return numbers.replace(/(\d{5})(\d{3})/, '$1-$2');
};