# 将形式余极限在原范畴中取值
`imp.ind-reflective` · 推出 · strong 边 · 根 `../`

`def.ind-object` Ind-对象 + `prop.ind-composition` Ind-对象态射的复合 + `def.reflective-subcategory` 反射子范畴 + `def.limit` 极限/余极限 + `def.adjoint` 伴随函子 → `prop.ind-reflective` C 是 Ind(C) 的反射子范畴

对 $w:X\to X'$，有 $i(wv)\eta_Y=i(w)\circ i(v)\eta_Y$。对 $\varphi:Y\to Z$ 和 $v:L_Z\to X$，有 $i(vF(\varphi))\eta_Y=i(v)\eta_Z\circ\varphi$。所以双射对 $X$ 与 $Y$ 都自然，按 `def.adjoint`，$F$ 是 $i$ 的左伴随。按 `def.reflective-subcategory`，$\mathcal C$ 是 $\operatorname{Ind}(\mathcal C)$ 的反射子范畴。∎
