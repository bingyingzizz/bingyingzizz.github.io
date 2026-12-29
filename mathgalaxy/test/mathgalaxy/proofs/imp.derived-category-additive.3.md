# 取公分母后把分子相加
`imp.derived-category-additive` · 推出 · strong 边 · 根 `../`

`def.derived-category` 导出范畴 + `prop.derived-roof` 导出范畴的屋顶表示 + `prop.k-calculus-fractions` K(A) 允许分式演算 + `prop.calculus-of-fractions` 分式演算下的局部化 + `prop.homotopy-ideal` 零伦态射理想 + `def.additive-functor` 加法函子 + `def.complex-shift` 复形的平移 → `prop.derived-category-additive` 导出范畴的加法结构

**群律与双线性。** 有限个态射有公分母，结合律、交换律、零元与负元都由 $\mathbf K(\mathcal A)$ 中的分子得到。设 $\varphi_i=Q(f_i)Q(s)^{-1}:QK\to QL$，$i=1,2$，并设 $\chi=Q(h)Q(t)^{-1}:QL\to QM$，其中 $t:Y\to L$ 是拟同构。先对 $f_1$ 与 $t$、再对 $f_2$ 的限制与 $t$ 用 Ore 条件，得到拟同构 $r$ 与态射 $e_1,e_2$ 使 $f_ir=te_i$。因此 $\chi\varphi_i=Q(he_i)Q(sr)^{-1}$，又由 $(f_1+f_2)r=t(e_1+e_2)$ 得
$$\chi(\varphi_1+\varphi_2)=Q\bigl(h(e_1+e_2)\bigr)Q(sr)^{-1}=\chi\varphi_1+\chi\varphi_2.$$
另一侧，设 

> 续见 proofs/imp.derived-category-additive.4.md
