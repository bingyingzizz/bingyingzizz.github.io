# 逐项使用投射模，再取复形的长正合列
`imp.group-cohomology-long-exact` · 推出 · strong 边 · 根 `../`

`prop.group-cohom-compute` 用标准消解计算群上同调 + `prop.bar-resolution-exact` 标准消解的正合性 + `def.projective-object` 投射 / 内射对象 + `thm.long-exact` 长正合列 → `thm.group-cohomology-long-exact` 群上同调长正合列

由 `prop.bar-resolution-exact`，$B_n$ 是投射 $R[G]$-模，所以 $\operatorname{Hom}_{R[G]}(B_n,-)$ 保持短正合列：左正合由核的泛性质，满射性由投射性。这里用 $B_\bullet$ 表示标准消解，不将其与系数列中的中间模 $B$ 混淆。系数同态的后复合与消解微分的预复合交换，因此有上链复形的短正合列
$$0\to C^\bullet(G,A)\to C^\bullet(G,B)\to C^\bullet(G,C)\to0.$$
由 `thm.long-exact` 得到自然长正合列。按 `prop.group-cohom-compute` 识别每个上同调群，零次就是不变量；连接映射可由一次提升再取微分构造，所得类与提升无关，正是题设的连接同态。
