/* 星辰数学岛 · 题目生成器（苏教版 2026 新教材 四年级上册）
   纯逻辑文件，可在浏览器或 Node 中运行。 */
(function (global) {
  'use strict';

  const R = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
  const P = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const pad = (n, len) => String(n).padStart(len, '0');

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function choiceQ(prompt, correct, wrongs, opts) {
    opts = opts || {};
    const seen = new Set([String(correct)]);
    const options = [{ text: String(correct), correct: true }];
    for (const w of (wrongs || [])) {
      const t = String(w);
      if (!seen.has(t)) {
        seen.add(t);
        options.push({ text: t, correct: false });
      }
    }
    while (options.length < 3) {
      const filler = options.length === 2 ? '再想一想' : '先不算了';
      if (!seen.has(filler)) {
        seen.add(filler);
        options.push({ text: filler, correct: false });
      } else {
        options.push({ text: filler + '呀', correct: false });
      }
    }
    return Object.assign({
      type: 'choice',
      prompt: prompt,
      choices: shuffle(options),
      answer: String(correct),
      explanation: opts.explanation || [],
      hint: opts.hint || '',
      visual: opts.visual || null
    }, opts.extra || {});
  }

  function numberQ(prompt, answer, opts) {
    opts = opts || {};
    return Object.assign({
      type: 'number',
      prompt: prompt,
      answer: answer,
      explanation: opts.explanation || [],
      hint: opts.hint || '',
      visual: opts.visual || null
    }, opts.extra || {});
  }

  function multiQ(prompt, fields, opts) {
    opts = opts || {};
    return Object.assign({
      type: 'multi',
      prompt: prompt,
      fields: fields,
      explanation: opts.explanation || [],
      hint: opts.hint || '',
      visual: opts.visual || null
    }, opts.extra || {});
  }

  // ============ 课本同步 4.0：题库（由三份教研 JSON 合并） ============
  const BANK_DATA = (typeof window !== 'undefined' && window.BANK_DATA) ? window.BANK_DATA : (global.BANK_DATA || {});
  const BANK_QUEUES = {};

  function bankConvert(raw) {
    const opts = {
      hint: raw.hint || '',
      explanation: Array.isArray(raw.explanation) ? raw.explanation : [String(raw.explanation || '')],
      visual: raw.visual || null
    };
    if (raw.type === 'choice') {
      let idx = 'ABCD'.indexOf(String(raw.answer || ''));
      if (idx < 0 && raw.choices) idx = raw.choices.findIndex((c) => String(c) === String(raw.answer));
      const correct = idx >= 0 && raw.choices ? raw.choices[idx] : raw.answer;
      const wrongs = (raw.choices || []).filter((_, i) => i !== idx);
      return choiceQ(raw.prompt, correct, wrongs, opts);
    }
    if (raw.type === 'multi') {
      return multiQ(raw.prompt, raw.fields || [], opts);
    }
    return numberQ(raw.prompt, raw.answer, opts);
  }

  function bankGen(id) {
    const entry = BANK_DATA[id];
    const list = entry && entry.questions;
    if (!list || !list.length) throw new Error('Empty bank: ' + id);
    let q = BANK_QUEUES[id];
    if (!q || !q.length) q = BANK_QUEUES[id] = shuffle(list.map((_, i) => i));
    return bankConvert(list[q.pop()]);
  }

  // ============ 第一单元：两、三位数除以两位数 ============

  function q11(difficulty) {
    if (difficulty <= 1) {
      const b = R(2, 9) * 10;
      const q = R(2, 9);
      const a = b * q;
      return numberQ(`算一算：${a} ÷ ${b}`, q, {
        hint: `把 ${a} 看成 ${a / 10} 个十，把 ${b} 看成 ${b / 10} 个十。`,
        explanation: [`${a} 里面有 ${q} 个 ${b}。`, `所以 ${a} ÷ ${b} = ${q}。`]
      });
    }
    if (difficulty === 2) {
      let b, q, r, a;
      do {
        b = R(2, 9) * 10;
        q = R(3, 9);
        r = R(1, 9);
        a = b * q + r;
      } while (a < 100 || a > 999);
      return multiQ(`算一算：${a} ÷ ${b}，商和余数各是多少？`, [
        { label: '商', answer: q },
        { label: '余数', answer: r }
      ], {
        hint: `先想 ${a} 里最多有几个 ${b}。`,
        explanation: [`${q} × ${b} = ${q * b}，${a} − ${q * b} = ${r}。`, `余数 ${r} < ${b}，所以商是 ${q}，余数是 ${r}。`]
      });
    }
    let b, q, r, a;
    do {
      b = R(2, 9) * 10;
      q = R(3, 9);
      r = R(1, 9);
      a = b * q + r;
    } while (a < 100 || a > 600);
    return multiQ(`能量站有 ${a} 块能量晶，每箱装 ${b} 块。能装满几箱，还剩几块？`, [
      { label: '装满', answer: q, suffix: '箱' },
      { label: '还剩', answer: r, suffix: '块' }
    ], {
      hint: `用 ${a} ÷ ${b}，商是箱数，余数是剩下的块数。`,
      explanation: [`${a} ÷ ${b} = ${q}……${r}。`, `能装满 ${q} 箱，还剩 ${r} 块。`]
    });
  }

  function q12(difficulty) {
    let d, q, r, n;
    do {
      d = R(14, 79);
      q = R(3, 9);
      r = R(0, d - 1);
      n = d * q + r;
    } while (n < 100 || n > 999);
    if (difficulty === 1) {
      r = 0;
      n = d * q;
    }
    const rounded = Math.round(d / 10) * 10;
    const q0 = Math.floor(n / rounded);
    const p0 = q0 * d;
    const r0 = n - p0;
    let trial;
    if (r0 >= d) {
      trial = `先试 ${q0}：${q0} × ${d} = ${p0}，余下 ${r0}，比除数 ${d} 大（或相等），说明商小了，要调大。`;
    } else if (r0 < 0) {
      trial = `先试 ${q0}：${q0} × ${d} = ${p0}，比 ${n} 大，说明商大了，要调小。`;
    } else {
      trial = `先试 ${q0}：${q0} × ${d} = ${p0}，余下 ${r0}，比 ${d} 小，试商合适。`;
    }
    return multiQ(`用“四舍五入”试商，算一算：${n} ÷ ${d}。商和余数各是多少？`, [
      { label: '商', answer: q },
      { label: '余数', answer: r }
    ], {
      hint: `${d} 接近 ${rounded}，可以先把除数看作 ${rounded} 试商。`,
      explanation: [
        `把 ${d} 看作 ${rounded} 试商。${trial}`,
        `确定商是 ${q}：${q} × ${d} = ${q * d}，${n} − ${q * d} = ${r}，余数 ${r} < ${d}。`,
        `所以商是 ${q}，余数是 ${r}。`
      ]
    });
  }

  function q13(difficulty) {
    let d, q, r, n;
    do {
      d = R(11, 39);
      q = R(12, 40);
      r = R(0, d - 1);
      n = d * q + r;
    } while (n < 100 || n > 999);
    return multiQ(`算一算：${n} ÷ ${d}，商和余数各是多少？`, [
      { label: '商', answer: q },
      { label: '余数', answer: r }
    ], {
      hint: `先看被除数的前两位够不够除，商写在十位上。`,
      explanation: [
        `先看前两位，商写在十位上，再继续往下除。`,
        `验算：${q} × ${d} + ${r} = ${n}。`,
        `所以商是 ${q}，余数是 ${r}。`
      ]
    });
  }

  function q14(difficulty) {
    const type = R(1, 4);
    if (type === 1) {
      const groups = R(2, 4), per = R(3, 6), each = R(2, 9);
      const total = groups * per * each;
      return numberQ(`有 ${total} 颗星球种子，平均分给 ${groups} 个小组，每个小组有 ${per} 名队员。平均每名队员分到几颗？`, each, {
        hint: `可以先算一共有多少名队员，也可以先用总数连续除以两个数。`,
        explanation: [
          `方法一：${total} ÷ ${groups} ÷ ${per} = ${each}（颗）。`,
          `方法二：${total} ÷ (${groups} × ${per}) = ${each}（颗）。`
        ]
      });
    }
    if (type === 2) {
      const boxes = R(2, 4), perBox = R(4, 6), price = R(3, 9);
      const money = boxes * perBox * price;
      return numberQ(`用 ${money} 元买了 ${boxes} 箱能量饮料，每箱 ${perBox} 瓶。平均每瓶多少元？`, price, {
        hint: `先算一共有多少瓶，再用总钱数除以瓶数。`,
        explanation: [
          `${boxes} × ${perBox} = ${boxes * perBox}（瓶）。`,
          `${money} ÷ ${boxes * perBox} = ${price}（元）。`
        ]
      });
    }
    if (type === 3) {
      const h = R(2, 4), speed = P([40, 50, 60, 70, 80, 90]), h2 = R(2, 5);
      const distance = h * speed;
      const ans = speed * h2;
      return numberQ(`一辆星际车 ${h} 小时行驶 ${distance} 千米，照这样计算，${h2} 小时能行驶多少千米？`, ans, {
        hint: `先求速度，再用速度乘新的时间。`,
        explanation: [
          `速度：${distance} ÷ ${h} = ${speed}（千米/时）。`,
          `新的路程：${speed} × ${h2} = ${ans}（千米）。`
        ]
      });
    }
    const groups = R(2, 3), days = R(2, 4), per = R(5, 15);
    const total = groups * days * per;
    return numberQ(`${groups} 个小组 ${days} 天共种了 ${total} 棵树。平均每组每天种多少棵？`, per, {
      hint: `用总棵数连续除以组数和天数。`,
      explanation: [
        `${total} ÷ ${groups} ÷ ${days} = ${per}（棵）。`,
        `也可以列式：${total} ÷ (${groups} × ${days}) = ${per}（棵）。`
      ]
    });
  }

  // ============ 第二单元：周长与面积 ============

  function q21() {
    const bank = [
      {
        prompt: '给一块长方形菜地围一圈栅栏，求的是菜地的（ ）。',
        correct: '周长', wrongs: ['面积', '长', '宽'],
        explanation: ['围一圈，算的是一周的长度。', '所以求的是周长。'],
        visual: { type: 'rect', l: 8, w: 5, mode: 'perimeter' }
      },
      {
        prompt: '给一张课桌铺一块桌布，求的是桌面的（ ）。',
        correct: '面积', wrongs: ['周长', '长', '宽'],
        explanation: ['铺满桌面，算的是表面的大小。', '所以求的是面积。'],
        visual: { type: 'rect', l: 7, w: 4, mode: 'area' }
      },
      {
        prompt: '小明绕操场跑一圈，他跑的路程是操场的（ ）。',
        correct: '周长', wrongs: ['面积', '宽', '长'],
        explanation: ['跑一圈，就是绕图形一周。', '一周的长度叫周长。'],
        visual: { type: 'rect', l: 9, w: 5, mode: 'perimeter' }
      },
      {
        prompt: '用彩笔把黑板涂满，涂色部分的大小是黑板的（ ）。',
        correct: '面积', wrongs: ['周长', '长', '宽'],
        explanation: ['涂满的部分是黑板表面的大小。', '表面的大小叫面积。'],
        visual: { type: 'rect', l: 9, w: 4, mode: 'area' }
      },
      {
        prompt: '求周长时，用到的单位是（ ）。',
        correct: '厘米', wrongs: ['平方厘米', '平方米', '平方分米'],
        explanation: ['周长是长度，用长度单位：厘米、米等。', '平方厘米、平方米是面积单位。']
      },
      {
        prompt: '求面积时，用到的单位是（ ）。',
        correct: '平方厘米', wrongs: ['厘米', '分米', '米'],
        explanation: ['面积用面积单位：平方厘米、平方分米、平方米。', '厘米、米是长度单位。']
      }
    ];
    const item = P(bank);
    return choiceQ(item.prompt, item.correct, item.wrongs, {
      hint: '围一圈还是铺满它？想一想要求的是长度还是面的大小。',
      explanation: item.explanation,
      visual: item.visual
    });
  }

  function q22(difficulty) {
    const type = R(1, 4);
    if (type === 1) {
      const l = R(6, 20), w = R(2, 9);
      const ans = (l + w) * 2;
      return numberQ(`一个长方形的长是 ${l} 厘米，宽是 ${w} 厘米。它的周长是多少厘米？`, ans, {
        hint: '长方形周长 =（长 + 宽）× 2。',
        explanation: [`(${l} + ${w}) × 2 = ${ans}（厘米）。`],
        visual: { type: 'rect', l: l, w: w, mode: 'perimeter' }
      });
    }
    if (type === 2) {
      const a = R(4, 15);
      const ans = a * 4;
      return numberQ(`一个正方形的边长是 ${a} 分米，它的周长是多少分米？`, ans, {
        hint: '正方形周长 = 边长 × 4。',
        explanation: [`${a} × 4 = ${ans}（分米）。`],
        visual: { type: 'rect', l: a, w: a, mode: 'perimeter', square: true }
      });
    }
    if (type === 3) {
      const l = R(8, 18), w = R(3, 8);
      const p = (l + w) * 2;
      return numberQ(`一个长方形的周长是 ${p} 厘米，长是 ${l} 厘米，宽是多少厘米？`, w, {
        hint: '先用周长除以 2，得到长与宽的和，再减去长。',
        explanation: [`${p} ÷ 2 = ${l + w}（厘米）。`, `${l + w} − ${l} = ${w}（厘米）。`],
        visual: { type: 'rect', l: l, w: '?', mode: 'perimeter', perimeter: p }
      });
    }
    const a = R(4, 12);
    const p = a * 4;
    return numberQ(`一个正方形的周长是 ${p} 米，它的边长是多少米？`, a, {
      hint: '正方形四条边一样长，用周长除以 4。',
      explanation: [`${p} ÷ 4 = ${a}（米）。`],
      visual: { type: 'rect', l: '?', w: '?', mode: 'perimeter', square: true, perimeter: p }
    });
  }

  function q23(difficulty) {
    const type = R(1, 5);
    if (type === 1) {
      const l = R(4, 15), w = R(3, 9);
      const ans = l * w;
      return numberQ(`一个长方形的长是 ${l} 米，宽是 ${w} 米，它的面积是多少平方米？`, ans, {
        hint: '长方形面积 = 长 × 宽。',
        explanation: [`${l} × ${w} = ${ans}（平方米）。`],
        visual: { type: 'rect', l: l, w: w, mode: 'area' }
      });
    }
    if (type === 2) {
      const a = R(3, 12);
      const ans = a * a;
      return numberQ(`一个正方形的边长是 ${a} 分米，它的面积是多少平方分米？`, ans, {
        hint: '正方形面积 = 边长 × 边长。',
        explanation: [`${a} × ${a} = ${ans}（平方分米）。`],
        visual: { type: 'rect', l: a, w: a, mode: 'area', square: true }
      });
    }
    if (type === 3) {
      const bank = [
        ['一枚邮票的面积约是 6（ ）。', '平方厘米', ['平方分米', '平方米', '厘米']],
        ['一间教室的面积约是 60（ ）。', '平方米', ['平方分米', '平方厘米', '米']],
        ['一块手帕的面积约是 4（ ）。', '平方分米', ['平方厘米', '平方米', '分米']],
        ['一本数学书封面的面积约是 5（ ）。', '平方分米', ['平方厘米', '平方米', '分米']],
        ['一张课桌桌面的面积约是 50（ ）。', '平方分米', ['平方厘米', '平方米', '厘米']]
      ];
      const item = P(bank);
      return choiceQ(item[0], item[1], item[2], {
        hint: '先想一想这个物体有多大，再选合适的面积单位。',
        explanation: [`选择合适的面积单位：${item[1]}。`]
      });
    }
    if (type === 4) {
      const bank = [
        ['1 平方米 =（ ）平方分米', 100, '平方米到平方分米，进率是 100。'],
        ['1 平方分米 =（ ）平方厘米', 100, '平方分米到平方厘米，进率是 100。'],
        ['3 平方米 =（ ）平方分米', 300, '1 平方米 = 100 平方分米，3 个 100 是 300。'],
        ['500 平方厘米 =（ ）平方分米', 5, '100 平方厘米 = 1 平方分米，500 里有 5 个 100。'],
        ['2 平方米 =（ ）平方厘米', 20000, '1 平方米 = 10000 平方厘米，2 个 10000 是 20000。']
      ];
      const item = P(bank);
      return numberQ(item[0], item[1], {
        hint: '相邻两个面积单位之间的进率是 100。',
        explanation: [item[2]]
      });
    }
    const l = R(5, 12), w = R(3, 8);
    return multiQ(`一块长方形菜地长 ${l} 米，宽 ${w} 米。它的面积是多少平方米？四周围栅栏，栅栏长多少米？`, [
      { label: '面积', answer: l * w, suffix: '平方米' },
      { label: '周长', answer: (l + w) * 2, suffix: '米' }
    ], {
      hint: `面积用长×宽，周长用（长+宽）×2。`,
      explanation: [`面积：${l} × ${w} = ${l * w}（平方米）。`, `周长：(${l} + ${w}) × 2 = ${(l + w) * 2}（米）。`],
      visual: { type: 'rect', l: l, w: w, mode: 'plain' }
    });
  }

  function q24() {
    const type = R(1, 5);
    if (type === 1) {
      const l = R(6, 14), w = R(3, 8), d = R(2, 5);
      const ans = d * 2;
      return numberQ(`一个长方形长 ${l} 厘米、宽 ${w} 厘米。如果长增加 ${d} 厘米，宽不变，周长增加多少厘米？`, ans, {
        hint: '长增加 1 条，但长方形有两条长，所以周长增加 2 个 d。',
        explanation: [`长增加 ${d} 厘米，两条长一共增加 ${d} × 2 = ${ans}（厘米）。`, `宽不变，所以周长增加 ${ans} 厘米。`],
        visual: { type: 'rect', l: l, w: w, mode: 'plain' }
      });
    }
    if (type === 2) {
      const l = R(6, 14), w = R(3, 8), d = R(2, 5);
      const ans = d * w;
      return numberQ(`一个长方形长 ${l} 米、宽 ${w} 米。如果长增加 ${d} 米，宽不变，面积增加多少平方米？`, ans, {
        hint: '增加的部分是一个长 d、宽 w 的小长方形。',
        explanation: [`增加的面积：${d} × ${w} = ${ans}（平方米）。`],
        visual: { type: 'rect', l: l, w: w, mode: 'area' }
      });
    }
    if (type === 3) {
      const p = P([16, 18, 20, 22, 24, 26, 28]);
      const s = p / 2;
      const a = Math.floor(s / 2), b = Math.ceil(s / 2);
      const ans = a * b;
      return numberQ(`用一根 ${p} 厘米长的铁丝围成一个长方形（长、宽都是整厘米数），面积最大是多少平方厘米？`, ans, {
        hint: '周长一定时，长和宽越接近，面积越大。',
        explanation: [`长 + 宽 = ${p} ÷ 2 = ${s}（厘米）。`, `长和宽最接近时是 ${a} 和 ${b}，面积最大：${a} × ${b} = ${ans}（平方厘米）。`]
      });
    }
    if (type === 4) {
      return choiceQ('周长相等的两个长方形，它们的面积一定相等吗？', '不一定', ['一定相等', '一定不相等', '无法判断'], {
        hint: '举一个例子：周长 20 厘米，可以围成 5×5，也可以围成 8×2。',
        explanation: ['周长相等，长和宽不一定相同，面积也不一定相等。', '例如周长 20 厘米：5×5=25，8×2=16。']
      });
    }
    const a = R(4, 12), d = R(2, 5);
    const p = a * 4;
    return numberQ(`一个正方形的边长是 ${a} 厘米，如果边长增加 ${d} 厘米，周长增加多少厘米？`, d * 4, {
      hint: '正方形有 4 条边，每条边都增加 d 厘米。',
      explanation: [`4 条边一共增加：${d} × 4 = ${d * 4}（厘米）。`, `原周长 ${p} 厘米，新周长 ${(a + d) * 4} 厘米，增加 ${d * 4} 厘米。`]
    });
  }

  // ============ 第三单元：乘法数量关系 ============

  function q31() {
    const type = R(1, 5);
    if (type === 1) {
      const a = R(12, 40), b = R(3, 9), c = a * b;
      return numberQ(`已知 ${a} × ${b} = ${c}，那么 ${c} ÷ ${a} = ?`, b, {
        hint: '积 ÷ 一个因数 = 另一个因数。',
        explanation: [`因为 ${a} × ${b} = ${c}，所以 ${c} ÷ ${a} = ${b}。`]
      });
    }
    if (type === 2) {
      const d = R(3, 12), q = R(12, 40), n = d * q;
      return numberQ(`已知 ${n} ÷ ${d} = ${q}，那么 ${n} ÷ ${q} = ?`, d, {
        hint: '被除数 ÷ 商 = 除数。',
        explanation: [`因为 ${n} ÷ ${d} = ${q}，所以 ${n} ÷ ${q} = ${d}。`]
      });
    }
    if (type === 3) {
      const price = R(4, 20), num = R(3, 9);
      return numberQ(`每个能量徽章 ${price} 元，买 ${num} 个，一共要多少元？`, price * num, {
        hint: '总价 = 单价 × 数量。',
        explanation: [`${price} × ${num} = ${price * num}（元）。`]
      });
    }
    if (type === 4) {
      const speed = P([40, 50, 60, 70, 80, 90]), time = R(2, 5);
      return numberQ(`一艘飞船每小时飞行 ${speed} 千米，飞行 ${time} 小时，一共飞行多少千米？`, speed * time, {
        hint: '路程 = 速度 × 时间。',
        explanation: [`${speed} × ${time} = ${speed * time}（千米）。`]
      });
    }
    const price = R(3, 9), num = R(4, 9);
    const total = price * num;
    return numberQ(`买 ${num} 个同样的能量盒，一共用了 ${total} 元。每个能量盒多少元？`, price, {
      hint: '单价 = 总价 ÷ 数量。',
      explanation: [`${total} ÷ ${num} = ${price}（元）。`]
    });
  }

  function q32() {
    const type = R(1, 6);
    if (type === 1) {
      const price = R(12, 45), num = R(3, 8);
      return numberQ(`一套科普书 ${price} 元，买 ${num} 套，一共要多少元？`, price * num, {
        hint: '总价 = 单价 × 数量。',
        explanation: [`${price} × ${num} = ${price * num}（元）。`]
      });
    }
    if (type === 2) {
      const price = R(4, 9), num = R(4, 9), total = price * num;
      return numberQ(`买 ${num} 本同样的笔记本一共用了 ${total} 元。每本笔记本多少元？`, price, {
        hint: '单价 = 总价 ÷ 数量。',
        explanation: [`${total} ÷ ${num} = ${price}（元）。`, `也可以说：单价 × ${num} = ${total}。`]
      });
    }
    if (type === 3) {
      const speed = P([45, 55, 60, 65, 75, 80, 90]), time = R(2, 5);
      return numberQ(`一辆汽车的速度是 ${speed} 千米/时，行驶 ${time} 小时，能行驶多少千米？`, speed * time, {
        hint: '路程 = 速度 × 时间。',
        explanation: [`${speed} × ${time} = ${speed * time}（千米）。`]
      });
    }
    if (type === 4) {
      const speed = P([40, 50, 60, 70, 80]), time = R(2, 5);
      const dist = speed * time;
      return numberQ(`甲、乙两地相距 ${dist} 千米，一辆车 ${time} 小时到达。它的平均速度是多少千米/时？`, speed, {
        hint: '速度 = 路程 ÷ 时间。',
        explanation: [`${dist} ÷ ${time} = ${speed}（千米/时）。`]
      });
    }
    if (type === 5) {
      const speed = P([40, 50, 60, 70, 80]), time = R(2, 5);
      const dist = speed * time;
      return numberQ(`两地相距 ${dist} 千米，汽车每小时行 ${speed} 千米，需要几小时？`, time, {
        hint: '时间 = 路程 ÷ 速度。',
        explanation: [`${dist} ÷ ${speed} = ${time}（小时）。`]
      });
    }
    const speed = P([120, 150, 180, 240]), time = R(2, 4);
    return choiceQ(`一列动车 ${time} 小时行 ${speed * time} 千米，它的速度是（ ）。`, `${speed} 千米/时`, [`${speed} 千米`, `${speed * time} 千米/时`, `${time} 千米/时`], {
      hint: '先算 1 小时行多少千米，速度单位是“千米/时”。',
      explanation: [`${speed * time} ÷ ${time} = ${speed}（千米/时）。`]
    });
  }

  // ============ 第四单元：混合运算与数量关系（二） ============

  function q41() {
    const type = R(1, 6);
    if (type === 1) {
      const a = R(12, 60), b = R(2, 9), c = R(2, 9);
      const ans = a + b * c;
      return numberQ(`先想运算顺序，再算：${a} + ${b} × ${c} = ?`, ans, {
        hint: '没有括号时，先算乘除，再算加减。',
        explanation: [`先算 ${b} × ${c} = ${b * c}。`, `再算 ${a} + ${b * c} = ${ans}。`]
      });
    }
    if (type === 2) {
      let a, b, c, ans;
      do {
        a = R(4, 9); b = R(2, 6); c = R(6, 35);
        ans = c * a - b * b;
      } while (ans <= 0);
      return numberQ(`先想运算顺序，再算：${c} × ${a} − ${b} × ${b} = ?`, ans, {
        hint: '先算两个乘法，再算减法。',
        explanation: [`先算 ${c} × ${a} = ${c * a}，${b} × ${b} = ${b * b}。`, `再算 ${c * a} − ${b * b} = ${ans}。`]
      });
    }
    if (type === 3) {
      const b = R(3, 8), c = R(2, 5);
      const a = b * R(2, 8);
      return numberQ(`先想运算顺序，再算：${a} ÷ ${b} × ${c} = ?`, a / b * c, {
        hint: '只有乘除，从左往右算。',
        explanation: [`先算 ${a} ÷ ${b} = ${a / b}。`, `再算 ${a / b} × ${c} = ${(a / b) * c}。`]
      });
    }
    if (type === 4) {
      const a = R(40, 90), b = R(3, 9), c = R(2, 8);
      return numberQ(`先想运算顺序，再算：${a} + ${b} × ${c} − ${c} = ?`, a + b * c - c, {
        hint: '先算乘法，再按从左往右算加减。',
        explanation: [`先算 ${b} × ${c} = ${b * c}。`, `${a} + ${b * c} = ${a + b * c}，再减 ${c} 得 ${a + b * c - c}。`]
      });
    }
    if (type === 5) {
      const b = R(2, 9), c = R(2, 9);
      const a = b * c + R(5, 30);
      return numberQ(`先想运算顺序，再算：${a} − ${b} × ${c} = ?`, a - b * c, {
        hint: '先算乘法，再算减法。',
        explanation: [`先算 ${b} × ${c} = ${b * c}。`, `${a} − ${b * c} = ${a - b * c}。`]
      });
    }
    const a = R(3, 9), b = R(2, 9), d = R(2, 5);
    const c = d * R(5, 20);
    return numberQ(`先想运算顺序，再算：${a} × ${b} + ${c} ÷ ${d} = ?`, a * b + c / d, {
      hint: '先算乘除，再算加减。',
      explanation: [`先算 ${a} × ${b} = ${a * b}，${c} ÷ ${d} = ${c / d}。`, `${a * b} + ${c / d} = ${a * b + c / d}。`]
    });
  }

  function q42() {
    const type = R(1, 6);
    if (type === 1) {
      const a = R(12, 40), b = R(8, 30), c = R(2, 7);
      return numberQ(`先算括号里的，再算：(${a} + ${b}) × ${c} = ?`, (a + b) * c, {
        hint: '先算小括号里的加法。',
        explanation: [`${a} + ${b} = ${a + b}。`, `${a + b} × ${c} = ${(a + b) * c}。`]
      });
    }
    if (type === 2) {
      const a = R(3, 9), b = R(8, 20), c = R(2, 7);
      return numberQ(`先算括号里的，再算：${a} × (${b} − ${c}) = ?`, a * (b - c), {
        hint: '先算小括号里的减法。',
        explanation: [`${b} − ${c} = ${b - c}。`, `${a} × ${b - c} = ${a * (b - c)}。`]
      });
    }
    if (type === 3) {
      const c = R(2, 6);
      const a = c * R(4, 8), b = c * R(3, 7);
      const sum = a + b;
      return numberQ(`先算括号里的，再算：(${a} + ${b}) ÷ ${c} = ?`, sum / c, {
        hint: '先算小括号里的加法，再除以 c。',
        explanation: [`${a} + ${b} = ${sum}。`, `${sum} ÷ ${c} = ${sum / c}。`]
      });
    }
    if (type === 4) {
      const b = R(2, 9), c = R(2, 9);
      const a = b * c + R(5, 30);
      return numberQ(`先算括号里的，再算：${a} − (${b} × ${c}) = ?`, a - b * c, {
        hint: '先算小括号里的乘法。',
        explanation: [`${b} × ${c} = ${b * c}。`, `${a} − ${b * c} = ${a - b * c}。`]
      });
    }
    if (type === 5) {
      const a = R(2, 9), b = R(2, 9), c = R(2, 5), d = R(2, 6);
      const inside = (a + b) * c;
      return numberQ(`先算小括号、再算中括号，最后算：${d} × [(${a} + ${b}) × ${c}] = ?`, d * inside, {
        hint: '先算小括号里的加法，再算中括号里的乘法。',
        explanation: [`小括号里：${a} + ${b} = ${a + b}。`, `中括号里：${a + b} × ${c} = ${inside}。`, `${d} × ${inside} = ${d * inside}。`]
      });
    }
    const ticket = R(25, 60), people = R(3, 6), lunch = R(60, 150);
    return numberQ(`制订旅游计划：车票每人 ${ticket} 元，${people} 人；午餐一共 ${lunch} 元。一共需要多少元？`, ticket * people + lunch, {
      hint: '先算车票总价，再加上午餐费。',
      explanation: [`车票：${ticket} × ${people} = ${ticket * people}（元）。`, `一共：${ticket * people} + ${lunch} = ${ticket * people + lunch}（元）。`]
    });
  }

  function q43() {
    const type = R(1, 4);
    if (type === 1) {
      const ticket = R(25, 60), people = R(3, 6), meal = R(80, 160), ticketSub = R(10, 30);
      return numberQ(`旅游团 ${people} 人，车票每人 ${ticket} 元，午餐一共 ${meal} 元，景点门票每人 ${ticketSub} 元。一共要花多少元？`, ticket * people + meal + ticketSub * people, {
        hint: '分别算出车票和门票的总价，再加午餐。',
        explanation: [`车票：${ticket} × ${people} = ${ticket * people}（元）。`, `门票：${ticketSub} × ${people} = ${ticketSub * people}（元）。`, `一共：${ticket * people} + ${ticketSub * people} + ${meal} = ${ticket * people + ticketSub * people + meal}（元）。`]
      });
    }
    if (type === 2) {
      const price = R(30, 80), count = R(3, 6), pay = 500, total = price * count;
      return numberQ(`买 ${count} 张门票，每张 ${price} 元，付给售票员 ${pay} 元，找回多少元？`, pay - total, {
        hint: '先算门票一共多少元，再用付的钱减去它。',
        explanation: [`门票总价：${price} × ${count} = ${total}（元）。`, `找回：${pay} − ${total} = ${pay - total}（元）。`]
      });
    }
    if (type === 3) {
      const rooms = R(2, 4), nights = R(2, 3), price = R(120, 220);
      return numberQ(`订了 ${rooms} 间房，每间每天 ${price} 元，住 ${nights} 天，房费一共多少元？`, rooms * nights * price, {
        hint: '先算一天房费，再算 nights 天。',
        explanation: [`一天房费：${rooms} × ${price} = ${rooms * price}（元）。`, `${rooms * price} × ${nights} = ${rooms * nights * price}（元）。`]
      });
    }
    const adult = R(60, 100), child = R(30, 60), adults = R(2, 4), kids = R(2, 4);
    return numberQ(`成人票每张 ${adult} 元，儿童票每张 ${child} 元。${adults} 个大人带 ${kids} 个孩子，一共多少元？`, adult * adults + child * kids, {
      hint: '先分别算大人的票和孩子的票，再相加。',
      explanation: [`大人：${adult} × ${adults} = ${adult * adults}（元）。`, `孩子：${child} × ${kids} = ${child * kids}（元）。`, `一共：${adult * adults + child * kids}（元）。`]
    });
  }

  // ============ 第五单元：多位数的认识 ============

  function q51() {
    const type = R(1, 5);
    if (type === 1) {
      const a = R(1, 9), b = R(1, 9), c = R(1, 9);
      const ans = a * 10000000 + b * 10000 + c;
      return numberQ(`由 ${a} 个千万、${b} 个万和 ${c} 个一组成的数是多少？`, ans, {
        hint: '千万位写 a，万位写 b，个位写 c，其余数位用 0 占位。',
        explanation: [`千万位是 ${a}，万位是 ${b}，个位是 ${c}。`, `这个数是 ${ans}。`],
        visual: { type: 'numbercard', value: String(ans) }
      });
    }
    if (type === 2) {
      const a = R(2, 9), b = R(2, 9), c = R(1, 9);
      const ans = a * 100000000 + b * 10000 + c;
      return numberQ(`由 ${a} 个亿、${b} 个万和 ${c} 个一组成的数是多少？`, ans, {
        hint: '亿位写 a，万级写 b，个级写 c，其余数位补 0。',
        explanation: [`亿级是 ${a}，万级是 ${b}，个级是 ${c}。`, `这个数是 ${ans}。`],
        visual: { type: 'numbercard', value: String(ans) }
      });
    }
    if (type === 3) {
      const pairs = [
        ['10 个一百万是（ ）。', '一千万', ['一亿', '一百万', '十万']],
        ['10 个一千万是（ ）。', '一亿', ['一千万', '十亿', '一百万']],
        ['1 亿里面有（ ）个一千万。', '10', ['100', '1000', '1']],
        ['每相邻两个计数单位之间的进率是（ ）。', '10', ['100', '1000', '1']]
      ];
      const item = P(pairs);
      return choiceQ(item[0], item[1], item[2], {
        hint: '每相邻两个计数单位之间都是“满十进一”。',
        explanation: ['十进制计数法：每相邻两个计数单位之间的进率是 10。']
      });
    }
    if (type === 4) {
      const readings = [
        ['30500000', '三千零五十万', ['三千五百万', '三千零五十', '三千万五十万']],
        ['5200000', '五百二十万', ['五百二十', '五千二百万', '五百零二十万']],
        ['80300000', '八千零三十万', ['八千三百万', '八千零三十', '八千万三十万']],
        ['120000000', '一亿二千万', ['一亿零二千万', '十二亿', '一亿二百万']],
        ['6005000', '六百万五千', ['六百万零五千', '六千万五千', '六百零五万']]
      ];
      const item = P(readings);
      return choiceQ(`${item[0]} 读作（ ）。`, item[1], item[2], {
        hint: '先分级：从右往左每四位一级，再一级一级读。',
        explanation: [`${item[0]} 读作：${item[1]}。`],
        visual: { type: 'numbercard', value: item[0] }
      });
    }
    const pos = R(5, 12);
    const names = ['', '个', '十', '百', '千', '万', '十万', '百万', '千万', '亿', '十亿', '百亿', '千亿'];
    return choiceQ(`从右边起，第 ${pos} 位是（ ）位。`, names[pos], [names[pos === 5 ? 6 : 5], names[pos === 9 ? 8 : 9], names[pos === 12 ? 11 : 12]], {
      hint: '数位顺序：个、十、百、千、万、十万、百万、千万、亿……',
      explanation: [`从右边起，第 ${pos} 位是${names[pos]}位。`]
    });
  }

  function q52() {
    const type = R(1, 5);
    if (type === 1) {
      const n = R(100, 999) * 10000 + R(0, 9999);
      const ans = Math.round(n / 10000);
      return numberQ(`把 ${n} 四舍五入到万位，约是多少万？`, ans, {
        hint: '看千位上的数，小于 5 就舍去，大于或等于 5 就向前一位进 1。',
        explanation: [`${n} 的千位是 ${Math.floor(n / 1000) % 10}。`, `四舍五入到万位约是 ${ans} 万。`]
      });
    }
    if (type === 2) {
      const a = R(2, 20);
      const n = a * 100000000;
      return numberQ(`把 ${n} 改写成用“亿”作单位的数，是多少亿？`, a, {
        hint: '去掉末尾 8 个 0，写上“亿”字。',
        explanation: [`${n} 里面有 ${a} 个亿。`, `所以 ${n} = ${a} 亿。`]
      });
    }
    if (type === 3) {
      const rounded = R(10, 99);
      const max = rounded * 10000 + 4999;
      const min = rounded * 10000 - 5000;
      if (R(1, 2) === 1) {
        return numberQ(`一个数四舍五入到万位约是 ${rounded} 万，这个数最大是多少？`, max, {
          hint: '“四舍”时原数最大，万位后面的尾数最大是 4999。',
          explanation: [`最大是 ${rounded} 万再加上 4999，即 ${max}。`]
        });
      }
      return numberQ(`一个数四舍五入到万位约是 ${rounded} 万，这个数最小是多少？`, min, {
        hint: '“五入”时原数最小，万位少 1，尾数最小是 5000。',
        explanation: [`最小是 ${rounded - 1} 万再加 5000，即 ${min}。`]
      });
    }
    if (type === 4) {
      const dates = [
        ['52010220150315001X', '2015年3月15日'],
        ['520103201208260023', '2012年8月26日'],
        ['52011120141103004X', '2014年11月3日'],
        ['520112201607190005', '2016年7月19日']
      ];
      const item = P(dates);
      return choiceQ(`某人的身份证号是 ${item[0]}，他的出生日期是（ ）。`, item[1], ['2015年1月5日', '2012年8月6日', '2014年1月3日', '2016年7月9日'], {
        hint: '身份证号码的第 7~14 位表示出生日期。',
        explanation: [`第 7~14 位是 ${item[0].slice(6, 14)}，所以出生日期是 ${item[1]}。`],
        visual: { type: 'idcard', id: item[0] }
      });
    }
    const questions = [
      ['身份证号码的前 6 位表示（ ）。', '地址码', ['出生日期', '顺序码', '校验码']],
      ['身份证号码的第 7~14 位表示（ ）。', '出生日期', ['地址码', '顺序码', '性别']],
      ['下面哪个是长度单位？（ ）', '尺', ['斗', '斤', '两']],
      ['下面哪个是质量单位？（ ）', '斤', ['尺', '丈', '斗']],
      ['1 米 =（ ）厘米。', '100', ['10', '1000', '60']]
    ];
    const item = P(questions);
    return choiceQ(item[0], item[1], item[2], {
      hint: '数字编码有规则；古代的“尺、丈、斗、斤”也是计量单位。',
      explanation: [`正确答案是：${item[1]}。`]
    });
  }

  function q53() {
    const items = [
      ['1 千米 =（ ）米。', 1000, ['100', '10000', '10']],
      ['1 米 =（ ）厘米。', 100, ['10', '1000', '50']],
      ['1 分米 =（ ）厘米。', 10, ['100', '1000', '5']],
      ['现在的市制，1 斤 =（ ）两。', 10, ['100', '2', '500']],
      ['成语“半斤八两”里，古代 1 斤 =（ ）两。', 16, ['10', '8', '100']],
      ['现在的市制，1 斤 =（ ）克。', 500, ['50', '1000', '200']],
      ['1 丈 =（ ）尺。', 10, ['100', '3', '12']],
      ['1 尺 =（ ）寸。', 10, ['100', '12', '3']],
      ['一桶水 5 升，4 桶水共（ ）升。', 20, ['9', '10', '25']],
      ['一袋大米 25 千克，40 袋共（ ）千克。', 1000, ['100', '250', '40']],
      ['成语“差之毫厘，谬以千里”里的“毫厘”是（ ）单位。', '长度', ['质量', '时间', '面积']]
    ];
    const it = P(items);
    return choiceQ(it[0], String(it[1]), it[2], {
      hint: '先分清是长度、质量还是容积；再记住相邻单位之间的进率。',
      explanation: [`正确答案：${it[1]}。`, '古代量长度用尺、丈、寸，量质量用斤、两，量容积用斗；今天还有米、厘米、千克、升等。']
    });
  }

  // ============ 第六单元：大数的运算 ============

  function q61() {
    const type = R(1, 5);
    if (type === 1) {
      const a = R(101, 999);
      let b = R(12, 99);
      if (b % 10 === 0) b += 1;
      const tens = Math.floor(b / 10) * 10, ones = b % 10;
      return numberQ(`算一算：${a} × ${b} = ?`, a * b, {
        hint: '先用个位乘，再用十位乘，最后把两次的积相加。',
        explanation: [
          `把 ${b} 分成 ${tens} 和 ${ones}。`,
          `${a} × ${tens} = ${a * tens}，${a} × ${ones} = ${a * ones}。`,
          `${a * tens} + ${a * ones} = ${a * b}。`
        ]
      });
    }
    if (type === 2) {
      const a = R(12, 99), b = R(2, 9), c = R(10, 200);
      const ans = a * b + c;
      return numberQ(`用计算器算一算：${a} × ${b} + ${c} = ?`, ans, {
        hint: '先算乘法，再加。',
        explanation: [`${a} × ${b} = ${a * b}。`, `${a * b} + ${c} = ${ans}。`]
      });
    }
    if (type === 3) {
      const bank = [
        { prompt: '11 × 11 = 121，111 × 111 = 12321，那么 1111 × 1111 = ?', ans: 1234321, exp: ['每次增加一个 1，积的中间数也增加一位。', '1111 × 1111 = 1234321。'] },
        { prompt: '99 × 99 = 9801，999 × 999 = 998001，那么 9999 × 9999 = ?', ans: 99980001, exp: ['积的位数有规律：中间 9 的个数比因数少 1。', '9999 × 9999 = 99980001。'] }
      ];
      const item = P(bank);
      return numberQ(item.prompt, item.ans, {
        hint: '先观察规律，不急着死算。',
        explanation: item.exp
      });
    }
    if (type === 4) {
      return numberQ('1 万张纸大约厚 1 米，1 亿张纸大约厚多少米？', 10000, {
        hint: '1 亿是 1 万的 10000 倍。',
        explanation: ['1 亿 ÷ 1 万 = 10000。', '所以 1 亿张纸大约厚 10000 米。']
      });
    }
    const a = R(123, 789), b = R(12, 45), c = R(2, 5), d = 100;
    const ans = (a * b - c * d);
    return numberQ(`用计算器算一算：${a} × ${b} − ${c} × ${d} = ?`, ans, {
      hint: '先算两个乘法，再相减。',
      explanation: [`${a} × ${b} = ${a * b}，${c} × ${d} = ${c * d}。`, `${a * b} − ${c * d} = ${ans}。`]
    });
  }

  function q62() {
    const type = R(1, 4);
    if (type === 1) {
      const a = R(123, 789), b = R(12, 45), c = R(2, 9);
      return numberQ(`用计算器计算：${a} × ${b} + ${c} = ?`, a * b + c, {
        hint: '先算乘法，再加 c。',
        explanation: [`${a} × ${b} = ${a * b}。`, `${a * b} + ${c} = ${a * b + c}。`]
      });
    }
    if (type === 2) {
      const bank = [
        { p: '先算 1 × 9 + 2，12 × 9 + 3，123 × 9 + 4，再直接写出 1234 × 9 + 5 = ?', a: 11111, e: ['1×9+2=11，12×9+3=111，123×9+4=1111。', '所以 1234×9+5=11111。'] },
        { p: '先算 99 × 99，999 × 999，再直接写出 9999 × 9999 = ?', a: 99980001, e: ['99×99=9801，999×999=998001。', '所以 9999×9999=99980001。'] },
        { p: '先算 11 × 11，111 × 111，再直接写出 1111 × 1111 = ?', a: 1234321, e: ['11×11=121，111×111=12321。', '所以 1111×1111=1234321。'] }
      ];
      const it = P(bank);
      return numberQ(it.p, it.a, { hint: '先算前两个，观察积的位数变化。', explanation: it.e });
    }
    if (type === 3) {
      const a = R(120, 650), b = R(23, 78), c = R(3, 9);
      return numberQ(`用计算器计算：${a} × ${b} − ${c} × 100 = ?`, a * b - c * 100, {
        hint: '先算两个乘法，再相减。',
        explanation: [`${a} × ${b} = ${a * b}，${c} × 100 = ${c * 100}。`, `${a * b} − ${c * 100} = ${a * b - c * 100}。`]
      });
    }
    const a = R(1200, 9800), b = R(12, 45);
    return numberQ(`用计算器计算：${a} × ${b} = ?`, a * b, {
      hint: '用计算器时先输入较大的数，再乘 b。',
      explanation: [`${a} × ${b} = ${a * b}。`]
    });
  }

  function q63() {
    const type = R(1, 4);
    if (type === 1) {
      const perG = R(2, 4) * 100;
      const ans = perG * 10;
      return numberQ(`1 万粒米约重 ${perG} 克，1 亿粒米约重多少千克？`, ans, {
        hint: '1 亿是 1 万的 10000 倍；先算克，再换算成千克。',
        explanation: [`1 亿 ÷ 1 万 = 10000。`, `${perG} 克 × 10000 = ${perG * 10000} 克 = ${ans} 千克。`]
      });
    }
    if (type === 2) {
      const pages = 10000, thickness = 1;
      return numberQ('1 万张纸约厚 1 米，1 亿张纸约厚多少米？', 10000, {
        hint: '1 亿里面有多少个 1 万？',
        explanation: ['1 亿 ÷ 1 万 = 10000。', '所以 1 亿张纸约厚 10000 米。']
      });
    }
    if (type === 3) {
      const people = 14, grainsPer100g = 2;
      return numberQ(`我国约有 ${people} 亿人。如果每人每天节约 1 粒米，每 100 粒米约重 ${grainsPer100g} 克，一天大约节约多少吨米？`, 28, {
        hint: '先算出多少粒，再换算成克、千克、吨。',
        explanation: [`${people} 亿 = 14 亿粒。`, `14 亿 ÷ 100 = 14000000（份），每份 2 克，共 28000000 克 = 28000 千克 = 28 吨。`]
      });
    }
    const n = R(2, 9) * 100000000;
    return numberQ(`一个数写作 ${n}，改写成用“亿”作单位的数是多少亿？`, n / 100000000, {
      hint: '去掉末尾 8 个 0，写上“亿”。',
      explanation: [`${n} 里面有 ${n / 100000000} 个亿。`, `所以 ${n} = ${n / 100000000} 亿。`]
    });
  }

  // ============ 探索点：补上“商不变、商的变化、归一、积的变化” ============

  function q11b(difficulty) {
    const type = R(1, 3);
    if (type === 1) {
      const b = P([3, 4, 5, 6, 8]), q = R(3, 9), m = R(2, 4);
      const a = b * q;
      return numberQ(`已知 ${a} ÷ ${b} = ${q}。除数不变，被除数乘 ${m}，商是多少？`, q * m, {
        hint: '除数不变，被除数乘几，商也乘几。',
        explanation: [`除数 ${b} 不变，被除数 ${a} 乘 ${m}。`, `商也乘 ${m}：${q} × ${m} = ${q * m}。`]
      });
    }
    if (type === 2) {
      const b = P([3, 4, 5, 6]), m = R(2, 3), k = R(3, 8), q = m * k, a = b * q;
      return numberQ(`已知 ${a} ÷ ${b} = ${q}。被除数不变，除数乘 ${m}，商是多少？`, k, {
        hint: '被除数不变，除数乘几，商反而除以几。',
        explanation: [`被除数 ${a} 不变，除数 ${b} 乘 ${m}。`, `商反而除以 ${m}：${q} ÷ ${m} = ${k}。`]
      });
    }
    const items = [
      ['被除数乘 10，除数不变，商（ ）。', '乘 10', ['不变', '除以 10']],
      ['除数乘 5，被除数不变，商（ ）。', '除以 5', ['乘 5', '不变']],
      ['被除数和除数同时乘 4，商（ ）。', '不变', ['乘 4', '除以 4']],
      ['被除数和除数同时除以 6，商（ ）。', '不变', ['乘 6', '除以 6']]
    ];
    const it = P(items);
    return choiceQ(it[0], it[1], it[2], {
      hint: '先看是谁变了：只有除数变，商要反着变；被除数和除数一起变，商不变。',
      explanation: [`商的变化规律：${it[1]}。`, '被除数、除数同时乘或除以同一个数（0 除外），商不变。']
    });
  }

  function q13b() {
    const type = R(1, 3);
    if (type === 1) {
      const b = P([20, 30, 40, 50, 60]), q = R(3, 8), m = R(2, 4);
      const a = b * q;
      return numberQ(`已知 ${a} ÷ ${b} = ${q}，那么 ${a * m} ÷ ${b * m} = ?`, q, {
        hint: '被除数和除数同时乘同一个数，商不变。',
        explanation: [`${a} 和 ${b} 同时乘 ${m}，商不变。`, `所以 ${a * m} ÷ ${b * m} = ${q}。`]
      });
    }
    if (type === 2) {
      return choiceQ('被除数和除数同时乘 5（除数不为 0），商（ ）。', '不变', ['乘 5', '除以 5'], {
        hint: '这是“商不变规律”。',
        explanation: ['被除数和除数同时乘或除以同一个数（0 除外），商不变。']
      });
    }
    const b = P([4, 5, 6, 8]), q = R(3, 9), m = R(2, 4);
    const a = b * q;
    return numberQ(`根据 ${a} ÷ ${b} = ${q}，直接写出 ${a * m} ÷ ${b * m} 的商。`, q, {
      hint: '被除数和除数同时乘 ' + m + '，商不变。',
      explanation: [`${a} 和 ${b} 同时乘 ${m}，商不变。`, `所以商还是 ${q}。`]
    });
  }

  function q32b() {
    const type = R(1, 3);
    if (type === 1) {
      const per = R(3, 9), base = R(3, 7), target = R(base + 1, 11);
      const total = per * base;
      return numberQ(`${base} 箱饮料一共 ${total} 瓶。照这样计算，${target} 箱一共有多少瓶？`, per * target, {
        hint: '先求一箱有多少瓶，再求几箱。',
        explanation: [`先求一箱：${total} ÷ ${base} = ${per}（瓶）。`, `再求 ${target} 箱：${per} × ${target} = ${per * target}（瓶）。`]
      });
    }
    if (type === 2) {
      const speed = P([40, 50, 60, 70, 80, 90]), base = R(2, 4), target = R(base + 1, 8);
      return numberQ(`一辆车 ${base} 小时行 ${speed * base} 千米。照这样计算，${target} 小时行多少千米？`, speed * target, {
        hint: '先求每小时行多少千米。',
        explanation: [`先求速度：${speed * base} ÷ ${base} = ${speed}（千米/时）。`, `再求 ${target} 小时：${speed} × ${target} = ${speed * target}（千米）。`]
      });
    }
    const price = R(4, 12), base = R(3, 7), target = R(base + 1, 10);
    return numberQ(`买 ${base} 个同样的文件夹用了 ${price * base} 元。照这样计算，买 ${target} 个要多少元？`, price * target, {
      hint: '先求一个文件夹多少元。',
      explanation: [`先求单价：${price * base} ÷ ${base} = ${price}（元/个）。`, `再求 ${target} 个：${price} × ${target} = ${price * target}（元）。`]
    });
  }

  function q33() {
    const type = R(1, 3);
    if (type === 1) {
      let per, days, target, total;
      do {
        per = R(4, 9); days = R(3, 7); total = per * days; target = R(4, 9);
      } while (target === per || total % target !== 0);
      return numberQ(`每天读 ${per} 页，${days} 天正好读完一本书。如果每天读 ${target} 页，几天可以读完？`, total / target, {
        hint: `先求这本书一共有多少页，再求每天读 ${target} 页需要几天。`,
        explanation: [`先求总数：${per} × ${days} = ${total}（页）。`, `再求天数：${total} ÷ ${target} = ${total / target}（天）。`]
      });
    }
    if (type === 2) {
      let people, days, target, total;
      do {
        people = R(4, 9); days = R(3, 7); total = people * days; target = R(4, 9);
      } while (target === people || total % target !== 0);
      return numberQ(`${people} 人 ${days} 天完成一项工程。如果 ${target} 人做，几天完成？`, total / target, {
        hint: '先求总工作量，再除以现在的人数。',
        explanation: [`总工作量：${people} × ${days} = ${total}（人·天）。`, `${total} ÷ ${target} = ${total / target}（天）。`]
      });
    }
    let price, count, target, total;
    do {
      price = R(4, 9); count = R(3, 7); total = price * count; target = R(4, 9);
    } while (target === price || total % target !== 0);
    return numberQ(`买 ${count} 个同样的笔记本用了 ${total} 元。如果拿这些钱买 ${target} 元一个的笔，能买几个？`, total / target, {
      hint: `总钱数就是 ${total} 元；再看 ${total} 里面有几个 ${target}。`,
      explanation: [`总钱数：${total} 元。`, `${total} ÷ ${target} = ${total / target}（个）。`]
    });
  }

  function q61b() {
    const type = R(1, 3);
    if (type === 1) {
      const a = R(12, 40), b = R(11, 20), m = R(2, 4);
      return numberQ(`已知 ${a} × ${b} = ${a * b}，那么 ${a} × ${b * m} = ?`, a * b * m, {
        hint: '一个因数不变，另一个因数乘几，积也乘几。',
        explanation: [`${b} 变成 ${b * m}，是乘了 ${m}。`, `所以积也乘 ${m}：${a * b} × ${m} = ${a * b * m}。`]
      });
    }
    if (type === 2) {
      return choiceQ('一个因数不变，另一个因数乘 10，积（ ）。', '乘 10', ['不变', '加 10'], {
        hint: '积的变化规律。',
        explanation: ['一个因数不变，另一个因数乘几，积也乘几。']
      });
    }
    const a = P([12, 15, 18, 24, 25]), b = P([11, 12, 16, 20]), m = R(2, 4);
    return numberQ(`根据 ${a} × ${b} = ${a * b}，直接写出 ${a} × ${b * m} 的积。`, a * b * m, {
      hint: '一个因数不变，另一个因数乘 ' + m + '，积也乘 ' + m + '。',
      explanation: [`积也乘 ${m}：${a * b} × ${m} = ${a * b * m}。`]
    });
  }

  // ============ 3.0 考试+挑战题（每个知识点至少一道多步/逆向/易错题） ============
  function h11() {
    const per = R(4, 6) * 10, total = per * R(6, 8), newPer = per + R(10, 20);
    const oldN = total / per, newN = Math.ceil(total / newPer);
    return multiQ(`学校有 ${total} 名学生去研学，原来每辆大巴坐 ${per} 人，正好坐满。如果每辆大巴多坐 ${newPer - per} 人，至少需要几辆？比原来少用几辆？`, [
      { label: '现在', answer: newN, suffix: '辆' },
      { label: '少用', answer: oldN - newN, suffix: '辆' }
    ], {
      hint: '先算原来几辆，再算现在每辆坐几人；坐不满也要租一辆，用“进一法”。',
      explanation: [
        `原来：${total} ÷ ${per} = ${oldN}（辆）。`,
        `现在每辆坐 ${newPer} 人：${total} ÷ ${newPer} = ${Math.floor(total / newPer)}……${total % newPer}，所以要租 ${newN} 辆。`,
        `少用：${oldN} − ${newN} = ${oldN - newN}（辆）。`
      ]
    });
  }
  function h12() {
    const d = R(24, 48), q = R(6, 9), r = d - 1, n = d * q + r;
    return multiQ(`在 □ ÷ ${d} = ${q} …… △ 中，余数最大是多少？此时被除数是多少？`, [
      { label: '余数最大', answer: r },
      { label: '被除数', answer: n }
    ], {
      hint: '余数一定比除数小；余数最大就是除数减 1。',
      explanation: [`余数必须小于除数 ${d}，最大是 ${r}。`, `被除数 = 商 × 除数 + 余数 = ${q} × ${d} + ${r} = ${n}。`]
    });
  }
  function h13() {
    const q = R(12, 30);
    return multiQ(`甲数 ÷ 乙数 = ${q}。如果甲数和乙数同时乘 3，商是多少？如果甲数乘 2、乙数不变，商是多少？`, [
      { label: '同时乘3', answer: q },
      { label: '甲乘2', answer: q * 2 }
    ], {
      hint: '被除数和除数同时乘同一个数，商不变；除数不变，被除数乘几，商也乘几。',
      explanation: [`被除数和除数同时乘 3，商不变，还是 ${q}。`, `甲数乘 2、乙数不变，商也乘 2：${q} × 2 = ${q * 2}。`]
    });
  }
  function h14() {
    const m1 = R(2, 4), h1 = R(2, 4), rate = R(20, 60), total = m1 * h1 * rate;
    const m2 = R(5, 8), h2 = R(4, 6), ans = rate * m2 * h2;
    return numberQ(`${m1} 台机器 ${h1} 小时生产 ${total} 个零件。照这样计算，${m2} 台机器 ${h2} 小时生产多少个？`, ans, {
      hint: '先求 1 台机器 1 小时生产多少个，再乘新的台数和小时数。',
      explanation: [`1 台 1 小时：${total} ÷ ${m1} ÷ ${h1} = ${rate}（个）。`, `${rate} × ${m2} × ${h2} = ${ans}（个）。`]
    });
  }
  function h21() {
    return multiQ('从长 12 厘米、宽 8 厘米的长方形上剪去一个最大的正方形。剩下部分的周长和面积各是多少？', [
      { label: '周长', answer: 24, suffix: '厘米' },
      { label: '面积', answer: 32, suffix: '平方厘米' }
    ], {
      hint: '最大的正方形边长等于长方形的宽（8 厘米）；剩下的是长 8 厘米、宽 4 厘米的长方形。',
      explanation: ['最大正方形边长 8 厘米，剩下长方形长 8 厘米、宽 12−8=4 厘米。', '周长：(8+4)×2 = 24（厘米）；面积：8×4 = 32（平方厘米）。']
    });
  }
  function h22() {
    const w = R(5, 9), l = w * 2, p = (l + w) * 2;
    return multiQ(`一个长方形的周长是 ${p} 厘米，长是宽的 2 倍。长和宽各是多少厘米？`, [
      { label: '长', answer: l, suffix: '厘米' },
      { label: '宽', answer: w, suffix: '厘米' }
    ], {
      hint: '长 + 宽 = 周长 ÷ 2；把宽看作 1 份，长就是 2 份，一共 3 份。',
      explanation: [`长 + 宽：${p} ÷ 2 = ${p / 2}（厘米）。`, `宽：${p / 2} ÷ 3 = ${w}（厘米）；长：${w} × 2 = ${l}（厘米）。`]
    });
  }
  function h23() {
    let L, W;
    do { L = R(6, 9); W = R(4, 6); } while ((L * W * 100) % 9 !== 0);
    const ans = L * W * 100 / 9;
    return numberQ(`一间教室长 ${L} 米、宽 ${W} 米。用边长 3 分米的正方形地砖铺地，需要多少块？`, ans, {
      hint: '先统一单位：1 平方米 = 100 平方分米；再算教室面积和每块砖的面积。',
      explanation: [`教室面积：${L}×${W}=${L * W}（平方米）=${L * W * 100}（平方分米）。`, `每块砖：3×3=9（平方分米）。`, `${L * W * 100} ÷ 9 = ${ans}（块）。`]
    });
  }
  function h24() {
    const L = R(12, 18), W = R(6, 10), d = R(3, 6);
    return multiQ(`一个长方形长 ${L} 米、宽 ${W} 米。长增加 ${d} 米，宽不变，面积增加多少平方米？周长增加多少米？`, [
      { label: '面积增加', answer: d * W, suffix: '平方米' },
      { label: '周长增加', answer: 2 * d, suffix: '米' }
    ], {
      hint: '面积增加的部分是“增加的长 × 原来的宽”；周长增加 2 个“增加的长”。',
      explanation: [`面积增加：${d} × ${W} = ${d * W}（平方米）。`, `周长增加：${d} × 2 = ${2 * d}（米）。`]
    });
  }
  function h31() {
    const p = R(4, 8), n1 = R(2, 4), n2 = R(5, 9), money = p * R(10, 20);
    return multiQ(`${n1} 支同样的笔 ${p * n1} 元。买 ${n2} 支要多少元？${money} 元最多能买几支？`, [
      { label: '买' + n2 + '支', answer: p * n2, suffix: '元' },
      { label: money + '元最多', answer: money / p, suffix: '支' }
    ], {
      hint: '先求 1 支笔的价钱，再按要求算总价或数量。',
      explanation: [`单价：${p * n1} ÷ ${n1} = ${p}（元/支）。`, `${p} × ${n2} = ${p * n2}（元）；${money} ÷ ${p} = ${money / p}（支）。`]
    });
  }
  function h32() {
    const h = R(3, 6), speed = R(40, 90), dist = h * speed, extra = R(2, 5) * speed;
    return numberQ(`一辆汽车 ${h} 小时行了 ${dist} 千米。照这样的速度，再行 ${extra} 千米还需要几小时？`, extra / speed, {
      hint: '先求速度，再用“路程 ÷ 速度 = 时间”。',
      explanation: [`速度：${dist} ÷ ${h} = ${speed}（千米/时）。`, `${extra} ÷ ${speed} = ${extra / speed}（小时）。`]
    });
  }
  function h33() {
    let w1, d1, w2, total;
    do { w1 = R(4, 8); d1 = R(4, 9); w2 = R(6, 9); total = w1 * d1; } while (total % w2 !== 0);
    return numberQ(`一项工程，${w1} 人做 ${d1} 天完成。如果 ${w2} 人做，几天完成？`, total / w2, {
      hint: '先把总工作量看成“人数 × 天数”，再除以现在的人数。',
      explanation: [`总工作量：${w1} × ${d1} = ${total}（人·天）。`, `${total} ÷ ${w2} = ${total / w2}（天）。`]
    });
  }
  function h41() {
    const a = R(12, 30), b = R(15, 25), d = R(4, 8), c = d * R(10, 60);
    return numberQ(`计算：${a} × ${b} − ${c} ÷ ${d}。`, a * b - c / d, {
      hint: '没有括号，先同时算乘法和除法，最后算减法。',
      explanation: [`${a}×${b}=${a * b}，${c}÷${d}=${c / d}。`, `${a * b} − ${c / d} = ${a * b - c / d}。`]
    });
  }
  function h42() {
    const a = R(8, 15), b = R(8, 15), q = R(4, 9), m = R(3, 6);
    return numberQ(`计算：[${(a + b) * q} ÷ (${a} + ${b})] × ${m}。`, q * m, {
      hint: '先算小括号里的加法，再算中括号里的除法，最后乘括号外的数。',
      explanation: [`${a}+${b}=${a + b}。`, `${(a + b) * q} ÷ ${a + b} = ${q}。`, `${q} × ${m} = ${q * m}。`]
    });
  }
  function h43() {
    return numberQ('4 个成人、3 个儿童和 3 位老师一起去参观。成人票 60 元/人，儿童票 30 元/人，团体票（10 人及以上）40 元/人。怎样买最省钱？最少花多少元？', 400, {
      hint: '先算分开买多少钱，再算 10 人买团体票多少钱，比较后选便宜的。',
      explanation: ['一共 4+3+3=10（人），可以买团体票。', '分开买：4×60 + 3×30 + 3×60 = 510（元）；团体票：10×40 = 400（元）。', '400 < 510，所以买团体票最省，最少 400 元。']
    });
  }
  function h51() {
    return multiQ('一个数省略万位后面的尾数约是 80 万。这个数最大是多少？最小是多少？', [
      { label: '最大', answer: 804999 },
      { label: '最小', answer: 795000 }
    ], {
      hint: '四舍到 80 万，最大是 804999；五入到 80 万，最小是 795000。',
      explanation: ['四舍：千位最大是 4，后面全是 9，最大 804999。', '五入：千位最小是 5，后面全是 0，最小 795000。']
    });
  }
  function h52() {
    return multiQ('一个数四舍五入到亿位约是 5 亿。这个数最大是多少？最小是多少？', [
      { label: '最大', answer: 549999999 },
      { label: '最小', answer: 450000000 }
    ], {
      hint: '看千万位：四舍最大 549999999，五入最小 450000000。',
      explanation: ['四舍到 5 亿：千万位最大是 4，最大 549999999。', '五入到 5 亿：千万位最小是 5，最小 450000000。']
    });
  }
  function h53() {
    const w = P([20, 25, 40, 50]);
    return numberQ(`一袋大米重 ${w} 千克，多少袋大米重 1 吨？`, 1000 / w, {
      hint: '1 吨 = 1000 千克，用 1000 ÷ 每袋千克数。',
      explanation: [`1 吨 = 1000 千克。`, `1000 ÷ ${w} = ${1000 / w}（袋）。`]
    });
  }
  function h61() {
    const boxes = R(105, 135), perBox = 24, price = R(3, 5);
    return numberQ(`商店卖出 ${boxes} 箱牛奶，每箱 ${perBox} 瓶，每瓶 ${price} 元。一共卖了多少元？`, boxes * perBox * price, {
      hint: '先求一共多少瓶，再乘每瓶的价钱。',
      explanation: [`${boxes} × ${perBox} = ${boxes * perBox}（瓶）。`, `${boxes * perBox} × ${price} = ${boxes * perBox * price}（元）。`]
    });
  }
  function h62() {
    return numberQ('已知 9×9+7=88，98×9+6=888，987×9+5=8888。照这样的规律，98765×9+3 等于多少？', 888888, {
      hint: '观察：被除数位数增加，结果的 8 也增加；加数依次少 1。',
      explanation: ['9×9+7=88，98×9+6=888，987×9+5=8888。', '98765×9+3 = 888888。']
    });
  }
  function h63() {
    return numberQ('1 亿张纸约厚 10000 米。照这样计算，10 亿张纸约厚多少千米？', 100, {
      hint: '先求 10 亿张纸厚多少米，再把米换成千米。',
      explanation: ['10 亿是 1 亿的 10 倍，厚度约 10000×10=100000（米）。', '100000 米 = 100 千米。']
    });
  }
  const HARD = { '1-1': h11, '1-2': h12, '1-3': h13, '1-4': h14, '3-1': h31, '3-2': h32, '3-3': h33, '4-1': h41, '4-2': h42, '4-3': h43, '5-1': h51, '5-2': h52, '5-3': h53, '6-1': h61, '6-2': h62, '6-3': h63 };
  function hardGenerate(levelId) {
    const fn = HARD[levelId];
    if (fn) return fn();
    return generate(levelId, 3);
  }

  const UNITS = [
    { id: 1, name: "除法律动站", short: "除法", desc: "两、三位数除以两位数（7 小关）", color: "#5ce1e6", world: "u1", levels: ["1-1", "1-2", "1-3", "1-4", "1-5", "1-6", "1-7"] },
    { id: 2, name: "周长面积园", short: "周长面积", desc: "周长与面积（9 小关）", color: "#8de6a8", world: "u2", levels: ["2-1", "2-2", "2-3", "2-4", "2-5", "2-6", "2-7", "2-8", "2-9"] },
    { id: 3, name: "数量关系港", short: "数量关系", desc: "乘法数量关系（6 小关）", color: "#ffd166", world: "u3", levels: ["3-1", "3-2", "3-3", "3-4", "3-5", "3-6"] },
    { id: 4, name: "运算引擎室", short: "混合运算", desc: "混合运算与数量关系（二）（5 小关）", color: "#ff8e72", world: "u4", levels: ["4-1", "4-2", "4-3", "4-4", "4-5"] },
    { id: 5, name: "大数天文台", short: "多位数", desc: "多位数的认识（8 小关）", color: "#b08cff", world: "u5", levels: ["5-1", "5-2", "5-3", "5-4", "5-5", "5-6", "5-7", "5-8"] },
    { id: 6, name: "计算器工坊", short: "大数运算", desc: "大数的运算（6 小关）", color: "#ff7aa8", world: "u6", levels: ["6-1", "6-2", "6-3", "6-4", "6-5", "6-6"] }
  ];

  const LV = (id, unit, order, name, boss, topic, tag, mission, scene, concept, formula, example, hint, gen, bonus, keyPoints, bossN) => ({
    id, unit, order, name, boss, topic, tag, mission, scene, concept, formula, example, hint,
    gen, bonus: bonus || null, keyPoints: keyPoints || [topic], bossN: bossN || 5
  });

  const LEVELS = [
    LV('1-1', 1, 1, '能量分舱', '吞噬兽·零', '整十数除法', '口算 · 笔算',
      '把能量晶平均装进箱子，打开除法律动站。', 'u1',
      ['整十数除法：先想“被除数里有多少个除数”。', '笔算时先看前两位，够除就写在十位上；不够除再看前三位。', '探索点：商的变化规律——除数不变，商跟着被除数变；被除数不变，商反着除数变。'],
      '商 × 除数 + 余数 = 被除数', '240 ÷ 40 = 6',
      '把被除数和除数都看成几个十。', q11, q11b, ['整十数除法', '商的变化规律'], 5),
    LV('1-2', 1, 2, '试商雷达', '雷达蝠', '试商与调商', '四舍五入 · 调商',
      '用“四舍五入”锁定除数，修好试商雷达。', 'u1',
      ['把除数用“四舍五入”看作整十数，先试商。', '试完要乘回去检查：余数必须比除数小；商大了调小，商小了调大。'],
      '除数 ≈ 整十数，试商 → 检验 → 调商', '208 ÷ 34 = 6……4',
      '先看除数接近几十，再试商。', q12, null, ['试商', '调商'], 5),
    LV('1-3', 1, 3, '深空航算', '星轨巨像', '商是两位数的除法', '笔算 · 验算',
      '飞船要连续航行，算出商和余数，给引擎加满能量。', 'u1',
      ['三位数除以两位数，商可能是两位数：先看前两位够不够除。', '算完用“商×除数+余数=被除数”验算。', '探索点：被除数和除数同时乘或除以同一个数（0 除外），商不变。'],
      '商 × 除数 + 余数 = 被除数', '432 ÷ 24 = 18',
      '先看前两位，商写在十位上。', q13, q13b, ['商两位数', '验算', '商不变规律'], 6),
    LV('1-4', 1, 4, '连除通道', '分裂章鱼', '连除与乘除混合', '解决问题',
      '穿过连除通道，快速算出每份有多少。', 'u1',
      ['连续除以两个数，可以写成除以它们的积。', '每个问题先找“总数”，再找“分给谁、分几次”。'],
      '总数 ÷ 组数 ÷ 每组人数 = 每人数量', '240 ÷ 3 ÷ 2 = 40',
      '先找总数，再想平均分了几次。', q14, null, ['连除', '乘除混合'], 5),
    LV('3-1', 3, 17, '数量关系港', '单价海怪', '乘除法的意义和数量关系', '关系式',
      '破解“单价、数量、总价”和“速度、时间、路程”的密码。', 'u3',
      ['乘法：因数 × 因数 = 积；除法：被除数 ÷ 除数 = 商。', '总价 = 单价 × 数量；路程 = 速度 × 时间。'],
      '总价 = 单价 × 数量；路程 = 速度 × 时间', '每个 8 元，买 5 个：总价 8×5 = 40 元',
      '先找题目里的“每”或“每小时”。', q31, null, ['乘除法意义', '数量关系式'], 5),
    LV('3-2', 3, 18, '星际货运', '货运章鱼', '乘法数量关系的应用', '解决问题',
      '帮星际货运站算清单价、数量、总价和速度。', 'u3',
      ['已知总价和数量求单价：总价 ÷ 数量。', '已知路程和时间求速度：路程 ÷ 时间。', '复合单位：元/个、千米/时。', '探索点：归一问题——先求一份，再求几份。'],
      '单价 = 总价 ÷ 数量；速度 = 路程 ÷ 时间', '180 元买 4 个：单价 180÷4 = 45 元',
      '先判断要求的是单价、数量、速度还是时间。', q32, q32b, ['单价数量总价', '速度时间路程', '归一问题'], 5),
    LV('3-3', 3, 19, '归总航线', '总量鲸', '归总问题', '先求总量',
      '先求总数，再按要求重新分，稳住航线。', 'u3',
      ['归总：先把总数求出来，再按新的要求分。', '总数不变，每份数和份数会反着变。'],
      '总数 = 每份数 × 份数；再按新要求分', '每天读 6 页，4 天读完；每天读 8 页，3 天读完',
      '先找“总数”是谁，再想“重新分成几份”。', q33, null, ['归总问题', '先求总量再分配'], 6),
    LV('4-1', 4, 23, '运算引擎', '运算熔炉', '不含括号的四则混合运算', '运算顺序',
      '启动运算引擎：先乘除，后加减，同级从左往右。', 'u4',
      ['没有括号：先乘除，后加减。', '只有乘除或只有加减，从左往右算。'],
      '× ÷ 优先于 + −；同级从左往右', '12 + 3×4 = 12 + 12 = 24',
      '先圈出要先算的乘除。', q41, null, ['不含括号混合运算', '运算顺序'], 5),
    LV('4-2', 4, 24, '括号实验室', '括号魔像', '含括号的四则混合运算', '括号',
      '用括号改变运算顺序，破解括号魔像。', 'u4',
      ['先算小括号里面的，再算中括号里面的，最后算括号外面的。', '括号能改变运算顺序。'],
      '（ ）→ [ ] → 括号外', '（12+8）×3 = 60',
      '括号就像“优先通行证”。', q42, null, ['含括号混合运算', '小括号与中括号'], 6),
    LV('4-3', 4, 25, '旅游计划', '旅行团团长', '制订旅游计划', '综合实践',
      '帮旅行团算车票、门票、午餐和住宿。', 'u4',
      ['制订旅游计划：先算各项费用，再算总和。', '常见数量关系：单价 × 数量 = 总价。', '带钱问题：付的钱 − 花掉的钱 = 找回的钱。'],
      '总费用 = 各项费用相加', '车票 45×4，门票 20×4，午餐 120，一共 380 元',
      '先列清单，再逐项算。', q43, null, ['旅游计划', '费用预算'], 6),
    LV('5-1', 5, 28, '大数天文台', '数位星兽', '多位数的认识', '数位 · 读数',
      '在天文台上认识万级、亿级和十进制计数法。', 'u5',
      ['数位顺序：个、十、百、千、万、十万、百万、千万、亿……', '每相邻两个计数单位之间的进率是 10。', '读数先分级，每四位一级。'],
      '每相邻两个计数单位进率是 10', '30500000 读作：三千零五十万',
      '从右往左，每四位分一级。', q51, null, ['数位顺序', '十进制计数法', '读数写数'], 6),
    LV('5-2', 5, 29, '近似密码', '四舍五入师', '近似数 · 数字编码', '四舍五入 · 编码',
      '破解近似数和身份证里的数字密码。', 'u5',
      ['近似数：看要省略的尾数最高位，四舍五入。', '身份证前 6 位是地址码，第 7~14 位是出生日期。'],
      '四舍五入；编码有规则', '384500 约等于 38 万',
      '看尾数的最高位，决定“舍”还是“入”。', q52, null, ['近似数', '数字编码'], 6),
    LV('5-3', 5, 30, '度量衡时光机', '量尺古龙', '度量衡的故事', '单位 · 文化',
      '坐上时光机，认识尺、丈、斤、两、斗和今天的单位。', 'u5',
      ['长度单位：千米、米、分米、厘米；质量单位：斤、两、千克、克。', '容积单位：升、毫升；古代还用量斗。', '古代 1 斤 = 16 两（半斤八两）；现在市制 1 斤 = 10 两。'],
      '1 千米 = 1000 米；1 米 = 100 厘米；古代 1 斤 = 16 两', '现在 1 斤 = 500 克',
      '先分清是长度、质量还是容积。', q53, null, ['长度单位', '质量单位', '度量衡故事'], 5),
    LV('6-1', 6, 36, '星塔计算', '乘数泰坦', '三位数乘两位数 · 积的变化', '笔算 · 规律',
      '启动计算器工坊，算出大数，点亮最后的能量核心。', 'u6',
      ['三位数乘两位数：先用个位乘，再用十位乘，最后相加。', '用计算器时也要先想运算顺序。', '探索点：一个因数不变，另一个因数乘几，积也乘几。'],
      'a×b = a×(b的十位×10) + a×(b的个位)', '123 × 45 = 5535',
      '把两位数拆成整十数和个位数。', q61, q61b, ['三位数乘两位数', '积的变化规律'], 6),
    LV('6-2', 6, 37, '计算器实验', '按键幽灵', '计算器与探索规律', '计算器 · 规律',
      '用计算器做实验，找出数字里的规律。', 'u6',
      ['用计算器计算时，也要先想运算顺序。', '观察算式和积的变化，可以找到规律。'],
      '先计算 → 观察 → 找规律 → 验证', '1×9+2=11；12×9+3=111',
      '先算前两个，再观察积的位数。', q62, null, ['计算器', '探索规律'], 5),
    LV('6-3', 6, 38, '生活中的大数', '亿万巨像', '生活中的大数', '1亿有多大',
      '用生活中的大数，完成最后的能量校准。', 'u6',
      ['1 亿 = 10000 万；1 万 = 10000 个一。', '大数可以改写成用“万”“亿”作单位的数。', '用“1 万”“1 亿”去估一估生活中的量。'],
      '1 亿 = 10000 万', '1 亿张纸约厚 10000 米',
      '先想 1 亿里面有多少个 1 万。', q63, null, ['生活中的大数', '大数改写与估测'], 6),
    LV("1-5", 1, 5, "练习一·二综合", "练习巨像", "试商 · 竖式 · 两步", "P6-12",
      "把练习一、练习二里的除法题型一次打穿。", 'u1',
      ["试商：把除数看作整十数去试商，商大了要调小、商小了要调大，每次除后的余数必须比除数小。", "判断商的位数：先看被除数的前两位，前两位够除，商就是两位数；不够除，商就是一位数。", "解决实际问题：先找出隐藏条件（剩下多少、一共多少），再按“每份数×份数=总数”“总数÷份数=每份数”列式。"],
      "商×除数+余数=被除数；被除数÷除数=商……余数（余数<除数）", "例：246÷32。把32看作30试商，30×8=240，试商8，但32×8=256>246，商大了要调小；改商7，32×7=224，246-224=22，22<32。所以246÷32=7……22。验算：32×7+22=224+22=246。解析：试商后一定要把“商×除数”乘回去比一比，商大了调小，余数大了调大。",
      "先想除数接近几十，试出商后一定乘回去检查余数；应用题先问自己“还剩多少”“一共多少”。", function(){ return bankGen("1-5"); }, null, ["试商 · 竖式 · 两步"], 5),
    LV("1-6", 1, 6, "整理复习·算筹", "算筹古灵", "复习 · 算筹", "P13-16",
      "复习除法，认识算筹，把方法串起来。", 'u1',
      ["除法是乘法的逆运算：被除数=除数×商，除数=被除数÷商；可以用“商×除数+余数=被除数”验算。", "被除数不变，除数越大商越小；连续除以两个数，等于除以这两个数的积，如 a÷b÷c=a÷(b×c)。", "算筹除法：从高位除起，把除数摆在被除数够除的那一位下面，商写在被除数上面，再右移一位继续除。"],
      "商×除数=被除数；a÷b÷c=a÷(b×c)", "例：720÷48。把48拆成8×6，720÷8÷6=90÷6=15。解析：连续除以两个数，等于除以这两个数的积；验算15×48=720，正确。",
      "遇到24、48、16这类数，可以拆成两个数连除；算筹题从高位一位一位地算。", function(){ return bankGen("1-6"); }, null, ["复习 · 算筹"], 5),
    LV("1-7", 1, 7, "商不变规律", "不变守卫", "商不变规律", "P14-15",
      "看表找规律：商为什么不变？", 'u1',
      ["被除数和除数同时乘或除以同一个不为0的数，商不变。", "被除数和除数同时变化，商才不变；只变其中一个，商就会变：被除数不变，除数越大商越小；除数不变，被除数越大商越大。", "有余数的除法中，被除数和除数同时乘几，商不变，但余数也要乘几；反过来，原来的余数要除以几。"],
      "(a×c)÷(b×c)=a÷b；(a÷c)÷(b÷c)=a÷b（c≠0）", "例：根据270÷30=9填表。540÷60=(270×2)÷(30×2)=9；54÷6=(270÷5)÷(30÷5)=9。解析：被除数和除数同时乘或除以同一个数，商不变。",
      "先看被除数和除数是“同时乘或除以同一个数”，还是“只变其中一个”。", function(){ return bankGen("1-7"); }, null, ["商不变规律"], 5),
    LV("2-1", 2, 8, "边界花园", "边界藤怪", "认识 · 辨析", "P17-19",
      "分清“围一圈”和“铺满它”，点亮边界花园。", 'u2',
      ["图形一周边线的长度是它的周长；一周边线围成的面的大小是它的面积。", "周长是“边线有多长”，面积是“里面有多大”，它们是两个不同的量。", "剪去或添上小正方形，面积会变，周长可能不变也可能变；比较两个图形要看边线和面分别怎么变。"],
      "周长＝围一周的边线总长；面积＝边线围成的面的大小。面积相等的图形，周长不一定相等；周长相等的图形，面积也不一定相等。", "课本P19试一试：长3厘米、宽2厘米的长方形剪去一个小正方形。剪去角上的一个：面积由6平方厘米变成5平方厘米，周长仍是(3+2)×2=10（厘米）；剪去上边中间的一个：面积也是5平方厘米，周长却变成12厘米。发现：面积相等的图形，周长不一定相等；剪去角上的小正方形，周长不变。",
      "先想清楚题目求的是“围一周的边线长度”还是“边线里面面的大小”。", function(){ return bankGen("2-1"); }, null, ["认识 · 辨析"], 5),
    LV("2-2", 2, 9, "围栏工坊", "栅栏骑士", "测量 · 圆规", "P20-22",
      "用尺、细线、圆规，把各种图形的周长量出来。", 'u2',
      ["直边图形：用直尺量出每条边的长度，再把所有边的长度相加。", "曲线图形：用一根细线沿着边线绕一周，拉直后再用直尺量出细线的长度。", "比较周长：可以用圆规把每条边依次截到射线上，拼成一条线段，再比较线段的长短。"],
      "直边图形的周长＝所有边长相加；曲线图形的周长＝细线绕一周拉直后的长度。", "课本P22：用直尺量出平行四边形相邻两边8厘米和6厘米，对边相等，周长=8+6+8+6=28（厘米）；三角形的三条边5分米、7分米、4分米，周长=5+7+4=16（分米）；梯形四条边6米、13米、9米、10米，周长=6+13+9+10=38（米）。",
      "沿着图形一周边线，不重复、不遗漏地把每一段都算进去；弯曲的边要想办法“变直”再量。", function(){ return bankGen("2-2"); }, null, ["测量 · 圆规"], 5),
    LV("2-3", 2, 10, "周长学院", "周长巨像", "周长 · 实际应用", "P23-26",
      "算长方形、正方形周长，解决靠墙、拼图问题。", 'u2',
      ["长方形的周长 =（长 + 宽）× 2，因为长方形有两组相等的对边。", "正方形的周长 = 边长 × 4，因为正方形的四条边都相等。", "解决问题先想清楚求的是哪几条边的总长：围栅栏靠墙时，靠墙的一条边不需要围。"],
      "长方形的周长＝（长＋宽）×2；正方形的周长＝边长×4。", "课本P23：长方形儿童画长36厘米、宽24厘米，做画框的装饰条长(36+24)×2=60×2=120（厘米）。正方形儿童画边长25厘米，装饰条长25×4=100（厘米）。P26：一面靠墙的长方形花圃长12米、宽8米，长边靠墙，栅栏只围两条宽和一条长，12+8+8=28（米）。",
      "先找清楚长和宽（或边长），再套公式；靠墙的边不算进栅栏。", function(){ return bankGen("2-3"); }, null, ["周长 · 实际应用"], 5),
    LV("2-4", 2, 11, "铺满星球", "铺路巨龟", "面积 · 数方格", "P27-29",
      "用面积单位铺一铺、数一数，量出不规则图形。", 'u2',
      ["比较面积：可以先重叠；重叠仍分不出大小时，用同样大小的正方形铺满，再数个数。", "测量面积要用统一的面积单位。边长1厘米的正方形，面积是1平方厘米，写作1cm²。", "用1平方厘米的小正方形铺满图形，有几个小正方形，面积就是几平方厘米。"],
      "边长1厘米的正方形，面积是1平方厘米（1cm²）；每排个数 × 排数 ＝ 小正方形的总个数。", "课本P27–P28：两张书签重叠后仍分不出谁大，用同样大的正方形铺满，书签①大约铺了16个，书签②铺得更少，所以①的面积大。同一个长方形，用蓝色正方形量得4×2=8（个），用更小的绿色正方形量得8×4=32（个）——用来量的正方形大小不同，个数就不同，所以要统一面积单位。",
      "数面积时，每个小正方形的大小必须一样；按行或按列一排一排数，不重复也不遗漏。", function(){ return bankGen("2-4"); }, null, ["面积 · 数方格"], 5),
    LV("2-5", 2, 12, "面积工厂", "面积熔炉", "面积 · 组合", "P30-33",
      "推导长方形、正方形面积公式，算组合图形。", 'u2',
      ["长方形的面积 = 长 × 宽。每排摆的小正方形个数等于长，排数等于宽，小正方形的总个数 = 每排个数 × 排数。", "正方形的面积 = 边长 × 边长。正方形是长和宽相等的长方形。", "已知面积和一条边，可以用除法求另一条边；拼图形时面积不变，周长可能变。"],
      "长方形的面积＝长×宽（S=a×b）；正方形的面积＝边长×边长（S=a×a）。", "课本P30：借书卡长8厘米、宽5厘米，每排摆8个1平方厘米的小正方形，摆5排，一共8×5=40（个），面积是40平方厘米。所以长方形面积=长×宽。边长50厘米的正方形，面积=50×50=2500（平方厘米）。",
      "面积单位是平方厘米、平方分米、平方米，不要写成厘米、分米、米。", function(){ return bankGen("2-5"); }, null, ["面积 · 组合"], 5),
    LV("2-6", 2, 13, "单位天文台", "单位星兽", "单位 · 换算", "P34-36",
      "认识平方分米、平方米，选对单位。", 'u2',
      ["测量较大表面的面积，常用的单位有平方分米和平方米。边长1分米的正方形面积是1平方分米（1dm²），边长1米的正方形面积是1平方米（1m²）。", "1平方分米 = 100平方厘米，1平方米 = 100平方分米。相邻两个面积单位之间的进率是100。", "用量面积单位要合适：小物体用平方厘米，桌面用平方分米，操场用平方米。"],
      "1平方分米＝100平方厘米；1平方米＝100平方分米。", "课本P35：边长1分米的正方形可以摆10行10列，共10×10=100（个）边长1厘米的小正方形，所以1dm²=100cm²；同样1m²=100dm²。P36：长方形电子显示屏长80分米、宽45分米，面积80×45=3600（平方分米），3600平方分米=36平方米。",
      "相邻面积单位之间的进率是100，不是10；长度单位相邻的进率才是10。", function(){ return bankGen("2-6"); }, null, ["单位 · 换算"], 5),
    LV("2-7", 2, 14, "换算传送门", "换算幽灵", "估算 · 铺砖", "P36-38",
      "面积单位进率、估算与铺砖，一次打通。", 'u2',
      ["面积单位换算：1m²=100dm²，1dm²=100cm²；长度单位换算：1m=10dm，1dm=10cm。不要把长度单位和面积单位混淆。", "估算面积可以借助“身体尺”（如每2步约1米），也可以借助熟悉物体的面积（如数学书封面约5平方分米）去铺、去比。", "铺地砖问题：先统一单位，再分别算长边、宽边各能铺几块，最后用乘法算出总块数；也可用总面积÷每块砖的面积。"],
      "1m²＝100dm²；1dm²＝100cm²。铺地砖块数＝长边块数×宽边块数（先统一单位）。", "课本P38：阅览室长9米、宽6米，铺边长6分米的正方形地砖。9米=90分米，90÷6=15（块）；6米=60分米，60÷6=10（块）；一共15×10=150（块）。也可以先算面积54平方米=5400平方分米，5400÷(6×6)=150（块）。",
      "碰到“厘米”和“平方米”同题，先把单位统一再计算；看到“一圈”想长度单位，看到“占地”想面积单位。", function(){ return bankGen("2-7"); }, null, ["估算 · 铺砖"], 5),
    LV("2-8", 2, 15, "变化花园", "变形花妖", "变化 · 规律", "P41-43",
      "剪一剪、拼一拼，看周长和面积怎么变。", 'u2',
      ["用同样多的小正方形拼图形：面积都相等；拼法不同，周长可能不同，拼得越紧凑、越接近正方形，周长越短。", "周长相等的长方形或正方形，面积不一定相等，其中正方形的面积最大。", "面积相等的长方形，周长不一定相等，长和宽越接近，周长越短；长和宽相差越大，周长越长。"],
      "用同样多的小正方形拼出的图形，面积相等；周长不一定相等，长与宽越接近，周长越短。", "课本P42：6个边长1厘米的小正方形，拼成长3厘米、宽2厘米的长方形，周长(3+2)×2=10（厘米）；拼成U形，周长14厘米；拼成台阶形，周长12厘米。三个图形面积都是6平方厘米，周长却不同。P43：周长16厘米的长方形，1×7面积7、2×6面积12、3×5面积15、4×4面积16，正方形面积最大。",
      "面积相等时比周长，先看图形拼得紧不紧；周长相等时比面积，先想长和宽各是多少。", function(){ return bankGen("2-8"); }, null, ["变化 · 规律"], 5),
    LV("2-9", 2, 16, "单元综合", "几何考官", "综合 · 评价", "P39-43",
      "用第二单元的综合题，把每一页都串起来。", 'u2',
      ["综合运用：求不规则图形的面积可以数格子；解决实际问题要看清求的是周长还是面积，并选对单位。", "拼、切、靠墙、面积增加、面积翻倍等问题，先画图想清楚图形的变化，再列式计算。", "周长相等的图形面积不一定相等，面积相等的图形周长不一定相等；拼得越接近正方形，周长越短。"],
      "周长＝围一周的边线总长；面积＝长×宽（或边长×边长）；解决变化问题先画图再计算。", "课本P40：洒水车每分钟行70米、洒水宽9米，5分钟洒水面积70×9×5=3150（平方米）。P40：12米塑料网一面靠墙围长6米的鸡圈，宽(12-6)÷2=3（米），面积6×3=18（平方米）；两面靠墙时，长与宽的和是12米，围成边长6米的正方形面积最大，6×6=36（平方米）。",
      "读题先圈出“周长”还是“面积”，再看单位统一没有、靠墙的边要不要算。", function(){ return bankGen("2-9"); }, null, ["综合 · 评价"], 5),
    LV("3-4", 3, 20, "乘除密码", "逆运算兽", "乘除 · 逆运算", "P45-47",
      "乘法、除法互为逆运算，0 和 1 也要弄懂。", 'u3',
      ["乘法是求几个相同加数和的简便运算；除法是已知两个乘数的积与其中一个乘数，求另一个乘数的运算，除法是乘法的逆运算。", "乘数×乘数=积；积÷一个乘数=另一个乘数；被除数=除数×商，除数=被除数÷商。", "0乘任何数都得0，0除以任何不是0的数都得0，任何数除以1还得原数。"],
      "乘数×乘数=积；积÷一个乘数=另一个乘数；被除数=除数×商；0×a=0；0÷a=0（a≠0）；a÷1=a", "例：已知86×75=6450，求6450÷86。解析：因为86×75=6450，所以积6450除以乘数86，得另一个乘数75。除法是乘法的逆运算。",
      "求积用乘法，求另一个乘数用除法；求未知的数时先想“谁×谁=谁”或“谁÷谁=谁”。", function(){ return bankGen("3-4"); }, null, ["乘除 · 逆运算"], 5),
    LV("3-5", 3, 21, "速度与单价", "表格章鱼", "单价 · 速度", "P52-53",
      "用单价、速度、表格，解决生活里的数量关系。", 'u3',
      ["单价×数量=总价；总价÷数量=单价，总价÷单价=数量。", "速度×时间=路程；路程÷时间=速度，路程÷速度=时间。", "表格题先看清每一行、每一列表示什么，再看缺的是哪一项，选对应的数量关系去算。"],
      "总价=单价×数量；路程=速度×时间；速度单位：千米/时、米/秒、米/分", "例：苹果46箱共收入828元，求单价。解析：已知总价和数量，求单价用除法：828÷46=18（元/箱）。速度题同理，已知路程和速度就求时间，已知路程和时间就求速度。",
      "先找每个数量对应的单位：元/箱、元/个、千米/时、米/秒，单位能帮你判断该乘还是该除。", function(){ return bankGen("3-5"); }, null, ["单价 · 速度"], 5),
    LV("3-6", 3, 22, "归一归总", "综合巨兽", "归一 · 归总", "P54-56",
      "归一、归总、反归一，三种思路分清楚。", 'u3',
      ["归一：先用除法求出一份数（单一量），再求几份是多少（正归一）或求里面包含几份（反归一）。", "归总：先用乘法求出总数，再按新的每份数或份数重新分配，总数不变。", "列表整理条件和问题，抓住“每份数×份数=总数”中不变的量：单价不变先求单价，总数不变先求总数。"],
      "总数=每份数×份数；一份数=总数÷份数；份数=总数÷一份数", "例：3本笔记本18元，求5本多少元、42元能买几本。解析：先求单价18÷3=6（元/本）；5本是6×5=30（元）；42元能买42÷6=7（本）。",
      "先问自己：什么量是不变的？单价不变先求单价，总数不变先求总数。", function(){ return bankGen("3-6"); }, null, ["归一 · 归总"], 5),
    LV("4-4", 4, 26, "练习八", "括号守卫", "中括号 · 检验", "P61-63",
      "中括号、运算顺序、检验，综合练一遍。", 'u4',
      ["四则混合运算的顺序：先算小括号里面的，再算中括号里面的，最后算括号外面的；没有括号时先乘除、后加减，同级从左往右算。", "中括号可以改变运算顺序，列综合算式时可以先用小括号再用中括号，保证每一步都按题目要求先算。", "解决问题先找数量关系：从条件或问题出发，求出隐藏的中间量（还剩多少、一共多少），再列式；算完用逆运算或估算检验。"],
      "先算（ ）→ 再算[ ] → 最后算括号外；速度=路程÷时间；工作总量=工作效率×工作时间", "例：计算 96×[(325-85)÷15]。先算小括号：325-85=240；再算中括号：240÷15=16；最后算括号外的乘法：96×16=1536。解析：中括号里还有小括号，要先算小括号，再算中括号，最后才算中括号外面的乘法。",
      "每一步先问“这一步该先算什么”，圈出最先算的部分；算完再倒着检查或估算一遍。", function(){ return bankGen("4-4"); }, null, ["中括号 · 检验"], 5),
    LV("4-5", 4, 27, "旅游计划", "预算龙王", "预算 · 方案", "P64-66",
      "住宿、交通、门票、租船，做一份真正的预算。", 'u4',
      ["制订旅游计划先明确地点、人数、天数，再收集往返交通、住宿、景区门票和餐饮等方面的信息。", "费用估算要分项算再合计：交通费+住宿费+门票+餐饮费+其他费用；估算时适当多估一些，留出预算外费用。", "方案选择要比较时间和费用：自助游与跟团游、不同购票或租船方案，都可以先分别算出总价，再比较哪种更合适、更省钱。"],
      "总费用=交通费+住宿费+门票+餐饮费+其他；住宿费=每间每晚的价钱×间数×晚数；总价=单价×数量", "例：乐乐一家 3 口住 2 晚，每晚订 2 间房，每间 288 元，住宿费一共多少元？288×2×2=1152（元）。解析：先求每晚 2 间房多少元，再乘晚数；也可以先求一间住 2 晚多少元，再乘间数。",
      "先把费用分成交通、住宿、门票、餐饮几项，一项一项算，最后再相加；比较方案时把每种方案的总价都算出来再比较。", function(){ return bankGen("4-5"); }, null, ["预算 · 方案"], 5),
    LV("5-4", 5, 31, "万级读写", "万级书灵", "万级 · 读写", "P71-73",
      "万级数的数位、读法和写法。", 'u5',
      ["从右边起，每四个数位是一级：个级（个、十、百、千）、万级（万、十万、百万、千万）。", "读数先分级：先读万级，再读个级；万级的数按个级的读法读，读完加“万”字。每级末尾的 0 都不读，其他数位有一个 0 或连续几个 0，都只读一个“零”。", "写数从最高位写起，哪一位上一个单位也没有就写 0 占位；由几个万和几个一组成的数，先写万级再写个级，个级必须写满四位。"],
      "分级：千万位 百万位 十万位 万位 | 千位 百位 十位 个位；每级 4 位，个级写满 4 位", "例：读出 30800060。先分级：3080|0060。万级 3080 读作三千零八十万，个级 0060 读作零六十，合起来读作三千零八十万零六十。解析：每级末尾的 0 不读，个级中间的 0 只读一个“零”。",
      "读数、写数前先分级，从右往左每四位画一条线；个级不够四位，就在前面补 0。", function(){ return bankGen("5-4"); }, null, ["万级 · 读写"], 5),
    LV("5-5", 5, 32, "亿级读写", "亿级星神", "亿级 · 读写", "P74-76",
      "亿级数的读法、写法与大小比较。", 'u5',
      ["10 个一千万是一亿，10 个一亿是十亿，10 个十亿是一百亿，10 个一百亿是一千亿。", "从右边起，亿级有亿位、十亿位、百亿位、千亿位；读数、写数时先分亿级、万级、个级，每级四位。", "亿级的数按个级的读法读，读完加“亿”字；每级末尾的 0 不读，其他数位上有一个 0 或连续几个 0 都只读一个“零”。写数时哪一位没有单位就写 0 占位。"],
      "亿级 4 位 | 万级 4 位 | 个级 4 位；10 个一千万=1 亿", "例：写出“六百亿四千零八万”。先分级：亿级是 600，万级是 4008，个级是 0000，写作 60040080000。解析：从高位写起，亿级 600 后面写满万级的 4008，最后个级四位都写 0。",
      "先找出亿级、万级、个级各是几，再按“亿级|万级|个级”写满每一位；读数前先分级。", function(){ return bankGen("5-5"); }, null, ["亿级 · 读写"], 5),
    LV("5-6", 5, 33, "十进制星盘", "数位巨像", "数位 · 十进制", "P77-79",
      "十进制计数法、数位顺序表、计数单位。", 'u5',
      ["表示物体个数的 1、2、3……都是自然数，0 表示一个物体也没有，0 也是自然数。", "个（一）、十、百、千、万……都是计数单位，它们所占的位置叫数位；每相邻两个计数单位之间的进率都是 10，这种计数方法叫十进制计数法。", "整数数位顺序表按四位一级分：个级、万级、亿级；从个位起第五位是万位，第九位是亿位；个和万之间、万和亿之间的进率都是 10000。"],
      "每相邻两个计数单位间的进率是 10；1 万=10000，1 亿=10000 万", "例：4750000 里面有多少个万？改写成用“万”作单位的数是多少？4750000 的万级是 475，个级是 0000，所以有 475 个万，4750000=475 万。解析：去掉个级的 4 个 0，就是“万”作单位的数。",
      "先记住数位顺序：个、十、百、千、万、十万、百万、千万、亿；再数一数要求的是第几位、进率是多少。", function(){ return bankGen("5-6"); }, null, ["数位 · 十进制"], 5),
    LV("5-7", 5, 34, "近似密码", "近似幻影", "近似 · 编码", "P80-85",
      "四舍五入、改写、身份证和编码。", 'u5',
      ["生活中有些数量不需要或无法用准确数表示，就用一个与它接近的数表示，叫近似数；求近似数通常用“四舍五入”法，看省略部分的最高位，小于 5 舍去，等于或大于 5 向前一位进 1。", "用“万”或“亿”作单位写近似数：先找到万位或亿位，再看它后面一位（千位或千万位）上的数，四舍五入。", "数字编码按规则表示信息：身份证号码 18 位，前 6 位是地址码，第 7～14 位是出生日期码，第 15～17 位是顺序码（第 17 位单数表示男性、双数表示女性），第 18 位是校验码；学号一般包含入学年份、班级、序号和性别。"],
      "四舍五入：0～4 舍去，5～9 进 1；省略万位后面的尾数看千位，省略亿位后面的尾数看千万位", "例：384204 省略“万”位后面的尾数约是多少万？万位是 8，千位是 4，4＜5 舍去，所以 384204≈38 万。解析：看省略部分的最高位——千位，决定舍还是入。",
      "求近似数先找准“省略到哪一位”，再看它的下一位是几；编码题先按位数把每一段切开，再逐段读出信息。", function(){ return bankGen("5-7"); }, null, ["近似 · 编码"], 5),
    LV("5-8", 5, 35, "大数复习", "大数考官", "复习 · 评价", "P86-88",
      "多位数的认识，综合复习与评价。", 'u5',
      ["多位数的读写都要先分级：从右往左每四位一级，先读（写）亿级，再读（写）万级、个级；读数时每级末尾的 0 不读，其他数位连续几个 0 只读一个“零”。", "改写成用“万”或“亿”作单位的近似数，用四舍五入法看省略部分的最高位；改写前后数值接近，用“≈”连接。", "数字编码便于区分和查找：身份证号码、学号、房间号都按一定顺序表示信息；遇到大数问题先想数量关系，再用计算器或笔算解答。"],
      "四位一级；四舍五入；总价=单价×数量；1 吨=1000 千克", "例：用四个 5 和四个 0 摆八位数，50050550 读作什么？分级：5005|0550，万级 5005 读五千零五万，个级 0550 读零五百五十，合起来读作五千零五万零五百五十，读出了两个“零”。",
      "先分级读写；组数题先把所有数字写出来再分级读，数一数读出了几个“零”；编码题按位数分段看信息。", function(){ return bankGen("5-8"); }, null, ["复习 · 评价"], 5),
    LV("6-4", 6, 39, "笔算工坊", "乘法巨像", "笔算 · 验算", "P95-96",
      "三位数乘两位数的笔算、验算和末尾 0。", 'u6',
      ["三位数乘两位数：先用两位数个位上的数去乘三位数，得数的末位和个位对齐；再用十位上的数去乘，得数的末位和十位对齐；最后把两次乘得的积相加。", "因数末尾有 0 的乘法：先把 0 前面的数相乘，再看两个因数末尾一共有几个 0，就在积的末尾添上几个 0。", "积的变化规律：一个因数不变，另一个因数乘（或除以）几，积也乘（或除以）几。验算可以用交换两个因数的位置再乘一遍，或用积÷一个因数=另一个因数。"],
      "先用个位乘，再用十位乘，最后相加；因数末尾有 0：先算 0 前面的数，再添 0", "例：计算 236×47。先用个位 7 乘 236：236×7=1652；再用十位 4 乘 236：236×40=9440；最后相加：1652+9440=11092。检验：11092÷47=236。",
      "列竖式时注意第二步积的末位要和十位对齐；末尾有 0 时先算 0 前面的数，数清一共有几个 0 再添上。", function(){ return bankGen("6-4"); }, null, ["笔算 · 验算"], 5),
    LV("6-5", 6, 40, "计算器基地", "按键幽灵", "计算器 · 预算", "P98-100",
      "CE、M+、预算，计算器也要讲方法。", 'u6',
      ["用计算器计算时，先想运算顺序：有括号先算括号里的；科学计算器可以按算式顺序直接输入，普通计算器要分步算。", "CE 是改错键，只清除刚输入的错误数据；M+ 把结果加到存储器里，M- 从存储器里减去，MR 读出存储器里的结果。", "购物和预算问题：先算各项总价（单价×数量），再求和或求找回的钱；判断“够不够”要把实际总费用和带的钱比较，估算时适当多估。"],
      "总价=单价×数量；找回的钱=付出的钱-用去的钱；剩余=预算-总费用", "例：计算 11800-(2099×3+1929×2+1549)。先算 2099×3=6297，1929×2=3858，再算 6297+3858+1549=11704，最后 11800-11704=96。解析：用计算器也要按运算顺序分步按键，有括号先算括号。",
      "按键前先想运算顺序；按错一个数时按 CE 只清除它；预算题先算总费用，再和带的钱比较。", function(){ return bankGen("6-5"); }, null, ["计算器 · 预算"], 5),
    LV("6-6", 6, 41, "规律与生活", "生活巨像", "规律 · 大数", "P100-103",
      "用计算器找规律，再回到生活中的大数。", 'u6',
      ["两个相同且个位是 5 的两位数相乘：积的末两位都是 25，末两位前面的数等于十位上的数乘（十位上的数+1），如 35×35：3×4=12，积是 1225。", "两个十位相同、个位之和是 10 的两位数相乘：积的末两位是个位两数之积，前面的数是十位上的数乘（十位上的数+1），如 44×46：4×5=20，4×6=24，积是 2024。", "用计算器算一算、比一比，从算式中找规律；解决购物预算等实际问题时，先用计算器算出各项结果，再比较、判断。"],
      "n5×n5 = n×(n+1)×100+25；n4×n6 = n×(n+1)×100+24", "例：观察 15×15=225，25×25=625，35×35=1225。积的末两位都是 25；末两位前面的数：1×2=2，2×3=6，3×4=12。所以 45×45：4×5=20，积是 2025。解析：25×25=20×30+25=600+25=625。",
      "先算出前几题，观察积的末两位和前面的数分别是怎么来的；再按规律写，最后用计算器验证。", function(){ return bankGen("6-6"); }, null, ["规律 · 大数"], 5),
  ];

  LEVELS.sort(function (a, b) { return a.unit - b.unit || a.order - b.order; });

  const LEVEL_MAP = {};
  LEVELS.forEach(l => { LEVEL_MAP[l.id] = l; });

  function generate(levelId, difficulty) {
    const lv = LEVEL_MAP[levelId];
    if (!lv) throw new Error('Unknown level: ' + levelId);
    return lv.gen(difficulty || 2);
  }

  function bonusGenerate(levelId, difficulty) {
    const lv = LEVEL_MAP[levelId];
    if (!lv) throw new Error('Unknown level: ' + levelId);
    return (lv.bonus || lv.gen)(difficulty || 2);
  }

  function finalQuestions() {
    const ids = LEVELS.map(l => l.id);
    const extraIds = ['1-1', '1-3', '2-1', '2-8', '3-2', '4-3', '5-1', '5-7', '6-1', '6-6'];
    const tag = (q, id) => { q._source = id; return q; };
    const list = ids.map(id => tag(hardGenerate(id), id))
      .concat(extraIds.map(id => tag(generate(id, 3), id)));
    shuffle(list);
    const out = [];
    const seen = new Set();
    for (const q of list) {
      if (out.length >= 30) break;
      if (seen.has(q.prompt)) continue;
      seen.add(q.prompt);
      out.push(q);
    }
    for (const q of list) {
      if (out.length >= 30) break;
      out.push(q);
    }
    return out;
  }

  global.XC = {
    UNITS: UNITS,
    LEVELS: LEVELS,
    LEVEL_MAP: LEVEL_MAP,
    generate: generate,
    bonusGenerate: bonusGenerate,
    hardGenerate: hardGenerate,
    finalQuestions: finalQuestions
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = global.XC;
})(typeof window !== 'undefined' ? window : globalThis);
