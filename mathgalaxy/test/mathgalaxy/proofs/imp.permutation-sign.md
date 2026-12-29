# 对差的乘积交换两个位置
`imp.permutation-sign` · 推出 · strong 边 · 根 `../`

`prop.permutation-cycles` 循环分解、阶与共轭 + `def.alternating-group` 符号与交错群 → `prop.permutation-sign` 置换符号的乘法性与换位奇偶性

$n=0,1$ 时只有恒等置换，符号定义中的空积为 $1$。以下设 $n\ge2$。对两两不同的实数定义 $D(x_1,\ldots,x_n)=\prod_{i<j}(x_j-x_i)$。交换相邻两项时，它们自己的差变号。其余因子或者不变，或者两两对调，故 $D$ 整体变号。

若 $i<j$，先用 $j-i$ 次相邻交换把第 $i$ 项移至第 $j$ 位，再用 $j-i-1$ 次把原来第 $j$ 项移回第 $i$ 位。中间各项回到原位，交换总数为奇数，故任意换位都让 $D$ 变号。

> 续见 proofs/imp.permutation-sign.2.md
