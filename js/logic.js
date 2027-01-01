// Reine Aufgabenlogik ohne Oberfläche, damit sie in Node testbar ist.
(() => {
  const DIRS = [[0, -1], [1, 0], [0, 1], [-1, 0]]; // oben, rechts, unten, links

  function runRobot(task, program, repeat = 1) {
    let { x, y, dir } = task.start;
    const path = [{ x, y, dir }];
    for (let r = 0; r < repeat; r++) {
      for (const cmd of program) {
        if (cmd === 'L') dir = (dir + 3) % 4;
        else if (cmd === 'R') dir = (dir + 1) % 4;
        else {
          const nx = x + DIRS[dir][0], ny = y + DIRS[dir][1];
          const blocked = nx < 0 || ny < 0 || nx >= task.w || ny >= task.h ||
            task.walls.some(([a, b]) => a === nx && b === ny);
          if (blocked) return { path, crashed: true, ok: false };
          x = nx; y = ny;
        }
        path.push({ x, y, dir });
      }
    }
    return { path, crashed: false, ok: x === task.goal[0] && y === task.goal[1] };
  }

  function evalGate(expr, inputs) {
    if (typeof expr === 'string') return !!inputs[expr];
    const [op, ...args] = expr;
    const v = args.map(a => evalGate(a, inputs));
    if (op === 'not') return !v[0];
    return op === 'and' ? v.every(Boolean) : v.some(Boolean);
  }

  function checkGate(task, inputs) {
    const fixedOk = Object.entries(task.need || {}).every(([k, v]) => !!inputs[k] === v);
    if (!fixedOk) return { ok: false, msg: 'Achte auf die Bedingung in der Aufgabe: Ein Schalter ist vorgegeben.' };
    const on = evalGate(task.expr, inputs);
    return on === task.goal ? { ok: true } : { ok: false, msg: `Die Lampe ist jetzt ${on ? 'an' : 'aus'}.` };
  }

  function checkRect(goal, w, h) {
    const area = w * h, perim = 2 * (w + h);
    if (goal.area && area !== goal.area) return { ok: false, msg: `Dein Rechteck hat ${area} Kästchen, gesucht sind ${goal.area}.` };
    if (goal.perim && perim !== goal.perim) return { ok: false, msg: `Dein Rechteck hat den Umfang ${perim}, gesucht ist ${goal.perim}.` };
    if (goal.square && w !== h) return { ok: false, msg: 'Die Fläche stimmt. Bei einem Quadrat sind aber alle Seiten gleich lang.' };
    if (goal.maxArea && area !== goal.maxArea) return { ok: false, msg: `Der Umfang stimmt, die Fläche ist ${area}. Es geht noch größer.` };
    return { ok: true };
  }

  // Waage: Zustand [xLinks, zahlLinks, xRechts, zahlRechts]
  const BALANCE_OPS = [
    { id: 'n', label: '− 1', can: s => s[1] > 0 && s[3] > 0, run: s => [s[0], s[1] - 1, s[2], s[3] - 1] },
    { id: 'x', label: '− x', can: s => s[0] > 0 && s[2] > 0, run: s => [s[0] - 1, s[1], s[2] - 1, s[3]] },
    { id: 'd2', label: ': 2', can: s => s.every(v => v % 2 === 0), run: s => s.map(v => v / 2) },
    { id: 'd3', label: ': 3', can: s => s.every(v => v % 3 === 0), run: s => s.map(v => v / 3) }
  ];
  const balanceSolved = s => (s[0] === 1 && s[1] === 0 && s[2] === 0) || (s[2] === 1 && s[3] === 0 && s[0] === 0);

  function solveBalance(start) {
    const queue = [[start, []]], seen = new Set([start.join()]);
    while (queue.length) {
      const [s, ops] = queue.shift();
      if (balanceSolved(s)) return ops;
      for (const op of BALANCE_OPS) {
        if (!op.can(s)) continue;
        const n = op.run(s);
        if (!seen.has(n.join())) { seen.add(n.join()); queue.push([n, [...ops, op.id]]); }
      }
    }
    return null;
  }

  // Kästchen, die für die Symmetrie ergänzt werden müssen (v senkrecht, h waagerecht, p Punkt)
  function mirrorCells({ w, h, sym, cells }) {
    return cells.flatMap(([x, y]) => {
      const r = [w - 1 - x, y], d = [x, h - 1 - y], p = [w - 1 - x, h - 1 - y];
      return sym === 'v' ? [r] : sym === 'h' ? [d] : sym === 'p' ? [p] : [r, d, p];
    });
  }

  function checkPick(want, got) {
    const wrong = got.filter(n => !want.includes(n)), missing = want.length - (got.length - wrong.length);
    if (wrong.length) return { ok: false, msg: `Die ${wrong[0]} gehört nicht dazu.` };
    return missing ? { ok: false, msg: missing === 1 ? 'Bis hierher richtig. Eine Zahl fehlt noch.' : `Bis hierher richtig. Es fehlen noch ${missing} Zahlen.` } : { ok: true };
  }

  function checkStacks(goal, v) {
    const mean = v.reduce((a, b) => a + b, 0) / v.length, range = Math.max(...v) - Math.min(...v);
    const de = n => String(Math.round(n * 100) / 100).replace('.', ',');
    if (goal.exact && goal.exact.some((n, i) => n !== v[i])) return { ok: false, msg: 'Mindestens eine Säule hat noch nicht die richtige Höhe.' };
    if (goal.level && v.some(n => n !== v[0])) return { ok: false, msg: 'Die Stapel sind noch nicht gleich hoch.' };
    if (goal.mean && mean !== goal.mean) return { ok: false, msg: `Der Mittelwert ist gerade ${Number.isInteger(mean * 100) ? '' : 'ungefähr '}${de(mean)}.` };
    if (goal.range && range !== goal.range) return { ok: false, msg: `Der Mittelwert stimmt. Die Spannweite ist gerade ${range}.` };
    if (goal.mixed && v.every(n => n === v[0])) return { ok: false, msg: 'Der Mittelwert stimmt. Die Säulen sollen aber verschieden hoch sein.' };
    return { ok: true };
  }

  function parseNumber(text) {
    let t = String(text).trim().replace(/^[−–]\s*/, '-').replace(/(\d)\s+(?=\d{3}(\D|$))/g, '$1');
    if (/^-?[1-9]\d{0,2}(\.\d{3})+(,\d+)?$/.test(t)) t = t.replace(/\./g, ''); // 2.500 heißt auf Deutsch zweitausendfünfhundert
    t = t.replace(',', '.');
    return /^-?\d+(\.\d+)?$/.test(t) ? Number(t) : null;
  }

  const stars = (firstTry, total) => firstTry === total ? 3 : firstTry >= total / 2 ? 2 : 1;

  globalThis.Logic = { runRobot, evalGate, checkGate, checkRect, mirrorCells, checkPick, checkStacks, BALANCE_OPS, balanceSolved, solveBalance, parseNumber, stars };
})();
