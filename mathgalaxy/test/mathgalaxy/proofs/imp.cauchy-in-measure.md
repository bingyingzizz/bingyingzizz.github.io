# 取快速 Cauchy 子列，坏集的尾并测度趋于零
`imp.cauchy-in-measure` · 推出 · strong 边 · 根 `../`

`def.cauchy-in-measure` 依测度 Cauchy + `def.convergence-in-measure` 依测度收敛 + `def.ae-convergence` 几乎处处收敛 + `prop.measurable-closure` 可测函数的封闭性 + `prop.measure-basic` 测度的基本性质 + `thm.cauchy-criterion` Cauchy 收敛准则 → `thm.cauchy-in-measure` 依测度 Cauchy ⟹ 收敛

**① 子列。** 对每个 $j$ 取 $n_j$（严格递增）使 $\mu(\{|f_n-f_m|\ge2^{-j}\})\le2^{-j}$ 对一切 $n,m\ge n_j$。记 $g_j=f_{n_j}$，$E_j=\{|g_{j+1}-g_j|\ge2^{-j}\}$，则 $\mu(E_j)\le2^{-j}$。

**② 尾并。** 令 $F_k=\bigcup_{j\ge k}E_j$，$\mu(F_k)\le2^{1-k}$。

**③ 一致 Cauchy。** 若 $x\notin F_k$，则对 $i>j\ge k$，
$$|g_i(x)-g_j(x)|\le\sum_{l=j}^{i-1}|g_{l+1}(x)-g_l(x)|<\sum_{l\ge j}2^{-l}=2^{1-j}.$$

> 续见 proofs/imp.cauchy-in-measure.2.md
