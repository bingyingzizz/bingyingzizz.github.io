# σ-代数　`def.sigma-algebra`　·　续页（第 2 页）
[在星图里打开](../#n=def.sigma-algebra)　·　第 1 页 [nodes/def.sigma-algebra.md](./def.sigma-algebra.md)

## 陈述（续）
设 $X$ 是集合，$\mathfrak{A} \subseteq \mathcal{P}(X)$。$\mathfrak{A}$ 是 $X$ 上的一个 **$\sigma$-代数**，当且仅当它同时满足三条：

1. **含全集**：$X \in \mathfrak{A}$
2. **对补封闭**：$A \in \mathfrak{A} \implies A^c := X \setminus A \in \mathfrak{A}$
3. **对可数并封闭**：$A_1, A_2, \ldots \in \mathfrak{A} \implies \bigcup_{n=1}^{\infty} A_n \in \mathfrak{A}$

二元组 $(X, \mathfrak{A})$ 称为**可测空间**（measurable space），$\mathfrak{A}$ 的元素称为**可测集**（measurable set）。

> 续见 [nodes/def.sigma-algebra.3.md](./def.sigma-algebra.3.md)
