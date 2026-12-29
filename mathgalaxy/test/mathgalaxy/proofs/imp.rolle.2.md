# Fermat 引理 + 最值定理 $\implies$ Rolle 中值定理
`imp.rolle` · 推出 · strong 边 · 根 `../`

`thm.fermat` Fermat 引理 + `thm.evt` 最值定理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `def.local-extremum` 局部极值 + `def.derivative` 导数 → `thm.rolle` Rolle 中值定理

1. 闭区间由 Heine–Borel 定理知紧。由最值定理，$f$ 在 $[a, b]$ 上取到最大值 $M$ 与最小值 $m$。
2. 若 $M = m$，则 $f$ 是常数，差商恒为零，于是 $(a, b)$ 内任取 $\xi$ 都有 $f'(\xi) = 0$。
3. 否则 $M > m$。因为 $f(a) = f(b)$，两个数 $M, m$ 中至少有一个**不等于** $f(a)$，所以它在 $(a, b)$ 内的某点 $\xi$ 处被取到。整体最值也是局部最值，故 $\xi$ 是内点极

> 续见 proofs/imp.rolle.3.md
