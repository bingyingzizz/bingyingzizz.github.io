# 商是余等化子，乘固定对象保余极限
`imp.cg-product-quotient` · 推出 · strong 边 · 根 `../`

`prop.cg-limits-colimits` 紧生成空间的极限与余极限 + `prop.cg-equivalent-conditions` 紧生成空间的等价刻画 + `cor.cg-exponential-adjoint` 紧生成空间的指数伴随 + `thm.right-adjoint-preserves-limits` 伴随保极限与余极限 + `def.quotient-topology` 商拓扑 + `def.equalizer` 等化子 / 余等化子 → `prop.cg-product-quotient` 紧生成范畴的积保商

由 `prop.cg-equivalent-conditions` 的商刻画（或 `prop.cg-limits-colimits` 的余极限结论），$Q$ 紧生成。取核对 $R=k(X\times_Q X)$，以两个投影 $p_1,p_2:R\rightrightarrows X$ 为图。任何连续映射 $f:X\to T$ 若满足 $fp_1=fp_2$，恰在每条商纤维上常值；由商拓扑，存在唯一连续 $Q\to T$ 使其与 $q$ 复合为 $f$。故 $q$ 是紧生成范畴中的余等化子。
由 `cor.cg-exponential-adjoint`，$-\boxtimes Z$ 是左伴随，故保余等化子（`thm.right-adjoint-preserves-limits`）。由 `prop.cg-limits-colimits`，所得到的

> 续见 proofs/imp.cg-product-quotient.2.md
