var sister;
var hasRequiredSister;
function requireSister() {
  if (hasRequiredSister) return sister;
  hasRequiredSister = 1;
  var Sister;
  Sister = function() {
    var sister2 = {}, events = {};
    sister2.on = function(name, handler) {
      var listener = { name, handler };
      events[name] = events[name] || [];
      events[name].unshift(listener);
      return listener;
    };
    sister2.off = function(listener) {
      var index = events[listener.name].indexOf(listener);
      if (index !== -1) {
        events[listener.name].splice(index, 1);
      }
    };
    sister2.trigger = function(name, data) {
      var listeners = events[name], i;
      if (listeners) {
        i = listeners.length;
        while (i--) {
          listeners[i].handler(data);
        }
      }
    };
    return sister2;
  };
  sister = Sister;
  return sister;
}
export {
  requireSister as r
};
