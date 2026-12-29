# 稀疏区间的球平均与取样平均比较
`imp.shrinking-without-volume-bound` · 推出 · strong 边 · 根 `../`

`def.lebesgue-set` Lebesgue 集 + `def.shrinks-nicely` 可缩族 + `def.locally-integrable` 局部可积 + `prop.measure-basic` 测度的基本性质 + `prop.lebesgue-euclidean-boxes` Lebesgue 测度的方盒刻画与构造 + `thm.geometric-series` 几何级数 → `ex.shrinking-without-volume-bound` 相对体积退化时微分可失效

各 $I_k$ 是开区间，$I_k\subset B(0,r_k)$ 且长度为 $r_k^2/8$，故 $f$ 为 Borel 可测的有界函数，局部可积，且 $f(0)=0$。取 $r_{k+1}<r\le r_k$，指标 $j<k$ 时 $I_j$ 的左端点为 $r_j/2\ge r_k$，所以球 $(-r,r)$ 与这些区间不交。由测度次可加性及几何级数，

$$\frac{1}{2r}\int_{-r}^r |f(y)-f(0)|\,dy\le\frac{1}{2r}\sum_{j\ge k}\frac{r_j^2}{8}=\frac{r_k^2}{12r}<\frac{r_k}{6}\longrightarrow0.$$ 

> 续见 proofs/imp.shrinking-without-volume-bound.2.md
