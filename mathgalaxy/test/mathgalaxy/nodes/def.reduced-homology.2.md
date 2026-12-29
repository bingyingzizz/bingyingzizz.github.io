# 约化同调　`def.reduced-homology`　·　续页（第 2 页）
[在星图里打开](../#n=def.reduced-homology)　·　第 1 页 [nodes/def.reduced-homology.md](./def.reduced-homology.md)

## 陈述（续）
设 $X$ 是任意拓扑空间（**不必非空**：$X = \emptyset$ 时各 $S_{n} = 0$，增广映射是 $0 \to \mathbb{Z}$，在非负次数，下面公式仍给出 $\tilde H_{p}(\emptyset) = 0$）。定义**增广映射**（即「把每个点都算作 $1$」）

$$\varepsilon : S_{0}(X) \longrightarrow \mathbb{Z},\qquad \varepsilon\left(\sum_{x} n_{x}\, x\right) := \sum_{x} n_{x}.$$

由于 $\partial_{1}\sigma = \sigma \circ d_{0} - \sigma \circ d_{1}$ 的两个系数一正一负，有 $\varepsilon \circ \partial_{1} = 0$，于是可以把它接在 $0$-链后面，得到**增广链复形**

$$S_{1}(X) \xrightarrow{\ \partial\ } S_{0}(X) \xrightarrow{\ \varepsilon\ } \mathbb{Z} \to 0$$

（左边继续接 $S_{2}, S_{3}, \ldots$）。这里取这个延长后复形在非负次数的同调作为**约化同调**：

> 续见 [nodes/def.reduced-homology.3.md](./def.reduced-homology.3.md)
