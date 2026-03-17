/**
 * Base API utility para moviesService.
 * Simula latencia de red sobre mock data local.
 */

const SIMULATED_DELAY_MS = 300;

/**
 * Simula una llamada asíncrona a la API devolviendo datos mock.
 * @param {*} data - Los datos a devolver.
 * @returns {Promise<*>}
 */
export function fakeRequest(data) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (data === null || data === undefined) {
        reject(new Error("Not found"));
      } else {
        resolve(data);
      }
    }, SIMULATED_DELAY_MS);
  });
}
