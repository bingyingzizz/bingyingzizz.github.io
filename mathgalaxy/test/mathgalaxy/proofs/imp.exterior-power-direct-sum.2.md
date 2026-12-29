# 构造互逆映射
`imp.exterior-power-direct-sum` · 推出 · strong 边 · 根 `../`

`prop.exterior-module-universal-and-operations` 模外幂的泛性质与运算 + `def.exterior-power-module` 交换环上模的外幂 + `def.tensor-module` 张量积 + `prop.module-tensor-universal` 张量积对双线性映射万有 + `prop.permutation-sign` 置换符号的乘法性与换位奇偶性 → `thm.exterior-power-direct-sum` 直和的外幂分解

反向地，对子集 $T\subseteq\{1,\ldots,n\}$，按递增顺序记 $x_T$ 为 $x_i$（$i\in T$）的外积，$y_{T'}$ 为其余下标的 $y_i$ 的外积，$\varepsilon_T$ 为把 $T$ 排到前面的置换的符号。定义
$$\beta(z_1,\ldots,z_n)=\sum_T\varepsilon_T\,x_T\otimes y_{T'}.$$
它是多线性的。它也是交错的：若相邻的 $z_p=z_{p+1}$，则同时含或同时不含这两个下标的项为零；恰含其一的项按交换 $p,p+1$ 配对，两项张量相同而符号相反。在相邻两处同时代入两个向量之和，展开可知交换相邻变元变号。故任意两个变元相等时，都可移到相邻位置得

> 续见 proofs/imp.exterior-power-direct-sum.3.md
