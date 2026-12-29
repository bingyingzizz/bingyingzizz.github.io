# 把每个可测集沿承载奇异部分的零集切开
`imp.lebesgue-decomposition-restriction` · 推出 · strong 边 · 根 `../`

`def.lebesgue-decomposition` Lebesgue 分解 + `def.mutually-singular` 相互奇异 + `def.absolute-continuity` 绝对连续 + `def.positive-negative-null` 正集 / 负集 / 零集 → `prop.lebesgue-decomposition-restriction` Lebesgue 分解的限制公式与唯一性

**唯一性。** 设 $\nu=\lambda'+\rho'$ 是另一个分解，$T'$ 是为它取的集合。令 $U=T\cup T'$，则 $\mu(U)=0$，且 $\lambda,\lambda'$ 在 $X\setminus U$ 的每个可测子集上都为零。对两个分解都用 $U$ 写限制公式，得 $\lambda(A)=\nu(A\cap U)=\lambda'(A)$ 和 $\rho(A)=\nu(A\setminus U)=\rho'(A)$。
