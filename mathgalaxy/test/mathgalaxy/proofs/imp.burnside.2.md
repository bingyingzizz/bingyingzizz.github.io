# 先处理单个向量，再用有限直和同时匹配多个向量
`imp.burnside` · 推出 · strong 边 · 根 `../`

`thm.semisimple-characterizations` 半单表示的等价刻画 + `prop.endomorphisms-finite-power-matrix` 有限直和的自同态环是矩阵环 + `prop.unital-representation-module` 含幺表示与左模的对应 → `thm.burnside-surjectivity` 半单表示的双中心化子定理

**第一步（单向量）。** 固定 $v\in V$，令 $W=Av$（$A$ 含幺时含 $v$），取补 $U$。投影 $p:V\to W$ 是 $A$-线性的，故 $p\in A'$。对 $f\in A''$，$f(v)=f(pv)=p f(v)\in Av$，故存在 $a\in A$ 使 $av=f(v)$。

> 续见 proofs/imp.burnside.3.md
