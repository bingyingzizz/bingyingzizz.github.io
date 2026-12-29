# 在 $\alpha+1$ 上作归纳，再按序数的三类分步
`imp.ordinal-induction` · 推出 · strong 边 · 根 `../`

`thm.wellorder-induction` 良序集上的超限归纳 + `lem.ordinal-elements` 序数的元素与传递子集 + `prop.ordinal-successor-limit` 序数的后继、上确界与分类 + `ax.sep` 分离公理模式 → `thm.ordinal-induction` 序数上的超限归纳

**第 2 条。** 验证第 1 条的条件。设所有 $\beta<\alpha$ 都满足 $P$。由 `prop.ordinal-successor-limit`，$\alpha$ 恰属于三类之一。若 $\alpha=0$，用第一步。若 $\alpha=\beta+1$，则 $\beta<\alpha$，故 $P(\beta)$ 成立，由后继步得 $P(\alpha)$。若 $\alpha$ 是极限序数，用极限步。三种情形都得到 $P(\alpha)$。

**不超过 $\kappa$ 的情形。** 令 $Q(\alpha)$ 表示“若 $\alpha\le\kappa$，则 $P(\alpha)$”。当 $\alpha\le\kappa$ 时，所有 $\beta<\alpha$ 也满足 $\beta\le\kappa$。因此只要对不超过 $\kappa$ 的序数验证了 $P$ 的条件，$Q$ 就对所有序数满足同样的条件，由前两条得到结论。∎
