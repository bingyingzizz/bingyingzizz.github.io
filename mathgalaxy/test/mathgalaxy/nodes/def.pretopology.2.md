# 预拓扑　`def.pretopology`　·　续页（第 2 页）
[在星图里打开](../#n=def.pretopology)　·　第 1 页 [nodes/def.pretopology.md](./def.pretopology.md)

## 陈述（续）
范畴 $\mathcal{C}$ 上的**预拓扑**是对每个 $X$ 指定一族**覆盖族** $\operatorname{Cov}(X)$（每个元素是一族态射 $(X_{i} \to X)_{i \in I}$），满足：

1. **同构是覆盖**：任何同构 $X' \to X$ 都在 $\operatorname{Cov}(X)$ 中；
2. **拉回稳定**：若 $(X_{i} \to X)_{i \in I} \in \operatorname{Cov}(X)$，则对任意 $f : Y \to X$，下列各拉回存在且组成覆盖族，

$$\bigl(\, X_{i} \times_{X} Y \to Y \,\bigr)_{i \in I} \in \operatorname{Cov}(Y)$$

3. **传递**：若 $(X_{i} \to X)_{i \in I} \in \operatorname{Cov}(X)$ 且对每个 $i$ 有 $(X_{ij} \to X_{i})_{j \in J_{i}} \in \operatorname{Cov}(X_{i})$，则 $(X_{ij} \to X)_{i \in I, j \in J_{i}} \in \operatorname{Cov}(X)$。

> 续见 [nodes/def.pretopology.3.md](./def.pretopology.3.md)
