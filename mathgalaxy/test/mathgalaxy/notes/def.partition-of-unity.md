# 单位分解　`def.partition-of-unity`　·　说明
根 `../`

用单位分解拼合局部函数见 `prop.partition-weighted-sum`，局部有限开覆盖上单位分解的存在性判据见 `prop.normal-partition-unity`，任意开覆盖的判据见 `prop.paracompact-partition-unity`。

只要求权函数在开集外为零并不足够。例如 $X=\mathbb R$、$U=(0,1)$。令 $\rho(x)=x(1-x)$ 在 $U$ 外为零，这是连续权函数，在 $U$ 上取连续函数 $f(x)=1/x$。则 $\rho f$ 在 $U$ 上等于 $1-x$，在开集外补零后于 $0$ 不连续。原因是 $\operatorname{supp}\rho=[0,1]$，并不含于 $U$。
