# 有限阶 Sard 定理：切片、平坦点集上的复合与降维
`imp.sard` · 推出 · strong 边 · 根 `../`

`prop.taylor-peano-multi` 多元 Taylor–Peano 公式 + `lem.kneser-glaeser-compact` Kneser–Glaeser 复合引理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `thm.inverse-function` 逆映射定理 + `thm.chain-rule-multi` 多元链式法则 + `thm.tonelli` Tonelli 定理 + `def.null-set` 零集 → `thm.sard` Sard 定理

**正秩部分。** 若 $m=1$ 则此部分为空。否则在 $C\setminus C_1$ 的点附近，重排坐标使 $\partial_1 f_1\ne0$。以 $(f_1,x_2,\ldots,x_n)$ 作局部坐标，逆映射也是 $C^k$，因为由逆映射的导数公式与矩阵求逆的光滑性可逐阶归纳。在新开集上映射写成 $(t,y)\mapsto(t,h(t,y))$，由链式法则与分块矩阵消元，临界条件恰为 $\operatorname{rank}D_yh<m-1$。固定 $t$，其切片定义

> 续见 proofs/imp.sard.4.md
