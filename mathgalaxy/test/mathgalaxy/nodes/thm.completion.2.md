# 测度完备化定理　`thm.completion`　·　续页（第 2 页）
[在星图里打开](../#n=thm.completion)　·　第 1 页 [nodes/thm.completion.md](./thm.completion.md)

## 陈述（续）
设 $(X, \mathcal{M}, \mu )$ 是测度空间。令

$$\mathcal{N} = \{ N \in \mathcal{M} : \mu(N) = 0 \}$$

$$\bar{\mathcal{M}} = \{ E \cup F : E \in \mathcal{M},\ F \subseteq N,\ N \in \mathcal{N} \}$$

则
1. $\bar{\mathcal{M}}$ 是一个 $\sigma$代数，且 $\mathcal{M} \subseteq \bar{\mathcal{M}}$；
2. 令 $\bar{\mu}(E \cup F) := \mu(E)$，它是 $\bar{\mathcal{M}}$ 上良定义的测度；
3. $(X, \bar{\mathcal{M}}, \bar{\mu})$ 是**完备**测度空间，称为 $(X, \mathcal{M}, \mu )$ 的**完备化**；
4. $\bar{\mu}$ 是 $\mu$ 在 $\bar{\mathcal{M}}$ 上唯一的测度扩张。若完备测度空间 $(X,\mathcal M',\mu')$ 扩张 $(X, \mathcal{M}, \mu )$，即 $\mathcal M\subseteq\mathcal M'$ 且 $\mu'|_{\mathcal M}=\mu$，则 $\bar{\mathcal M}\subseteq\mathcal M'$ 且 $\mu'|_{\bar{\mathcal M}}=\bar\mu$。

> 续见 [nodes/thm.completion.3.md](./thm.completion.3.md)
