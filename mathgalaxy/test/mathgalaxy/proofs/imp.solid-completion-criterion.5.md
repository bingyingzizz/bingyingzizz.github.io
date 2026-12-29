# 从核的导出比较构造反射函子并刻画导出本质像
`imp.solid-completion-criterion` · 推出 · strong 边 · 根 `../`

`prop.exact-to-triangle` 正合列给出导出三角 + `lem.yoneda` 米田引理 + `def.mapping-cone` 映射锥 + `def.generator` 生成元集 + `def.projective-object` 投射 / 内射对象 + `def.finitely-presented-abelian` 阿贝尔范畴中的有限可表示对象 + `def.adjoint` 伴随函子 + `prop.adjunction-triangles` 单位、余单位与三角等式 + `def.quasi-iso` 拟同构 + `def.homotopy` 同伦 → `lem.solid-completion-criterion` 完备化判据

对 $\mathcal B$ 中的任意映射，其核和两端均局部，重复两次三角论证得余核局部。扩张封闭也由三角得到。上述表示取直和仍是余核表示，故对直和及一切余极限封闭。于是 $\mathcal B$ 是阿贝尔范畴，$j$ 正合。由 $\operatorname{Hom}_{\mathcal B}(F(X),-) = \operatorname{Hom}_{\mathcal A}(X,j-)$ 得紧投射性，而上述满态射说明生成性。

> 续见 proofs/imp.solid-completion-criterion.6.md
