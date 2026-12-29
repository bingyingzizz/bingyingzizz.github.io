# 稀疏区间的球平均与取样平均比较
`imp.shrinking-without-volume-bound` · 推出 · strong 边 · 根 `../`

`def.lebesgue-set` Lebesgue 集 + `def.shrinks-nicely` 可缩族 + `def.locally-integrable` 局部可积 + `prop.measure-basic` 测度的基本性质 + `prop.lebesgue-euclidean-boxes` Lebesgue 测度的方盒刻画与构造 + `thm.geometric-series` 几何级数 → `ex.shrinking-without-volume-bound` 相对体积退化时微分可失效

这说明 $0$ 是 Lebesgue 点。另一方面，$E_r=I_{k+1}\subset B(0,r_{k+1})\subset B(0,r)$，其长度为 $r_{k+1}^2/8$，故 $0<m(E_r)/m(B(0,r))=r_{k+1}^2/(16r)<r_{k+1}/16$，比率趋于零，违反统一正下界。又 $f$ 在每个这样的 $E_r$ 上恒为 $1$，所以 $E_r$ 上的平均始终为 $1$，而 $f(0)=0$。
