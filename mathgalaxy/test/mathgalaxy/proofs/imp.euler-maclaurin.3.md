# Euler–Maclaurin 公式：逐区间分部积分再望远镜
`imp.euler-maclaurin` · 推出 · strong 边 · 根 `../`

`prop.bernoulli-identities` Bernoulli 数的生成函数与多项式恒等式 + `prop.integration-by-parts` 分部积分 + `prop.integral-linear` 积分的线性与区间可加 + `prop.integrable-examples` 哪些函数可积 → `thm.euler-maclaurin` 欧拉–麦克劳林公式

$$I_j=\frac{B_{j+1}}{(j+1)!}\bigl(f^{(j)}(b)-f^{(j)}(a)\bigr)-I_{j+1}.$$
$j=2r-1$ 时记 $c_r:=\frac{B_{2r}}{(2r)!}\bigl(f^{(2r-1)}(b)-f^{(2r-1)}(a)\bigr)$，得 $I_{2r-1}=c_r-I_{2r}$；$j=2r$（$r\ge1$）时 $B_{2r+1}=0$，得 $I_{2r}=-I_{2r+1}$。所以 $I_{2r-1}=c_r+I_{2r+1}$（$r<m$）。依次代入：
$$I_1=\sum_{r=1}^{m-1}c_r+I_{2m-1}=\sum_{r=1}^{m}c_r-I_{2m}.$$
$f\in C^{2m}$ 保证每一步所需的 $f^{(j)}$ 连续可微。代回第二步，得公式，余项 $R_m=-I_{2m}=-\int_a^b\frac{P_{2m}}{(2m)!}f^{(2m)}\,dx$。
**$m=1$ 检验**：$f=x^2$、$[0,2]$：左端 $0+1+4=5$；右端 $\frac83+2+\frac1{12}(4-0)=5$

> 续见 proofs/imp.euler-maclaurin.4.md
