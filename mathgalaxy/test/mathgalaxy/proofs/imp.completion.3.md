# 补入可测零集的子集，逐项验证测度公理
`imp.completion` · 推出 · strong 边 · 根 `../`

`def.null-set` 零集 + `prop.measure-basic` 测度的基本性质 → `thm.completion` 测度完备化定理

**⑤ 唯一性与最小性。** 设 $\nu$ 是 $\bar{\mathcal M}$ 上扩张 $\mu$ 的测度，$F\subseteq N$ 且 $N\in\mathcal N$。由 $E\subseteq E\cup F\subseteq E\cup N$ 得 $\mu(E)\le\nu(E\cup F)\le\mu(E)+\mu(N)=\mu(E)$，故 $\nu=\bar\mu$。

设 $(X,\mathcal M',\mu')$ 是扩张原空间的完备测度空间。因为 $\mu'(N)=\mu(N)=0$，由完备性 $F\in\mathcal M'$，从而 $E\cup F\in\mathcal M'$。这说明 $\bar{\mathcal M}\subseteq\mathcal M'$。将 $\mu'$ 限制到 $\bar{\mathcal M}$ 仍扩张 $\mu$，由刚证的唯一性它等于 $\bar\mu$。∎
