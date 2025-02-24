export interface ComboModel {
    value: number | string;
    label: string;
}

// Define the structure of the data that will be returned from the backend for the task status of kogito.
export interface EstatusTask {
    id: string,
    name: string,
    state: number,
    phase: string,
    phaseStatus: string,
    parameters: string,
    results: string
}