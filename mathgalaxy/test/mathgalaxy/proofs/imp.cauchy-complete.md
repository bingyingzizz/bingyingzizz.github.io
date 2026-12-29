# Cauchy 准则 $\implies$ $\mathbb{R}$ 完备
`imp.cauchy-complete` · 推出 · strong 边 · 根 `../`

`thm.cauchy-criterion` Cauchy 收敛准则 → `thm.real-complete-metric` ℝ 是完备度量空间

把 Cauchy 准则的结论**逐字**翻译成距离空间的语言：$\mathbb{R}$ 中的 Cauchy 列（即 $\forall \varepsilon > 0, \exists N, \forall m, n \ge N : d(x_m, x_n) < \varepsilon$）都收敛，这恰恰就是「$(\mathbb{R}, d)$ 完备」的定义。

故不需要新的论证。

∎

> 确界原理刻画序完备性，实数域上每个 Cauchy 列都收敛刻画通常度量的完备性。在任意阿基米德有序域中，以域内任意正数作误差界定义 Cauchy 性与收敛时，Cauchy 收敛准则等价于确界原理（`thm.completeness-equivalent`）。
