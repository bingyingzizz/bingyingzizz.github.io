# 有限阶 Sard 定理：切片、平坦点集上的复合与降维
`imp.sard` · 推出 · strong 边 · 根 `../`

`prop.taylor-peano-multi` 多元 Taylor–Peano 公式 + `lem.kneser-glaeser-compact` Kneser–Glaeser 复合引理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `thm.inverse-function` 逆映射定理 + `thm.chain-rule-multi` 多元链式法则 + `thm.tonelli` Tonelli 定理 + `def.null-set` 零集 → `thm.sard` Sard 定理

有 $O(r^{-n})$ 个小方块，故对应外测度至多为 $O(\varepsilon(r)^m r^{km-n})$。若 $n\ge m$ 则 $km-n=(m-1)(n-m)\ge0$，若 $n<m$ 则 $k=1$ 也有 $km>n$。故外测度趋零，等号情形亦然。以可数个紧方块覆盖 $U$ 即完成证明。

> 最后一层使用的是 $k$ 次 Taylor 多项式的一致小余项，不需要 $k+1$ 阶导数。降维只在紧集上匹配函数值和消失导数，未假定整个复合映射都是 $C^k$。
