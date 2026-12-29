# 用上确界和连续性排除两种严格不等式
`imp.ivt` · 推出 · strong 边 · 根 `../`

`thm.real-ordered-field` ℝ 是完备有序域 + `def.metric-continuity` 度量空间的连续 → `thm.ivt` 介值定理

若 $c=f(a)$ 或 $c=f(b)$，直接取相应端点。余下的情形中，若 $f(a)>c>f(b)$，就把 $f,c$ 同时换为 $-f,-c$。取负保持连续性，因为增量的绝对值不变。因此只须处理 $f(a)<c<f(b)$。

令 $S=\{x\in[a,b]:f(x)\le c\}$。它含 $a$ 且以 $b$ 为上界，故由实数的确界原理存在 $\xi=\sup S\in[a,b]$。

若 $f(\xi)>c$，取 $\varepsilon=(f(\xi)-c)/2$。由连续性，存在 $\delta>0$ 使区间内距 $\xi$ 小于 $\delta$ 的点都满足 $f(x)>c$。但 $\xi-\delta$ 不是上界，故存在 $s\in S$ 满足 $\xi-\delta<s\le\xi$，矛盾。

> 续见 proofs/imp.ivt.2.md
