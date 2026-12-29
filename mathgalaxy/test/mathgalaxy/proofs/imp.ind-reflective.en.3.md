# imp.ind-reflective · implication · draft translation

For any $X\in\mathcal C$, the target index category is $\mathbf 1$. Thus a morphism $Y\to iX$ is an element of $\varprojlim_{j}\operatorname{Hom}_{\mathcal C}(Y_j,X)$, namely a cocone $(g_j)$ with vertex $X$. By the composition formula, $i(v)\circ\eta_Y=(v\lambda_j)_j$. By the universal property of the colimit in `def.limit`, there is exactly one $v:L_Y\to X$ satisfying $v\lambda_j=g_j$ for every $j$. Consequently
$$\operatorname{Hom}_{\mathcal C}(L_Y,X)\longrightarrow\operatorname{Hom}_{\operatorname{Ind}(\mathcal C)}(Y,iX),\qquad v\longmapsto i(v)\circ\eta_Y$$
is a bijection.

> continued in proofs/imp.ind-reflective.en.4.md
