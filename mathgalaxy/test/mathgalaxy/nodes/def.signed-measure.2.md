# 符号测度　`def.signed-measure`　·　续页（第 2 页）
[在星图里打开](../#n=def.signed-measure)　·　第 1 页 [nodes/def.signed-measure.md](./def.signed-measure.md)

## 陈述（续）
设 $(X, \mathcal{M})$ 是可测空间。$\nu : \mathcal{M} \to [-\infty, +\infty]$ 是**符号测度**，当且仅当

- $\nu(\emptyset) = 0$；
- $\nu$ **至多取到 $\pm \infty$ 中的一个**（不能同时取到 $\infty$ 与 $-\infty$）；
- 对两两不交的 $\{E_j\} \subseteq \mathcal{M}$：

$$\nu( \bigsqcup_j E_j ) = \sum_j \nu(E_j),$$
其中右边的级数**绝对收敛**（在 $|\nu(\bigsqcup_j E_j)| < \infty$ 时）。

若所有可测集上的值均有限，称为**有限符号测度**。若 $X$ 可由可数个满足 $|\nu(E_j)|<\infty$ 的可测集 $E_j$ 覆盖，称为 **$\sigma$-有限符号测度**。与全变差的关系见 `prop.signed-finiteness`。

> 续见 [nodes/def.signed-measure.3.md](./def.signed-measure.3.md)
