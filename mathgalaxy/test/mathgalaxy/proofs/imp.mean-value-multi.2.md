# 一维 MVT + 链式法则 $\implies$ 多元中值定理
`imp.mean-value-multi` · 推出 · strong 边 · 根 `../`

`thm.mvt` Lagrange 中值定理 + `thm.chain-rule-multi` 多元链式法则 + `thm.cauchy-schwarz` Cauchy–Schwarz 不等式 + `def.bounded-operator` 有界线性算子 → `thm.mean-value-multi` 多元中值定理

**向量值情形。** 记 $v=f(a+h)-f(a)$。若 $v=0$，所求不等式显然。否则令 $u=v/\|v\|$，对实值函数 $x\mapsto\langle u,f(x)\rangle$ 使用上面的等式，再用 Cauchy–Schwarz 不等式与算子范数的定义，得 $\|v\|=\langle u,Df(a+\theta h)h\rangle\le\|Df(a+\theta h)\|\|h\|$。取线段上导数范数的上界即可。不需要导数连续或可积。

> 在 `thm.inverse-function` 与 `thm.inverse-function-banach` 的证明中，归一化后用中值不等式估计 $\Phi(x)=x-f(x)$。对它的值作平移不改变压缩常数。
