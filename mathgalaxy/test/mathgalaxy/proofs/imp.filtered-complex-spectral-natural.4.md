# 在代表元公式中逐页作用链映射
`imp.filtered-complex-spectral-natural` · 推出 · strong 边 · 根 `../`

`thm.filtered-complex-spectral` 过滤复形给出谱序列 + `prop.filtered-complex-exact-couple` 过滤复形给出正合偶 + `prop.induced-cohomology-filtration` 上同调的诱导过滤 + `def.spectral-sequence-morphism` 谱序列的态射 + `prop.spectral-sequence-comparison` 谱序列比较定理 → `prop.filtered-complex-spectral-natural` 过滤复形谱序列的自然性

**收敛靶。** 由 `prop.induced-cohomology-filtration`，$H^n(f)$ 保持诱导过滤。闭链 $x\in F^pK^n$ 在 $E_\infty^{p,q}$ 中的类对应 $[x]$ 在 $\operatorname{Gr}^pH^n(K)$ 中的类，而 $f_\infty$ 与 $\operatorname{Gr}^pH^n(f)$ 都把它送到 $fx$ 的类，故二者一致。

**拟同构判据。** 若某个 $f_r$ 在所有位置都是同构，由 `prop.spectral-sequence-comparison`，每个 $H^n(f)$ 都是同构，即 $f$ 是拟同构。
