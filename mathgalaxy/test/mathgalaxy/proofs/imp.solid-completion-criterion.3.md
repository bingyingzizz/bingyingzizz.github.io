# 从核的导出比较构造反射函子并刻画导出本质像
`imp.solid-completion-criterion` · 推出 · strong 边 · 根 `../`

`prop.exact-to-triangle` 正合列给出导出三角 + `lem.yoneda` 米田引理 + `def.mapping-cone` 映射锥 + `def.generator` 生成元集 + `def.projective-object` 投射 / 内射对象 + `def.finitely-presented-abelian` 阿贝尔范畴中的有限可表示对象 + `def.adjoint` 伴随函子 + `prop.adjunction-triangles` 单位、余单位与三角等式 + `def.quasi-iso` 拟同构 + `def.homotopy` 同伦 → `lem.solid-completion-criterion` 完备化判据

两个普通 Hom 都保极限，故 $\mathcal B$ 对极限特别是核封闭。对 $M\in\mathcal B$，由生成元给出的满态射 $\bigoplus_i X_i\to M$ 经 $\bigoplus_i F(X_i)\to M$ 分解，后者也满。对其核再做一次，便将 $M$ 表成上述余核。故每个 $M\in\mathcal B$ 都是局部的，即除零次的比较外还有
$$\operatorname{Ext}^r_{\mathcal A}(F(X),M)=\operatorname{Ext}^r_{\mathcal A}(X,M)=0\quad(r>0).$$
这里用的是 $X$ 在 $\mathcal A$ 中投射，未假

> 续见 proofs/imp.solid-completion-criterion.4.md
