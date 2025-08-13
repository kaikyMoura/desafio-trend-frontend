/**
 * ApiResponse interface
 * @description Interface for the API response
 * @template T - The type of the data
 * @property {T} data - The data of the response
 * @property {number} status - The status of the response
 * @property {string} statusText - The status text of the response
 * @property {string} message - The message of the response
 * @property {string} error - The error of the response
 */
export interface ApiResponse<T> {
    data?: T;
    status: number;
    message?: string;
    error?: string;
}
