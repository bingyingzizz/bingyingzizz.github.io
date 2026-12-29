# 先处理单个向量，再用有限直和同时匹配多个向量
`imp.burnside` · 推出 · strong 边 · 根 `../`

`thm.semisimple-characterizations` 半单表示的等价刻画 + `prop.endomorphisms-finite-power-matrix` 有限直和的自同态环是矩阵环 + `prop.unital-representation-module` 含幺表示与左模的对应 → `thm.burnside-surjectivity` 半单表示的双中心化子定理

令 $A'=\operatorname{End}_A(V)$、$A''=\operatorname{End}_{A'}(V)$，$\Phi(a)(v)=av$。

若 $V=0$，作用算子与双中心化子中都只有零映射。以下设 $V\ne0$。对每个 $T\in A'$ 与 $v\in V$，$T(av)=aT(v)$，故 $\Phi(a)$ 的确与 $T$ 交换。由含幺表示与左模的对应和半单表示的补空间判据，每个子模都有补子模。有限直和 $V^n$ 仍是不可约表示的直和，故同样适用。

> 续见 proofs/imp.burnside.2.md
