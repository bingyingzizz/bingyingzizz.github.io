# 函子　`def.functor`　·　说明
根 `../`

- **遗忘函子** $\mathbf{Top} \to \mathbf{Set}$：$(X, \tau) \mapsto X$，连续映射当作普通映射，丢掉的是拓扑。同理，$\mathbf{Ab} \to \mathbf{Set}$ 丢掉加法。
- **含入函子** $\mathbf{Grp} \to \mathbf{Mon}$：把群看作幺半群，群同态保持不变。
- $\mathbf{Set} \to \mathbf{Top}$ 有两个常见的例子：$X \mapsto (X, \mathcal{P}(X))$（离散拓扑）与 $X \mapsto (X, \{ \emptyset, X \})$（密着拓扑，也称平凡拓扑）。两者在态射上都保留原映射，因为从离散空间出发的映射与到密着空间的映射总是连续的。
- **自由构造** $\mathbf{Set} \to \mathbf{Ab}$：$X \mapsto \bigoplus_X \mathbb{Z}$；$\mathbf{Set} \to \mathbf{Grp}$：$X \mapsto F(X)$，其中 $F(X)$ 为集合 $X$ 上的自由群。集合映射把生成元送到相应生成元，再由自由群的泛性质唯一延拓为群同态。
- **交换化** $\mathbf{Grp} \to \mathbf{Ab}$：$G \mapsto G / [G, G]$。群同态把换位子送到换位子，因而诱导商群之间的同态。
- **群化** $\mathbf{Mon} \to \mathbf{Grp}$：

> 续见 notes/def.functor.3.md
