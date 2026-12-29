# 固定精度下各尾坏集的交包含于未收敛到指定极限的点集，用上连续性取 $n_k$
`imp.egorov` · 推出 · strong 边 · 根 `../`

`def.ae-convergence` 几乎处处收敛 + `def.almost-uniform-convergence` 近一致收敛 + `prop.measure-basic` 测度的基本性质 + `prop.measurable-closure` 可测函数的封闭性 → `thm.egorov` Егоров 定理

设 $f_n$、$f$ 可测，$f_n \to f$ a.e.，$\mu(X)<\infty$。取 $N\in\mathcal{M}$、$\mu(N)=0$，使 $f_n\to f$ 于 $N^c$。

**① 坏集。** 对 $k\ge1$、$n\ge1$ 令
$$E_n(k) = \bigcup_{m\ge n}\{x : |f_m(x)-f(x)|\ge k^{-1}\}\in\mathcal{M}.$$
对固定 $k$，$E_n(k)$ 随 $n$ 递减。

**② 交集只含于不收敛集。** 若 $x\in\bigcap_nE_n(k)$，则有无穷多个 $m$ 使 $|f_m(x)-f(x)|\ge k^{-1}$，故 $f_n(x)\not\to f(x)$，$x\in N$。所以 $\bigcap_nE_n(k)\subseteq N$（一般不等于，只需要包含）。

**③ 上连续性。** $\mu(X)<\infty$，递减列的测度趋于交集的测度：$\mu(E_n(k))\to\mu(\bigcap_nE_n(k))\le\mu(N)=0$。

> 续见 proofs/imp.egorov.2.md
