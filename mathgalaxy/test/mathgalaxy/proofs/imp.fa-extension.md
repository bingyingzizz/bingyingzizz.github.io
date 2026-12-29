# 以逼近列的像的极限定义延拓
`imp.fa-extension` · 推出 · strong 边 · 根 `../`

`def.complete` 完备 + `def.dense-subset` 拓扑稠密性 + `ax.choice` 选择公理 + `def.bounded-operator` 有界线性算子 + `thm.linear-continuous-bounded` 连续 ⟺ 有界 + `prop.operator-norm` 算子范数与最小有界常数 + `def.metric-cauchy-sequence` 度量 Cauchy 列 → `thm.bounded-extension` 有界算子的延拓

**定义延拓。** 对 $x\in E$，由稠密性和选择公理取 $g_n\in G$ 使 $\|g_n-x\|<1/n$。由 `prop.operator-norm`，
$$\|u(g_n)-u(g_m)\|\le\|u\|\,\|g_n-g_m\|\le\|u\|(1/n+1/m).$$
因此 $(u(g_n))$ 是 Cauchy 列，由 $F$ 完备可令 $\tilde u(x)=\lim_{n\to\infty}u(g_n)$。对任意另一列 $g_n'\in G$ 趋于 $x$，也有
$$\|u(g_n)-u(g_n')\|\le\|u\|\bigl(\|g_n-x\|+\|x-g_n'\|\bigr)\to0.$$
所以任意逼近列都给出同一个值，特别在 $G$ 上可取常值列。

> 续见 proofs/imp.fa-extension.2.md
