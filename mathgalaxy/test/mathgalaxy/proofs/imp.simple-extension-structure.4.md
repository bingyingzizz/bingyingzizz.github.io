# 由求值同态的核区分超越元与代数元
`imp.simple-extension-structure` · 推出 · strong 边 · 根 `../`

`prop.generated-field-iterated` 多个元素生成域的逐步构造 + `prop.fraction-field-universal` 分式域的构造与泛性质 + `prop.poly-quotient-field-iff-irreducible` 不可约与商环成域 + `prop.algebraic-minimal-polynomial` 代数元的极小多项式与求值核 + `prop.quotient-ring-universal` 商环的泛性质 → `thm.simple-extension-structure` 单扩张的结构定理

**代数情形。** 由代数元的求值核判据，$m$ 不可约且 $\ker\operatorname{ev}=(m)$。由 `prop.poly-quotient-field-iff-irreducible`，$F[x]/(m)$ 是域；由商环泛性质，$\operatorname{ev}$ 诱导同态 $\overline{\operatorname{ev}}:F[x]/(m)\to K$；因 $\ker\operatorname{ev}=(m)$，诱导同态的核只有零陪集，

> 续见 proofs/imp.simple-extension-structure.5.md
