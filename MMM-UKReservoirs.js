Module.register("MMM-UKReservoirs", {
  defaults: {
    width:"450px", updateInterval:21600000, useColour:true, showBars:true,
    locations:["Yorkshire","North West","South West","Pennine Sources","Dee & Vyrnwy","Roadford","Colliford"]
  },
  getStyles() { return ["MMM-UKReservoirs.css"]; },
  getHeader() { return this.data.header ?? "UK Reservoirs"; },
  start() {
    const request = () => this.sendSocketNotification("UKR_GET",{});
    request();
    this.timer = setInterval(request,Math.max(900000,Number(this.config.updateInterval)||21600000));
  },
  socketNotificationReceived(type,rows) {
    if (type === "UKR_DATA") {
      this.rows = rows;
      this.updateDom(0);
    }
  },
  getDom() {
    const root = document.createElement("div");
    root.className = "ukr-panel small";
    root.style.width = this.config.width;
    const add = (parent,cls,value="") => {
      const el = document.createElement("div");
      el.className = cls;
      el.textContent = value;
      parent.appendChild(el);
      return el;
    };
    if (!this.rows) {
      add(root,"ukr-note","Loading reservoir levels…");
      return root;
    }
    const head = add(root,"ukr-row ukr-head");
    for (const label of ["Reservoir / area","Full","Last year","Report"]) add(head,"",label);
    let cached = false;
    const pct = n => n == null ? "—" : n.toFixed(1)+"%";
    for (const name of this.config.locations) {
      const item = this.rows.find(r => r.name === name);
      const row = add(root,"ukr-row");
      add(row,"",name+(item?.cached?" *":""));
      if (!item) {
        add(row,"ukr-missing","Unavailable");
        continue;
      }
      cached ||= item.cached;
      const level = add(row,"bright",pct(item.level));
      const colour = this.config.useColour ? (item.level < 40 ? "#ed968c" : item.level < 60 ? "#e8c66b" : "#85cced") : "#ddd";
      level.style.color = colour;
      add(row,"",pct(item.last));
      add(row,"ukr-date",item.date.replace(" "+new Date().getFullYear(),""));
      if (this.config.showBars) {
        const fill = add(add(row,"ukr-track"),"");
        fill.style.width = item.level+"%";
        fill.style.backgroundColor = colour;
      }
    }
    if (cached) add(root,"ukr-note","* Last saved reading · refresh failed");
    return root;
  }
});
