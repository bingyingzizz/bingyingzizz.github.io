# 把每个可测集沿承载奇异部分的零集切开
`imp.lebesgue-decomposition-restriction` · 推出 · strong 边 · 根 `../`

`def.lebesgue-decomposition` Lebesgue 分解 + `def.mutually-singular` 相互奇异 + `def.absolute-continuity` 绝对连续 + `def.positive-negative-null` 正集 / 负集 / 零集 → `prop.lebesgue-decomposition-restriction` Lebesgue 分解的限制公式与唯一性

**取 $T$。** 由相互奇异的定义，有可测划分 $X=S\sqcup T$，使 $S$ 是 $\lambda$ 的零集，且 $\mu(T)=0$。这个 $T$ 满足要求。

**限制公式。** 任取满足要求的 $T$ 和可测集 $A$。因为 $\mu(A\cap T)=0$，绝对连续性给出 $\rho(A\cap T)=0$。又 $\lambda(A\setminus T)=0$。于是
$$\nu(A\cap T)=\lambda(A\cap T)=\lambda(A\cap T)+\lambda(A\setminus T)=\lambda(A),$$
$$\nu(A\setminus T)=\rho(A\setminus T)=\rho(A\cap T)+\rho(A\setminus T)=\rho(A).$$

> 续见 proofs/imp.lebesgue-decomposition-restriction.2.md
