# 用交错子式泛函证明无关性
`imp.exterior-power-finite-free-basis` · 推出 · strong 边 · 根 `../`

`def.exterior-power-module` 交换环上模的外幂 + `prop.exterior-module-universal-and-operations` 模外幂的泛性质与运算 + `def.module-hom` 模同态 + `def.free-module` 自由模 + `prop.permutation-sign` 置换符号的乘法性与换位奇偶性 → `thm.exterior-power-finite-free-basis` 有限自由模外幂的基

为证无关性，写 $v_j=\sum_i a_{ij}e_i$。对递增的 $k$ 指标集 $I=\{i_1<\cdots<i_k\}$，设 $S_k$ 为 $\{1,\ldots,k\}$ 的置换全体，定义
$$D_I(v_1,\ldots,v_k)=\sum_{\sigma\in S_k}\operatorname{sgn}(\sigma)\prod_{r=1}^k a_{i_r,\sigma(r)}.$$
因 $R$ 交换，它对各列是 $R$-多重线性的。若两列相同，把每个置换与它和这两个列标号的对换的复合配对：两项的乘积相等而符号相反，且这个对合没有不动点。所以 $D_I$ 在任意特征下都是交错的，包括特征 $2$（没有除以 $2$）。

> 续见 proofs/imp.exterior-power-finite-free-basis.3.md
