# 分别固定并运算的两个变量，逐次推广封闭性
`imp.monotone-generated-criterion` · 推出 · strong 边 · 根 `../`

`thm.ring-monotone-sigma` 环 → σ-环 的判据 + `prop.set-class-properties` σ-代数的封闭性与判据 + `prop.generated-classes-minimal` 生成的集合族的最小性 + `def.monotone-class` 单调类 → `thm.monotone-class` 单调类定理

记 $\mathfrak m=\mathfrak m(\mathcal E)$。由 `prop.set-class-properties`，$\sigma$-代数是 $\sigma$-环，再由 `thm.ring-monotone-sigma`，它是单调类。因此 $\mathcal M(\mathcal E)$ 是含 $\mathcal E$ 的单调类，由最小性 $\mathfrak m\subseteq\mathcal M(\mathcal E)$。

**必要性。** 若二者相等，则 $\mathfrak m$ 是含 $\mathcal E$ 的 $\sigma$-代数，对取补和二元并封闭，右边两个条件成立。

**充分性。** 设右边两个条件成立。

> 续见 proofs/imp.monotone-generated-criterion.2.md
