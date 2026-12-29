# 将形式余极限在原范畴中取值
`imp.ind-reflective` · 推出 · strong 边 · 根 `../`

`def.ind-object` Ind-对象 + `prop.ind-composition` Ind-对象态射的复合 + `def.reflective-subcategory` 反射子范畴 + `def.limit` 极限/余极限 + `def.adjoint` 伴随函子 → `prop.ind-reflective` C 是 Ind(C) 的反射子范畴

**反射函子与伴随。** 令 $F(Y)=L_Y$。对 $\varphi:Y\to Z$，由上述双射，存在唯一的 $F(\varphi):L_Y\to L_Z$ 满足 $i(F(\varphi))\circ\eta_Y=\eta_Z\circ\varphi$。恒等态射满足 $\varphi=1_Y$ 时的等式。若 $\psi:Z\to W$，则
$$i(F(\psi)F(\varphi))\eta_Y=i(F(\psi))\eta_Z\varphi=\eta_W\psi\varphi.$$
由唯一性，$F(1_Y)=1_{L_Y}$ 且 $F(\psi\varphi)=F(\psi)F(\varphi)$，故 $F$ 是函子。

> 续见 proofs/imp.ind-reflective.5.md
