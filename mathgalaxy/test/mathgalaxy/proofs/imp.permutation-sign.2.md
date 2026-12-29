# 对差的乘积交换两个位置
`imp.permutation-sign` · 推出 · strong 边 · 根 `../`

`prop.permutation-cycles` 循环分解、阶与共轭 + `def.alternating-group` 符号与交错群 → `prop.permutation-sign` 置换符号的乘法性与换位奇偶性

由不交循环分解及 $(a_1\,\ldots\,a_r)=(a_1\,a_r)\cdots(a_1\,a_2)$，每个置换都是换位之积。若 $\sigma=t_1\cdots t_k$，从 $(1,\ldots,n)$ 开始依次按 $t_1,\ldots,t_k$ 交换位置。第 $j$ 步后第 $i$ 个位置上的数是 $(t_1\cdots t_j)(i)$，因为交换位置相当于在右侧复合一个换位。最终得到 $(\sigma(1),\ldots,\sigma(n))$，$D$ 与初值之比正是定义中的符号，因而等于 $(-1)^k$。这同时证明奇偶性不依赖分解。把两个置换的分解接起来，换位个数相加，符号便相乘。

> 置换符号是群同态 $\operatorname{sgn}:S_n\to\{1,-1\}$。每个置换都能写成换位之积，允许空积。若 $\sigma$ 写成 $k$ 个换位之积，则 $\operatorname{sgn}(\sigma)=(-1)^k$，所以 $k$ 的奇偶性不依赖分解。
