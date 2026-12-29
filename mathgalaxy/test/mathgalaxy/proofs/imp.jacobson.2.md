# 用有限多个单模检测正则模的元素
`imp.jacobson` · 推出 · strong 边 · 根 `../`

`prop.jacobson-maximal` Jacobson 根的左右极大理想刻画 + `prop.annihilator-two-sided` 零化子是双边理想 + `prop.semisimple-subquotient` 半单表示的子与商 + `prop.unital-representation-module` 含幺表示与左模的对应 + `thm.semisimple-iff-direct-sum-of-simples` 半单模等价于单子模的直和 + `def.jacobson-radical` Jacobson 根 + `def.semisimple-algebra` 半单代数 → `thm.jacobson-criterion` Jacobson 根判定半单

反过来设 $J(A)=0$。由 Jacobson 根的极大理想刻画，全部极大左理想的交为零。从 $A$ 开始，只要已选理想的交还含非零向量 $x$，就能再选一个不含 $x$ 的极大左理想。每次交的维数严格下降，故有限步后得到交为零的 $L_1,\ldots,L_s$。

> 续见 proofs/imp.jacobson.3.md
