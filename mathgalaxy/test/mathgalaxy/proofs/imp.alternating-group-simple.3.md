# 三循环生成与正规子群分析
`imp.alternating-group-simple` · 推出 · strong 边 · 根 `../`

`prop.three-cycles` 三循环生成交错群 + `prop.permutation-sign` 置换符号的乘法性与换位奇偶性 + `prop.permutation-cycles` 循环分解、阶与共轭 + `prop.simple-solvable` 可解单群恰为素数阶循环群 + `def.simple-group` 单群 + `def.normal-subgroup` 正规子群 → `thm.alternating-group-simple` 交错群的单性

**非平凡循环全是换位。** 由于 $\sigma$ 为偶置换，可取其中两项 $(1\,2)(3\,4)$，任取另一个点 $5$。仍用同样的 $\tau,\rho$。此时 $3$ 依次经过 $4,3,4,5$，故 $\rho\ne e$。$\rho$ 固定 $1,2$，而原不动点中只有 $5$ 可能被移动，故又减少了移动的点数。

所以 $N$ 含三循环，必为整个 $A_n$。又 $(1\,2\,3)$ 与 $(1\,2\,4)$ 两种复合在 $1$ 上分别给出 $3,4$，故 $A_n$ 不交换。由可解单群判据，它不可解。
