# 奇异同调群　`def.singular-homology`　·　续页（第 2 页）
[在星图里打开](../#n=def.singular-homology)　·　第 1 页 [nodes/def.singular-homology.md](./def.singular-homology.md)

## 陈述（续）
设 $X$ 是任意拓扑空间。一个**奇异 $p$-单纯形**是任意连续映射

$$\sigma : \Delta^{p} \longrightarrow X,$$

**不要求**单射、不要求是嵌入、可以自交、可以把整个 $\Delta^{p}$ 压成一点。全体奇异 $p$-单纯形为基的自由阿贝尔群记 $S_{p}(X)$（**奇异链群**）。边缘算子由面映射给出：

$$\partial_{p}\sigma := \sum_{i=0}^{p} (-1)^{i}\,\sigma \circ d_{i},$$

在 $p=0$ 时另取 $\partial_0=0$。由于 $\partial_{p}\partial_{p+1}=0$，可以定义 $X$ 的**$p$ 维奇异同调群**为商群

$$H_{p}(X) := \ker\partial_{p}\, \big/\, \operatorname{im}\partial_{p+1}.$$

边界平方为零及连续映射如何诱导同调同态，见 `prop.singular-chain-functor`。同伦映射的作用见 `thm.homotopy-invariance`。

> 续见 [nodes/def.singular-homology.3.md](./def.singular-homology.3.md)
