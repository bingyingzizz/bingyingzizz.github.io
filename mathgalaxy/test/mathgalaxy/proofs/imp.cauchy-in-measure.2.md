# 取快速 Cauchy 子列，坏集的尾并测度趋于零
`imp.cauchy-in-measure` · 推出 · strong 边 · 根 `../`

`def.cauchy-in-measure` 依测度 Cauchy + `def.convergence-in-measure` 依测度收敛 + `def.ae-convergence` 几乎处处收敛 + `prop.measurable-closure` 可测函数的封闭性 + `prop.measure-basic` 测度的基本性质 + `thm.cauchy-criterion` Cauchy 收敛准则 → `thm.cauchy-in-measure` 依测度 Cauchy ⟹ 收敛

**④ 极限。** $N:=\bigcap_kF_k$ 满足 $\mu(N)\le\inf_k2^{1-k}=0$。对 $x\notin N$，存在 $k$ 使 $x\notin F_k$，由 ③，$(g_j(x))_j$ 是 Cauchy 列。由实数列的 Cauchy 准则，它收敛，复值时分别考虑实部与虚部。令 $f=\lim g_j$ 于 $N^c=\bigcup_kF_k^c$，$f=0$ 于 $N$；$f$ 可测（先把子列各项在可测集 $N$ 上改成零，所得可测函数列处处收敛，再用 `prop.measurable-closure`），且 $g_j\to f$ a.e.

> 续见 proofs/imp.cauchy-in-measure.3.md
