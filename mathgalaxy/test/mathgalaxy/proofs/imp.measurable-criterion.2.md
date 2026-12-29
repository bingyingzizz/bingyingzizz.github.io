# 取原像的复合与生成族
`imp.measurable-criterion` · 推出 · strong 边 · 根 `../`

`def.measurable-function` 可测函数 + `def.sigma-algebra` σ-代数 + `def.generated-sigma` 生成的 σ-代数 → `prop.measurable-criterion` 可测性的两条判定准则

由假设 $\mathcal{E} \subseteq \mathcal{C}$，取生成的 $\sigma$代数得 $\mathcal{N} = \mathcal{M}(\mathcal{E}) \subseteq \mathcal{C}$，即一切 $E \in \mathcal{N}$ 的原像都可测 ✓。
- **$(\implies)$** 按可测的定义即得 ✓。
同一论证可用于任何「生成它的族」：对 Borel 结构只需检验开集或闭集；若有可数基，只需检验该基的元素，因为开集都是它们的至多可数并；$\mathbb{R}$ 上只需 $(-\infty, a]$ 这类射线 ✓。∎
