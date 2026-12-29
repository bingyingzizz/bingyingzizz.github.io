# 内射对象的判据　`prop.injective-criterion`　·　续页（第 2 页）
[在星图里打开](../#n=prop.injective-criterion)　·　第 1 页 [nodes/prop.injective-criterion.md](./prop.injective-criterion.md)

## 陈述（续）
设 $\mathcal{A}$ 是阿贝尔范畴，$I \in \mathcal{A}$。下列等价：

1. $I$ 是**内射对象**；
2. 每个单态射 $I \rightarrowtail M$ 都有**收缩** $M \to I$；
3. 反变函子 $\operatorname{Hom}_{\mathcal{A}}(-, I)$ 从 $\mathcal A^{\mathrm{op}}$ 到 $\mathbf{Ab}$ 正合。它是加法函子，由 `prop.exact-functor-short-exact`，这等价于把每条短正合列反向送到短正合列；
4. 每个短正合列 $0 \to I \to M \to M'' \to 0$ 都**分裂**。

进一步：若 $0 \to M' \to M \to M'' \to 0$ 正合且 $M'$ 内射，则

$M$ **内射** $\iff M^{\prime\prime}$ **内射**

> 续见 [nodes/prop.injective-criterion.3.md](./prop.injective-criterion.3.md)
