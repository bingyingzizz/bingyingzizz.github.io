# 对照实化与共轭丛的特征类公式
`imp.real-complexification-classes` · 推出 · strong 边 · 根 `../`

`def.pontryagin-class` Pontryagin 类 + `prop.complexification-decomposition` 复化丛的分解 + `prop.euler-class-properties` Euler 类的基本性质 + `def.stiefel-whitney-class` Stiefel–Whitney 类 + `prop.euler-top-chern` 复定向下的顶陈类 + `thm.splitting-principle` 分裂原理 + `def.chern-class` 陈类 → `prop.real-complexification-classes` 复化丛的陈类与 Pontryagin 类

设 $E$ 实秩 $2m$ 且定向。把实部、虚部分组排列的两个正向基改排成复定向的交错次序需 $2m(2m-1)/2$ 次交换。因此 $c_{2m}(E_{\mathbb C})=e((E_{\mathbb C})_{\mathbb R})=(-1)^m e(E)^2$，其中第一步用 `prop.euler-top-chern` 的复定向，第二步用 `prop.euler-class-properties` 的直和公式和反向符号。乘定义中的符号即得顶类等式。最后 $V_{\mathbb R}\otimes\mathbb C\to V\oplus\bar V$ 由 $v\otimes z\mapsto(zv,\bar z v)$ 给出，第二分量用原向量记号；在每个复基向量及其 $i$ 倍上像线性

> 续见 proofs/imp.real-complexification-classes.4.md
