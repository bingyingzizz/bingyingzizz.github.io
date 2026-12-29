# 稠密逼近传递有界正合性
`imp.k-bounded-completion` · 推出 · strong 边 · 根 `../`

`prop.banach-ab-completion` 半范数阿贝尔群的分离完备化 + `def.k-bounded-exact` K-有界正合 + `def.bounded-seminormed-ab-hom` 半范数阿贝尔群的有界同态 → `lem.k-bounded-completion` K-有界正合在完备化下不变

先取零半范数子群之商；有界微分下降，商范数等于原半范数，且商映射满，故定义中的量词与不等式等价。由 `prop.banach-ab-completion`，商群保范稠密地嵌入完备化，微分有唯一保持原范数界的延拓，仍记 $d$。相邻延拓之复合与零映射在稠密子群上一致，故仍为零。令 $C_n,C_{n-1}$ 分别为相邻微分的任意有限非负界。正向：给 $s\in\widehat M^n$ 与 $\varepsilon>0$，取 $t\in M^n$ 使 $\|s-t\|\le\varepsilon/(2(1+KC_n))$，再取 $s'\in M^{n-1}$ 使 $\|t-d^{n-1}s'\|\le K\|d^nt\|+\varepsilon/2$。三角不等式给出

$$\|s-d^{n-1}s'\|\le K\|d^ns\|+(1+KC_n)\|s-t\|+\varepsilon/2\le K\|d^ns\|+\varepsilon.$$

> 续见 proofs/imp.k-bounded-completion.2.md
