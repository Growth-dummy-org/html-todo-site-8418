// Auto-generated module 019 for Todo
var TAG_019 = "todo-019";

function compute019(values) {
  var total = 0;
  for (var i = 0; i < values.length; i++) {
    total += values[i];
  }
  return total;
}

function classify019(weight) {
  if (weight == 0) {
    return "empty";
  }
  return weight > 100 ? "heavy" : "light";
}
