# 有限可加测度　`def.finitely-additive`
有限可加测度
layer 21 · 定义 · 测度的构造 · 实变函数+数学分析
[在星图里打开](../#n=def.finitely-additive)　·　[节点索引](../index.md)

特例 · [预测度](./def.premeasure.md)
进一步的特例 · [测度](./def.measure.md) · [Radon 测度](./def.radon-measure.md) · [完备测度](./def.complete-measure.md) · [乘积测度](./def.product-measure.md) · [欧氏空间的 Lebesgue 测度](./def.lebesgue-measure-euclidean.md)

设 $\mathcal M$ 为 $X$ 上的非空集合环或代数，$\mu:\mathcal M\to[0,+\infty]$。若 $\mu(\emptyset)=0$，且对任意不交的 $A,B\in\mathcal M$ 有

$$\mu(A\cup B)=\mu(A)+\mu(B),$$

则称 $\mu$ 为有限可加测度。由归纳可得有限个两两不交集合的相应公式。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.finitely-additive.2.md)

refs: Halmos, Measure Theory, §9

## 说明
在 $\mathbb N$ 的幂集上给有限集赋值零、无限集赋值正无穷，得到有限可加的例子。各单点的测度都是零，全集却有无穷测度，故不满足可数可加性。

引用：`def.finitely-additive`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
