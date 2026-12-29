# 取公分母后把分子相加
`imp.derived-category-additive` · 推出 · strong 边 · 根 `../`

`def.derived-category` 导出范畴 + `prop.derived-roof` 导出范畴的屋顶表示 + `prop.k-calculus-fractions` K(A) 允许分式演算 + `prop.calculus-of-fractions` 分式演算下的局部化 + `prop.homotopy-ideal` 零伦态射理想 + `def.additive-functor` 加法函子 + `def.complex-shift` 复形的平移 → `prop.derived-category-additive` 导出范畴的加法结构

**良定义。** 设 $(s;f,g)$ 与 $(s';f',g')$ 都表示同一对态射。把分母换成更细的 $sa$ 时，分子换成 $fa,ga$，而 $(f+g)a=fa+ga$，故所定的和不变。取两个分母的公共细化后，可设 $s=s'$，此时 $Q(f)=Q(f')$ 且 $Q(g)=Q(g')$。由 `prop.calculus-of-fractions` 中分式相等的条件，存在拟同构 $r_1,r_2$ 使 $fr_1=f'r_1$、$gr_2=g'r_2$。再取 $r_1,r_2$ 的公共细化 $r$，便有 $(f+g)r=(f'+g')r$，所以 $Q(f+g)=Q(f'+g')$。

> 续见 proofs/imp.derived-category-additive.3.md
