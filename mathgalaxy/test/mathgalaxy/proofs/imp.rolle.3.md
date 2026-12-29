# Fermat 引理 + 最值定理 $\implies$ Rolle 中值定理
`imp.rolle` · 推出 · strong 边 · 根 `../`

`thm.fermat` Fermat 引理 + `thm.evt` 最值定理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `def.local-extremum` 局部极值 + `def.derivative` 导数 → `thm.rolle` Rolle 中值定理

值点。
4. 由 Fermat 引理，$f'(\xi) = 0$。∎

> **结论。**

设 $a < b$，实值函数 $f$ 在闭区间 $[a, b]$ 上连续、在开区间 $(a, b)$ 内可导，且 $f(a) = f(b)$。则存在 $\xi \in (a, b)$ 使

$$f'(\xi) = 0$$

两端点可以同时取得同一个最值，例如 $x(1-x)$ 在 $[0,1]$ 的两端都取最小值。非常值性保证另有一个最值不同于端点值。
