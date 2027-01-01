# 振幅判据 + 一致连续 $\implies$ 可积性三例
`imp.integrable-examples` · 推出 · strong 边 · 根 `../`

`thm.riemann-criterion` 可积的振幅判据 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 + `lem.archimedean` Archimedes 性质 + `prop.archimedean-ordered-field-rational-density` 阿基米德有序域中有理数稠密 → `prop.integrable-examples` 哪些函数可积

**② 单调 $\implies$ 可积。** 设 $f$ 递增。取等距分割 $x_i = a + i\,(b - a)/n$，则第 $i$ 段上 $M_i = f(x_i)$、$m_i = f(x_{i-1})$，振幅和

$$U - L = \sum_{i=1}^{n} \bigl( f(x_i) - f(x_{i-1}) \bigr)\frac{b - a}{n} = \bigl( f(b) - f(a) \bigr)\frac{b - a}{n} \xrightarrow{\;n \to \infty\;} 0$$

若为递减函数，振幅改为左端值减右端值，仍然裂项相消。

> 续见 proofs/imp.integrable-examples.3.md
