import Controller from '@ember/controller';
import { computed, set } from '@ember/object';
import { later, cancel } from '@ember/runloop';

function randPrice(min = 1, max = 500) {
  return +(Math.random() * (max - min) + min).toFixed(2);
}

function randDateWithinYear() {
  const days = Math.floor(Math.random() * 365);
  return new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();
}

export default Controller.extend({
  selectedExchange: 'ALL',
  _timer: null,

  stocksToRender: computed('model.[]', 'selectedExchange', function() {
    const selected = this.selectedExchange;
    const stocks = this.model || [];

    if (selected === 'ALL') {
      return stocks;
    }

    return stocks.filter((stock) => stock.exchange === selected);
  }),

  init() {
    this._super(...arguments);
    this._scheduleUpdate();
  },

  willDestroy() {
    this._super(...arguments);
    if (this._timer) {
      cancel(this._timer);
    }
  },

  _updateStockPrices() {
    const stocks = this.model || [];
    for (const stock of stocks) {
      const open = randPrice();
      const high = +(open + Math.random() * 5).toFixed(2);
      const low = +(open - Math.random() * 5).toFixed(2);
      const close = +(Math.random() * (high - low) + low).toFixed(2);
      const bid = +(close - Math.random() * 0.5).toFixed(2);
      const ask = +(close + Math.random() * 0.5).toFixed(2);
      const tradeDate = randDateWithinYear();

      set(stock, 'open', open);
      set(stock, 'high', high);
      set(stock, 'low', low);
      set(stock, 'close', close);
      set(stock, 'bid', bid);
      set(stock, 'ask', ask);
      set(stock, 'tradeDate', tradeDate);
    }
  },

  _scheduleUpdate() {
    this._timer = later(this, () => {
      this._updateStockPrices();
      this._scheduleUpdate();
    }, 2000);
  }
});
