# 序数上的超限归纳　`thm.ordinal-induction`　·　续页（第 2 页）
[在星图里打开](../#n=thm.ordinal-induction)　·　第 1 页 [nodes/thm.ordinal-induction.md](./thm.ordinal-induction.md)

## 陈述（续）
设 $P(\alpha)$ 是用公式表述的关于序数 $\alpha$ 的性质，允许带固定集合参数。

1. 若对每个序数 $\alpha$，只要所有 $\beta<\alpha$ 都满足 $P$，就有 $P(\alpha)$，则每个序数都满足 $P$。
2. 若下面三条成立，则每个序数都满足 $P$：
   - $P(0)$ 成立；
   - 对每个序数 $\alpha$，由 $P(\alpha)$ 可推出 $P(\alpha+1)$；
   - 对每个极限序数 $\lambda$，若所有 $\alpha<\lambda$ 都满足 $P$，则 $P(\lambda)$ 成立。

固定序数 $\kappa$ 时，若只对不超过 $\kappa$ 的序数验证上述条件，则不超过 $\kappa$ 的序数都满足 $P$。

> 续见 [nodes/thm.ordinal-induction.3.md](./thm.ordinal-induction.3.md)
