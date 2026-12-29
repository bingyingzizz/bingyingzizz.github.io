# 逐位选取连续截面，按系数求出核
`imp.solid-padic-evaluation` · 推出 · strong 边 · 根 `../`

`def.formal-power-series` 形式幂级数 + `prop.product-continuity` 积拓扑的坐标判据 + `prop.exact-sequence-topo-ab` 紧提升条件与凝聚态正合性 + `prop.p-adic-series-convergence` p 进级数收敛判据 + `prop.p-adic-integer-ball` p 进整数的单位闭球刻画 + `thm.p-adic-completion` p 进完备化的域结构及绝对值延拓 + `thm.p-adic-digit-expansion` p 进展开的存在唯一性 + `cor.p-adic-residue-quotients` p 进整数环的有限商环 + `thm.solid-abelian` 固态群构成阿贝尔子范畴 → `prop.solid-padic-evaluation` 在素数处求值的幂级数短正合列

**核与拓扑。** 记 $g_{-1}=0$，则 $((T-p)g)_k=g_{k-1}-pg_k$。每个坐标都连续，故乘 $T-p$ 连续。由于 $R$ 无 $p$ 挠，依次比较系数知它是单射。求值到第 $k$ 项的部分和等于 $-p^{k+1}g_k$，故极限为零。反之，若 $f(p)=0$，令
$$g_k=-p^{-k-1}\sum_{n=0}^k f_np^n.$$
有限和是相应尾和的相反数，故属于 

> 续见 proofs/imp.solid-padic-evaluation.5.md
