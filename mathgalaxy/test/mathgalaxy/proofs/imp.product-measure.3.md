# 矩形上的预测度 $\implies$ Carathéodory 扩张得到乘积测度
`imp.product-measure` · 推出 · strong 边 · 根 `../`

`def.premeasure` 预测度 + `prop.fundamental-class-ring` 基本类生成的集合环 + `prop.product-sigma-generated` 可数积的生成集 + `prop.caratheodory-extension` Carathéodory 扩张定理 + `thm.mct` 单调收敛定理 + `thm.caratheodory-uniqueness` Carathéodory 扩张的唯一性 → `thm.product-measure-construction` 乘积测度的构造与唯一性

两边都是 $x$ 的非负 $\mathcal{M}$可测函数（每一项都是示性函数乘以非负常数，允许无穷值，约定 $0 \cdot \infty = 0$。若常数无穷，则用递增的正整数代替它，再按单调收敛取极限计算积分）。对 $\mu$ 积分，右边用单调收敛定理逐项积分，得 $\mu(A)\nu(B) = \sum_j \mu(A_j)\nu(B_j)$。这里没有任何有限性假设，$0 \cdot \infty$ 与无穷和都在 $[0, \infty]$ 里按上述约定计算。$\square$

> 续见 proofs/imp.product-measure.4.md
