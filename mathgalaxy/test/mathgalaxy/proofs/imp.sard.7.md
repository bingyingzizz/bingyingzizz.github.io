# 有限阶 Sard 定理：切片、平坦点集上的复合与降维
`imp.sard` · 推出 · strong 边 · 根 `../`

`prop.taylor-peano-multi` 多元 Taylor–Peano 公式 + `lem.kneser-glaeser-compact` Kneser–Glaeser 复合引理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `thm.inverse-function` 逆映射定理 + `thm.chain-rule-multi` 多元链式法则 + `thm.tonelli` Tonelli 定理 + `def.null-set` 零集 → `thm.sard` Sard 定理

**最后一层。** 在 $U$ 内任一紧方块上划分边长为 $r$ 的小方块。若小方块含 $x\in C_k$，由 `prop.taylor-peano-multi` 在该紧方块上一致地作 $k$ 阶展开。因 $x\in C_k$，非常数项均为零；小方块上的增量至多为 $\sqrt n r$，故余项一致为 $o(r^k)$。于是小方块的像落在以 $f(x)$ 为中心、半径 $\varepsilon(r)r^k$ 的球内，其中 $\varepsilon(r)\to0$ 与小方块无关。至多

> 续见 proofs/imp.sard.8.md
