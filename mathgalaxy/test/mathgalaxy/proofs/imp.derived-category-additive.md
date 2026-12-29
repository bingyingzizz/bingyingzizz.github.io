# 取公分母后把分子相加
`imp.derived-category-additive` · 推出 · strong 边 · 根 `../`

`def.derived-category` 导出范畴 + `prop.derived-roof` 导出范畴的屋顶表示 + `prop.k-calculus-fractions` K(A) 允许分式演算 + `prop.calculus-of-fractions` 分式演算下的局部化 + `prop.homotopy-ideal` 零伦态射理想 + `def.additive-functor` 加法函子 + `def.complex-shift` 复形的平移 → `prop.derived-category-additive` 导出范畴的加法结构

必要时先扩大宇宙，使 `prop.calculus-of-fractions` 适用于 $\mathbf K(\mathcal A)$。由 `prop.homotopy-ideal`，$\mathbf K(\mathcal A)$ 是加法范畴。

**公分母。** 由 `prop.derived-roof`，写 $\varphi=Q(f_1)Q(s_1)^{-1}$、$\psi=Q(g_2)Q(s_2)^{-1}$，其中 $s_i:X_i\to K$ 是拟同构。由 `prop.k-calculus-fractions` 的 Ore 条件，存在拟同构 $a:X\to X_1$ 与态射 $b:X\to X_2$ 使 $s_1a=s_2b$。记 $s=s_1a$，它是拟同构。于是 $\varphi=Q(f_1a)Q(s)^{-1}$，$\psi=Q(g_2b)Q(s)^{-1}$。对任意有限个态射重复这一步，也有公分母。

> 续见 proofs/imp.derived-category-additive.2.md
