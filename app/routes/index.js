import Route from '@ember/routing/route';
import EmberObject from '@ember/object';
import { A as createArray } from '@ember/array';

const SampleSymbols = {
  TDWL: [
    '1010',
    '1020',
    '1090',
    '2040',
    '1040'
  ],
  DFM: [
    'EMAAR',
    'DFM',
    'DIB',
    'SHUAA',
    'UPP'
  ]
};

function randPrice(min = 1, max = 500) {
  return +(Math.random() * (max - min) + min).toFixed(2);
}

function randDateWithinYear() {
  const days = Math.floor(Math.random() * 365);
  return new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();
}

function makeStock(exchange, symbol) {
  const open = randPrice();
  const high = +(open + Math.random() * 5).toFixed(2);
  const low = +(open - Math.random() * 5).toFixed(2);
  const close = +(Math.random() * (high - low) + low).toFixed(2);
  const bid = +(close - Math.random() * 0.5).toFixed(2);
  const ask = +(close + Math.random() * 0.5).toFixed(2);
  const tradeDate = randDateWithinYear();

  return EmberObject.create({
    symbol,
    exchange,
    open,
    high,
    low,
    close,
    bid,
    ask,
    tradeDate
  });
}

export default Route.extend({
  model() {
    const stocks = createArray();

    Object.entries(SampleSymbols)
      .map(([exchange, symbols]) => symbols.map((symbol) => makeStock(exchange, symbol)))
      .flat()
      .forEach((stock) => stocks.pushObject(stock));

    return stocks;
  }
});
