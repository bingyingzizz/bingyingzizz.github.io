# 反转伴随双射的箭头
`imp.adjunction-opposite` · 推出 · strong 边 · 根 `../`

`def.adjoint` 伴随函子 + `def.adjunction-unit` 单位与余单位 → `prop.adjunction-opposite` 伴随的对偶

设 $F\dashv G$，伴随双射为 $\Phi$。对 $Y\in\mathcal D$ 与 $X\in\mathcal C$，由反范畴的定义得
$$\operatorname{Hom}_{\mathcal C^{\mathrm{op}}}\bigl(G^{\mathrm{op}}(Y),X\bigr)=\operatorname{Hom}_{\mathcal C}\bigl(X,G(Y)\bigr)\xrightarrow{\ \Phi_{X,Y}^{-1}\ }\operatorname{Hom}_{\mathcal D}\bigl(F(X),Y\bigr)=\operatorname{Hom}_{\mathcal D^{\mathrm{op}}}\bigl(Y,F^{\mathrm{op}}(X)\bigr).$$
$\Phi^{-1}$ 对 $X$ 反变、对 $Y$ 协变地自然。换到反范畴后，它对 $Y$ 反变、对 $X$ 协变地自然，所以给出 $G^{\mathrm{op}}\dashv F^{\mathrm{op}}$。

反过来，若 $G^{\mathrm{op}}\dashv F^{\mathrm{op}}$，把已证的结论用于这对函子。因为对一个范畴取两次反范畴就回到它自身，得到 $F\dashv G$。

> 续见 proofs/imp.adjunction-opposite.2.md
