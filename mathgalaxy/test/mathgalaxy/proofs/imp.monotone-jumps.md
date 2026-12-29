# 单调函数的跳跃间断点至多可数
`imp.monotone-jumps` · 推出 · strong 边 · 根 `../`

`thm.real-ordered-field` ℝ 是完备有序域 + `lem.archimedean` Archimedes 性质 + `prop.two-sided-limit` 双侧极限的单侧判据 + `def.metric-continuity` 度量空间的连续 + `prop.at-most-countable-criteria` 至多可数集的判据 → `prop.monotone-jumps` 单调函数的跳跃间断点至多可数

先设 $f$ 非减。在内点 $x$ 令 $l_x=\sup_{t<x}f(t)$、$r_x=\inf_{t>x}f(t)$，其中 $t\in I$。两集合非空且分别以 $f(x)$ 为上界、下界，故 $l_x\le f(x)\le r_x$。任给 $\varepsilon>0$，取 $s<x$ 使 $f(s)>l_x-\varepsilon$，则 $s<t<x$ 时 $l_x-\varepsilon<f(t)\le l_x$。同理取 $u>x$ 使 $f(u)<r_x+\varepsilon$，便有 $x<t<u$ 时 $r_x\le f(t)<r_x+\varepsilon$。这就得到左右极限。由双侧极限判据，间断恰在 $l_x<r_x$ 时发生。
若 $x<y$，则 $r_x\le f((x+y)/2)\le l_y$。所以各跳跃区间 $(l_x,r_x)$ 两两不交。按 $|m|+n$ 递增列出所有 $m/n$（$m\in\mathbb Z,n\ge1$，同级按 $m$ 排序）。每个跳跃区

> 续见 proofs/imp.monotone-jumps.2.md
