// utils/aave.js

const fetchAaveReserveDetails = async () => {
  const response = await fetch('https://www.bitpont.com/api/v1/read/aave.reserve?network=base');
  const data = await response.json();

  if (data.chain === 8453 && data.underlying === 'USDC') {
    return {
      rateUpdatedAt: data.rateUpdatedAt,
      paused: data.paused,
      frozen: data.frozen
    };
  }

  throw new Error('Invalid reserve details');
};

export { fetchAaveReserveDetails };