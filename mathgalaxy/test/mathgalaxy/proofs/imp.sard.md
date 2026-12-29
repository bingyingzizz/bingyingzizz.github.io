# 有限阶 Sard 定理：切片、平坦点集上的复合与降维
`imp.sard` · 推出 · strong 边 · 根 `../`

`prop.taylor-peano-multi` 多元 Taylor–Peano 公式 + `lem.kneser-glaeser-compact` Kneser–Glaeser 复合引理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `thm.inverse-function` 逆映射定理 + `thm.chain-rule-multi` 多元链式法则 + `thm.tonelli` Tonelli 定理 + `def.null-set` 零集 → `thm.sard` Sard 定理

只需证明有限阶 $k=\max(1,n-m+1)$ 的情形。称一个映射在某点 $s$ 阶平坦，是指它在该点从一阶到 $s$ 阶的导数都为零。中间层使用 `lem.kneser-glaeser-compact` 恢复降维所需的光滑度。

> 续见 proofs/imp.sard.2.md
