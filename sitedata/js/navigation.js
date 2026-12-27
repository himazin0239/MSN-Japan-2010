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
  Msn.Navigation = new function () {
    var w = window; var d = document; this.OpenNew = function (a) {
      var win = null; if (a.href) { win = w.open(a.href); if (win && Msn.Gtracking) { Msn.Gtracking.TrackClick(a); } }
      if (event) { event.returnValue = (win === null); }
      return (win === null);
    }; this.OpenPopup = function (a, p, n, r) {
      if (a.href) {
        var h = a.href; if (!n) { n = ""; }
        if (r) { h = h + "&" + r + '=' + document.URL; }
        var win = w.open(h, n, p); if (Msn.Gtracking) { Msn.Gtracking.TrackClick(a, (!win ? 'BLOCKED' : '')); }
      }
      if (event) { event.returnValue = false; }
      return false;
    }; this.AddBookmark = function (a, msg) {
      if (w.external && typeof (w.external.AddFavorite) != "undefined") { var u = a.href; var t = a.getAttribute("title"); w.external.AddFavorite((((u != '#') && (u != d.location.href + '#')) ? u : d.location.href), (t ? t : d.title)); }
      else { var m = (msg ? msg : "Press {0} to bookmark this page."); w.alert(m.replace("{0}", (w.navigator.platform.indexOf("Mac") < 0 ? "Ctrl+D" : "Command+D"))); }
      return false;
    };
  };
}