# 从一致 Cauchy 列构造有界连续极限
`imp.cb-real-complete` · 推出 · strong 边 · 根 `../`

`def.norm` 范数 + `thm.triangle` 三角不等式 + `prop.abs-properties` 绝对值的运算性质 + `def.complete` 完备 + `prop.uniform-cauchy-criterion` 实值函数列的一致 Cauchy 准则 + `prop.uniform-sup-criterion` 一致收敛与一致 Cauchy 的上确界判据 + `thm.uniform-limit-continuous` 一致收敛保连续 + `def.compact` 紧 + `lem.archimedean` Archimedes 性质 + `def.continuous-map` 连续映射 → `prop.cb-real-complete` 有界连续实值函数空间的完备性

设 $(g_n)$ 是 $C_b(X)$ 中关于 $\|\cdot\|_\infty$ 的 Cauchy 列。它是一致 Cauchy 列，由 `prop.uniform-cauchy-criterion` 存在实值函数 $g$ 使 $g_n$ 一致收敛到 $g$。取 $N$ 使对所有 $x$ 都有 $|g_N(x)-g(x)|<1$。由 `thm.uniform-limit-continuous` 知 $g$ 连续；又 $|g|\le|g_N|+1$，故 $g$ 有界。由上述有界性与连续性可知 $g\in C_b(X)$，再由 `prop.uniform-sup-criterion` 得 $\|g_n-g\|_\infty\to0$。若 $X$ 非空且紧，由阿基米德性质

> 续见 proofs/imp.cb-real-complete.4.md
