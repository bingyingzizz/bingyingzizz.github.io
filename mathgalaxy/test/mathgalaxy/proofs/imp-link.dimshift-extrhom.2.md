# 拼接投射消解，同时计算 Ext 与 Tor 的维数转移
`imp-link.dimshift-extrhom` · 推出 · strong 边 · 根 `../`

`thm.ext-balanced` 扩展群的双边算法 + `def.tor` 挠积 + `thm.mod-enough-projectives` 足够多投射对象 + `def.syzygy` 合冲 → `prop.dimension-shift` 维数转移

$Q_{n+1}\otimes A\to Q_n\otimes A\to Q_{n-1}\otimes A$ 算出，得 $\operatorname{Tor}_{n+1}^R(M,A)\cong\operatorname{Tor}_n^R(K,A)$。这里用右模作为反环上的左模，Ext 的下标取反环；不需要 Tor 对第一变量的长正合列。以 $\Omega^0 M=M$ 为起点，逐次取投射模满射到 $\Omega^i M$，以其核为 $\Omega^{i+1}M$。对这些短正合列逐次应用第一式即得迭代公式。
