# 从一致 Cauchy 列构造有界连续极限
`imp.cb-real-complete` · 推出 · strong 边 · 根 `../`

`def.norm` 范数 + `thm.triangle` 三角不等式 + `prop.abs-properties` 绝对值的运算性质 + `def.complete` 完备 + `prop.uniform-cauchy-criterion` 实值函数列的一致 Cauchy 准则 + `prop.uniform-sup-criterion` 一致收敛与一致 Cauchy 的上确界判据 + `thm.uniform-limit-continuous` 一致收敛保连续 + `def.compact` 紧 + `lem.archimedean` Archimedes 性质 + `def.continuous-map` 连续映射 → `prop.cb-real-complete` 有界连续实值函数空间的完备性

逐点相加和数乘保持有界性，也保持连续性。事实上在每个点附近，同时把两个函数的变化控制在 $\varepsilon/2$ 以内即可使和的变化小于 $\varepsilon$；乘以常数 $c$ 时用 $\varepsilon/(1+|c|)$ 即可。逐点的向量空间运算律来自实数。上确界有限，等于零当且仅当各点函数值都为零。由绝对值的乘法性可把常数的绝对值提出上确界，逐点应用三角不等式再取上确界即得范数的三角不

> 续见 proofs/imp.cb-real-complete.2.md
