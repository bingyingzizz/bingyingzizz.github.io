# 散度定理　`thm.divergence-theorem`　·　续页（第 2 页）
[在星图里打开](../#n=thm.divergence-theorem)　·　第 1 页 [nodes/thm.divergence-theorem.md](./thm.divergence-theorem.md)

## 陈述（续）
**在做什么**：散度在整块流形上积起来，等于流量从边界漏出去的通量。这是 Gauss 公式在任意维数、任意黎曼流形上的样子，也是「散度 = 源密度」这句口号的正式版本。

设 $(M,g)$ 是紧致、定向、带边的 $n$ 维黎曼流形，$n\ge1$；$\partial M$ 取诱导定向与诱导度量，$\mathrm{d}V$ 是 $M$ 的体积形式，$\mathrm{d}A$ 是 $\partial M$ 的体积形式，$N$ 是沿 $\partial M$ 指向**外**的单位法向量，$X$ 是 $M$ 上的光滑向量场。

则

$$\int_{M}(\operatorname{div}X)\,\mathrm{d}V = \int_{\partial M}\langle X,N\rangle\,\mathrm{d}A .$$

$\partial M = \emptyset$ 时右边为零，等式退化成「无边界则总散度为零」。

> 续见 [nodes/thm.divergence-theorem.3.md](./thm.divergence-theorem.3.md)
