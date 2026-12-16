const NodeHelper = require("node_helper");
const {urls,parse} = require("./sources");

module.exports = NodeHelper.create({
  start() {
    this.cache = [];
  },
  async socketNotificationReceived(type) {
    if (type !== "UKR_GET") return;
    if (!this.pending) {
      this.pending = Promise.all(urls.map(async (url,i) => {
        const old = this.cache[i];
        if (old && Date.now()-old.time < 900000) return old.rows;
        try {
          const res = await fetch(url,{signal:AbortSignal.timeout(18000)});
          if (!res.ok) throw Error("HTTP "+res.status);
          const rows = parse(i,await res.text());
          this.cache[i] = {time:Date.now(),rows};
          return rows;
        } catch (err) {
          console.warn("[MMM-UKReservoirs]",url,err.message);
          return (old?.rows || []).map(row => ({...row,cached:true}));
        }
      })).then(groups => this.sendSocketNotification("UKR_DATA",groups.flat()))
        .finally(() => {this.pending = null;});
    }
    await this.pending;
  }
});
