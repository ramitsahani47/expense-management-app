
export const generateEmail = (prefix: string) => {
    return `${prefix}${Date.now()}@gmail.com`;
}