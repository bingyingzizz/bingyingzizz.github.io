# 有限阶 Sard 定理：切片、平坦点集上的复合与降维
`imp.sard` · 推出 · strong 边 · 根 `../`

`prop.taylor-peano-multi` 多元 Taylor–Peano 公式 + `lem.kneser-glaeser-compact` Kneser–Glaeser 复合引理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `thm.inverse-function` 逆映射定理 + `thm.chain-rule-multi` 多元链式法则 + `thm.tonelli` Tonelli 定理 + `def.null-set` 零集 → `thm.sard` Sard 定理

$f\circ g$ 在 $A$ 上同值、且一阶导数为零的 $C^k$ 映射 $H$。于是 $f(g(A))$ 是 $H$ 的临界值集的子集，由 $n-1$ 维归纳零测。这就避免了直接对光滑度降低的复合映射使用归纳。

> 续见 proofs/imp.sard.7.md
