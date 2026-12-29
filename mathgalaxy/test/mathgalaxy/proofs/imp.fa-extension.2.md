# 以逼近列的像的极限定义延拓
`imp.fa-extension` · 推出 · strong 边 · 根 `../`

`def.complete` 完备 + `def.dense-subset` 拓扑稠密性 + `ax.choice` 选择公理 + `def.bounded-operator` 有界线性算子 + `thm.linear-continuous-bounded` 连续 ⟺ 有界 + `prop.operator-norm` 算子范数与最小有界常数 + `def.metric-cauchy-sequence` 度量 Cauchy 列 → `thm.bounded-extension` 有界算子的延拓

**线性与保范。** 若 $g_n\to x,h_n\to y$，则 $\alpha g_n+\beta h_n\to\alpha x+\beta y$，把 $u(\alpha g_n+\beta h_n)=\alpha u(g_n)+\beta u(h_n)$ 两端取极限即得线性。由 $\|u(g_n)\|\le\|u\|\|g_n\|$ 得 $\|\tilde u(x)\|\le\|u\|\|x\|$，故 $\|\tilde u\|\le\|u\|$。将 $\tilde u$ 限制到 $G$ 的闭单位球上，得反向不等式。

**唯一性。** 若 $v$ 是另一有界线性延拓，由 `thm.linear-continuous-bounded`，$v$ 连续，故 $v(x)=\lim_n v(g_n)=\lim_n u(g_n)=\tilde u(x)$。

> 定义域只需是赋范空间，完备性用于保证像的 Cauchy 列在值域中有极限。
