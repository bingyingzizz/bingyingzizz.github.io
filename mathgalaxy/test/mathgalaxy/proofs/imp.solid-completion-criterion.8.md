# 从核的导出比较构造反射函子并刻画导出本质像
`imp.solid-completion-criterion` · 推出 · strong 边 · 根 `../`

`prop.exact-to-triangle` 正合列给出导出三角 + `lem.yoneda` 米田引理 + `def.mapping-cone` 映射锥 + `def.generator` 生成元集 + `def.projective-object` 投射 / 内射对象 + `def.finitely-presented-abelian` 阿贝尔范畴中的有限可表示对象 + `def.adjoint` 伴随函子 + `prop.adjunction-triangles` 单位、余单位与三角等式 + `def.quasi-iso` 拟同构 + `def.homotopy` 同伦 → `lem.solid-completion-criterion` 完备化判据

**从上同调到局部性。** 两个范畴都有小族紧投射生成元，因而等价于其生成元全子范畴上的加性反变阿贝尔群值函子范畴。事实上限制 Yoneda 函子正合且保直和，在生成元上由 Yoneda 引理给出全忠实性，再用上述直和表示推广到所有对象；反过来，每个加性函子都有可表函子直和的余核表示。因此乘积和直和正合，导出范畴中的乘积和直和可逐项计算。

> 续见 proofs/imp.solid-completion-criterion.9.md
