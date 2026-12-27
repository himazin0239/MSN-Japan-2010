var _____WB$wombat$assign$function_____ = function (name) { return (globalThis._wb_wombat && globalThis._wb_wombat.local_init && globalThis._wb_wombat.local_init(name)) || globalThis[name]; }; if (!globalThis.__WB_pmw) { globalThis.__WB_pmw = function (obj) { this.__WB_source = obj; return this; } } {
  let window = _____WB$wombat$assign$function_____("window");
  let self = _____WB$wombat$assign$function_____("self");
  let document = _____WB$wombat$assign$function_____("document");
  let location = _____WB$wombat$assign$function_____("location");
  let top = _____WB$wombat$assign$function_____("top");
  let parent = _____WB$wombat$assign$function_____("parent");
  let frames = _____WB$wombat$assign$function_____("frames");
  let opener = _____WB$wombat$assign$function_____("opener");

  if (!window.Msn) { window.Msn = {}; }
  Msn.Report = new function () {
    var me = this; var w = window; this.TrackEvent = function (cm, ce, hl, tgt, gt1) {
      if (!gt1) { gt1 = ''; }
      if (Msn.Linktracking) { var cr = { prop11: cm, prop13: ce, prop14: hl, prop16: gt1, prop15: w.s.pageName }; Msn.Linktracking.TrackReport(tgt, cr); }
      if (Msn.Gtracking) { var tu = Msn.Gtracking.CreateReport2(tgt, cm, ce, hl, gt1); if (tu) { Msn.Gtracking.TrackReport(tu); } }
    }; this.TrackForm = function (frm) {
      var cr, rd = true; if (Msn.Linktracking) { cr = Msn.Linktracking.CreateReport(frm); if (cr) { rd = Msn.Linktracking.TrackReport(frm.getAttribute("action"), cr); } }
      if (Msn.Gtracking) { var tu = Msn.Gtracking.CreateReport(frm); if (tu) { rd = Msn.Gtracking.TrackReport(tu); } }
      return rd;
    }; return this;
  };
}