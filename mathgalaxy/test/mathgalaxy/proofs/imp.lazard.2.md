# 消去有限关系并构造有向的有限自由模系统
`imp.lazard` · 推出 · strong 边 · 根 `../`

`def.flat-module` 平坦模 + `prop.balanced-tensor-universal` 平衡映射的万有性质 + `def.filtered-category` 滤过范畴 + `prop.filtered-exact` 滤过余极限正合 + `prop.free-flat` 自由模平坦 + `ax.choice` 选择公理 → `thm.lazard` 平坦模的结构定理

**从平坦性消去有限关系。** 现在 $F$ 是平坦右模。设 $y_i\in F$ 与 $a_{ij}\in R$ 满足 $\sum_{i=1}^n y_i a_{ij}=0$，其中 $1\le j\le m$。取自由左模之间的映射
$$L:R^n\to R^m,\qquad (b_i)_i\longmapsto\left(\sum_i b_i a_{ij}\right)_j.$$
平坦性使 $F\otimes_R\ker L\to F^n\to F^m$ 在中间正合。故 $(y_i)$ 来自有限和 $\sum_\ell z_\ell\otimes(b_{\ell i})_i$，其中
$$y_i=\sum_\ell z_\ell b_{\ell i},\qquad \sum_i b_{\ell i}a_{ij}=0.$$
单个关系时也可把 $L$ 分解为到左理想 $\sum_i Ra_{i1}$ 的满射与含入，张量后含入仍单，得到同一判据。逐次使用单关系判据也可处理多列：先写 $y=zB$ 使 $B$ 消去首列，再对 $z$ 

> 续见 proofs/imp.lazard.3.md
