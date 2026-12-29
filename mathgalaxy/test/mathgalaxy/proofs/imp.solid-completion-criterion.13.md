# 从核的导出比较构造反射函子并刻画导出本质像
`imp.solid-completion-criterion` · 推出 · strong 边 · 根 `../`

`prop.exact-to-triangle` 正合列给出导出三角 + `lem.yoneda` 米田引理 + `def.mapping-cone` 映射锥 + `def.generator` 生成元集 + `def.projective-object` 投射 / 内射对象 + `def.finitely-presented-abelian` 阿贝尔范畴中的有限可表示对象 + `def.adjoint` 伴随函子 + `prop.adjunction-triangles` 单位、余单位与三角等式 + `def.quasi-iso` 拟同构 + `def.homotopy` 同伦 → `lem.solid-completion-criterion` 完备化判据

因 $j$ 正合，逐项 $L$ 由伴随保持 $K$-投射性，故得到 $\mathbf L L\dashv D(j)$。记 $T=D(j)\mathbf L L$，单位为 $u_C:C\to TC$。固定任意局部复形 $E$，考察使
$$\operatorname{RHom}_{\mathcal A}(TC,E)\longrightarrow\operatorname{RHom}_{\mathcal A}(C,E)$$
为同构的 $C$。它们对三角、直和封闭，因 $T$ 正合且保直和。它们包含每个 $X$，因为 $u_X=\eta_X$。于是包含上述消解的每一层以及其并，后者是直和上恒等减移

> 续见 proofs/imp.solid-completion-criterion.14.md
