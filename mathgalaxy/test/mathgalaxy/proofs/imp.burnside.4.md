# 先处理单个向量，再用有限直和同时匹配多个向量
`imp.burnside` · 推出 · strong 边 · 根 `../`

`thm.semisimple-characterizations` 半单表示的等价刻画 + `prop.endomorphisms-finite-power-matrix` 有限直和的自同态环是矩阵环 + `prop.unital-representation-module` 含幺表示与左模的对应 → `thm.burnside-surjectivity` 半单表示的双中心化子定理

**第三步（满射）。** $V$ 有限维，取它在 $F$ 上的基 $v_1,\ldots,v_n$。由第二步取 $a$ 匹配这些值。$f$ 与 $\Phi(a)$ 都是 $F$-线性的（$F$ 中数乘含于 $A'$），在基上一致，故 $f=\Phi(a)$。$\blacksquare$

> 结论：对有限维半单含幺 $A$-模 $V$，作用映射 $A\to\operatorname{End}_{A'}(V)$ 是满射，其中 $A'=\operatorname{End}_A(V)$。
