# 从核的导出比较构造反射函子并刻画导出本质像
`imp.solid-completion-criterion` · 推出 · strong 边 · 根 `../`

`prop.exact-to-triangle` 正合列给出导出三角 + `lem.yoneda` 米田引理 + `def.mapping-cone` 映射锥 + `def.generator` 生成元集 + `def.projective-object` 投射 / 内射对象 + `def.finitely-presented-abelian` 阿贝尔范畴中的有限可表示对象 + `def.adjoint` 伴随函子 + `prop.adjunction-triangles` 单位、余单位与三角等式 + `def.quasi-iso` 拟同构 + `def.homotopy` 同伦 → `lem.solid-completion-criterion` 完备化判据

**对象与表示。** 取 $Y\to0$ 可知任意 $F(X)$ 的直和 $Y$ 都是局部的，特别地属于 $\mathcal B$。若 $Y\to Z$ 是两个这种直和间的任意映射，假设说明其核局部。将核、像和余核组成的两个短正合列用 `prop.exact-to-triangle` 化为三角，先得像局部，再得余核局部。

> 续见 proofs/imp.solid-completion-criterion.3.md
