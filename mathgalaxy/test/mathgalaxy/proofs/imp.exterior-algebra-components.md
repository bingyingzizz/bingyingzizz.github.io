# 齐次理想与交错关系
`imp.exterior-algebra-components` · 推出 · strong 边 · 根 `../`

`def.exterior-algebra-module` 交换环上模的外代数 + `def.exterior-power-module` 交换环上模的外幂 + `prop.tensor-algebra-universal` 张量代数的万有性质 + `prop.quotient-ring-universal` 商环的泛性质 → `prop.exterior-algebra-components` 外代数的齐次分量与万有性质

记 $J_k$ 为第 $k$ 次张量幂中由任意两个相同因子的纯张量生成的子模。二次生成的双边理想 $I$ 的 $k$ 次部分 $I_k$ 是含相邻重复因子的纯张量的线性张成（$k<2$ 时为零），所以 $I_k\subseteq J_k$。在商代数中，取来自一次分量 $M$ 的像的元素 $u,v$。由定义，$u^2=v^2=(u+v)^2=0$，故 $(u+v)^2-u^2-v^2=uv+vu=0$，即 $uv=-vu$。对有两个相同因子的纯张量，逐次交换相邻一次因子，把重复因子移到相邻位置，其乘积为零；故 $J_k\subseteq I_k$。此论证亦适用于特征 $2$。每次商等于 $\Lambda_R^k M$，零次、一次分别为 $R,M$。同一交换规则使次数 $p,q$ 的

> 续见 proofs/imp.exterior-algebra-components.2.md
