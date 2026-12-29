# 在求值核中取首一生成元
`imp.algebraic-minimal-polynomial` · 推出 · strong 边 · 根 `../`

`prop.monic-ideal-generator` 多项式理想的唯一首一生成元 + `def.algebraic-element` 代数元与超越元 + `prop.field-domain` 域是整环 + `prop.polynomial-ring-domain` 域上多项式环的整环性质与乘积次数 → `prop.algebraic-minimal-polynomial` 代数元的极小多项式与求值核

非零常数不可能取零值。若 $m_\alpha=gh$ 且两个因子均非常数，则 $g(\alpha)h(\alpha)=0$。域中没有零因子，故至少一个因子在 $\alpha$ 处取零值。由乘积次数公式，$\deg m_\alpha=\deg g+\deg h$。两个因子的次数都为正，故它们都是比 $m_\alpha$ 次数更低的非零多项式。将取零值的那个因子除以其首项系数，就得到求值核中次数更小的首一多项式，矛盾。

> $F[x]$ 中在 $\alpha$ 处取零值的多项式恰为 $m_\alpha$ 的倍数，而 $m_\alpha$ 唯一且不可约。
