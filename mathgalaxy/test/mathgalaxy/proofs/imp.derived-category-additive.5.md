# 取公分母后把分子相加
`imp.derived-category-additive` · 推出 · strong 边 · 根 `../`

`def.derived-category` 导出范畴 + `prop.derived-roof` 导出范畴的屋顶表示 + `prop.k-calculus-fractions` K(A) 允许分式演算 + `prop.calculus-of-fractions` 分式演算下的局部化 + `prop.homotopy-ideal` 零伦态射理想 + `def.additive-functor` 加法函子 + `def.complex-shift` 复形的平移 → `prop.derived-category-additive` 导出范畴的加法结构

**加法范畴与唯一性。** 取 $s=1$ 得 $Q(f+g)=Q(f)+Q(g)$，按 `def.additive-functor`，$Q$ 保持态射加法。局部化不改变对象，零对象与二元双积由恒等态射、复合与加法的等式刻画，$Q$ 保持这些等式，故 $D(\mathcal A)$ 是加法范畴。若另有一种使复合双线性且 $Q$ 为加法函子的加法 $\oplus$，则
$$\varphi\oplus\psi=\bigl(Q(f)\oplus Q(g)\bigr)Q(s)^{-1}=Q(f+g)Q(s)^{-1}=\varphi+\psi.$$

> 续见 proofs/imp.derived-category-additive.6.md
