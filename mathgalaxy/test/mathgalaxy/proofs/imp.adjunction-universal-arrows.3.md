# 由泛箭头的唯一分解定义函子
`imp.adjunction-universal-arrows` · 推出 · strong 边 · 根 `../`

`def.universal-arrow` 泛箭头 + `prop.adjunction-triangles` 单位、余单位与三角等式 + `prop.adjunction-opposite` 伴随的对偶 + `def.adjoint` 伴随函子 + `def.adjunction-unit` 单位与余单位 → `prop.adjunction-universal-arrows` 泛箭头与伴随

令 $\Phi_{X,Y}(u)=G(u)\eta_X$。泛性质说明它是从 $\operatorname{Hom}_{\mathcal D}(F(X),Y)$ 到 $\operatorname{Hom}_{\mathcal C}(X,G(Y))$ 的双射。对 $a:X'\to X$ 与 $b:Y\to Y'$，
$$\Phi_{X',Y'}\bigl(b\,u\,F(a)\bigr)=G(b)G(u)G(F(a))\,\eta_{X'}=G(b)G(u)\,\eta_X\,a=G(b)\,\Phi_{X,Y}(u)\,a,$$
所以双射对两个变量都自然，$F\dashv G$。又 $\Phi(1_{F(X)})=\eta_X$，故单位就是 $\eta$。

> 续见 proofs/imp.adjunction-universal-arrows.4.md
