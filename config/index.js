// export const BASE_WP_URL = 'https://wp.vehicletracking.qa/';

const dev = process.env.NODE_ENV !== 'production';
export const BASEPATH = dev ? 'https://wp.vehicletracking.qa/' : 'https://wp.vehicletracking.qa/';
export const NODEAPI = "https://costcalculator.fleetmanagement.ae:3009/api/"