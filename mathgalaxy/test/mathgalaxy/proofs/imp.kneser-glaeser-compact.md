# 匹配 Taylor 多项式，再以局部有限的光滑权重延拓
`imp.kneser-glaeser-compact` · 推出 · strong 边 · 根 `../`

`prop.taylor-peano-multi` 多元 Taylor–Peano 公式 + `prop.continuous-bounded-on-compact` 紧集上连续 ⟹ 有界 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） → `lem.kneser-glaeser-compact` Kneser–Glaeser 复合引理

对 $a\in A$，以 $G_a$ 表示 $g$ 在 $a$ 处的 $k-s$ 次 Taylor 多项式，$F_a$ 表示 $f$ 在 $g(a)$ 处的 $k$ 次 Taylor 多项式。将 $F_a(G_a(x))$ 按 $x-a$ 截到 $k$ 次，记为 $P_a(x)$。其常数项是 $f(g(a))$，一至 $s$ 次项均为零。对 $|x-a|\le r$ 一致有
$$P_a(x)=f(g(x))+o(r^k)\qquad(r\downarrow0).$$
事实上，由 `prop.taylor-peano-multi`，紧集附近 $C^l$ 函数的 $l$ 次 Taylor 余项一致为 $o(r^l)$。取紧集的一个足够小的闭邻域使其仍在定义域内，由 `cor.heine-borel` 它是紧的，可在此统一估计各阶导数。于是 $G_a(x)-g(x)=o(r^{k-s})$，两者都在 $g(a)$ 的 $O(r)$ 邻域内。该邻域中 $DF_a=O(r^s)$，故代入误差是 $o(r^k)$。外

> 续见 proofs/imp.kneser-glaeser-compact.2.md
