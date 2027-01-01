# 半有限测度　`def.semifinite-measure`
半有限测度
layer 21 · 定义 · 测度的构造 · 实变函数+数学分析
[在星图里打开](../#n=def.semifinite-measure)　·　[节点索引](../index.md)

特例 · [σ-有限测度](./def.sigma-finite-measure.md)
进一步的特例 · [有限测度](./def.finite-measure.md)

设 $(X,\mathcal M,\mu)$ 是测度空间。若每个测度无穷的可测集都含有测度为正且有限的可测子集，即

$$\forall E\in\mathcal M:\quad \mu(E)=\infty\implies\exists F\in\mathcal M,\ F\subseteq E,\ 0<\mu(F)<\infty,$$

则称 $\mu$ 为**半有限测度**。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.semifinite-measure.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.semifinite-measure.3.md)

refs: G. B. Folland, Real Analysis, 2nd ed. (1999), §1.3, p. 25

## 说明
在单点集的幂集上给全集赋值正无穷，得到的测度不是半有限的，因为全集的真子集只有空集。

由一般的测度可以构造 `def.semifinite-part`，用它判定半有限性的方法见 `prop.semifinite-part`。

引用：`def.semifinite-measure`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
