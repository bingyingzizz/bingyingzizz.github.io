# imp.ind-reflective · implication · reviewed translation

For any $X\in\mathcal C$, the index category of the target is $\mathbf 1$, so a morphism $Y\to iX$ is exactly an element of $\varprojlim_{j}\operatorname{Hom}_{\mathcal C}(Y_j,X)$, that is, a cocone with vertex $X$, written $(g_j)$. By the composition formula, $i(v)\circ\eta_Y=(v\lambda_j)_j$. By the universal property of colimits in `def.limit`, there is exactly one $v:L_Y\to X$ with $v\lambda_j=g_j$ (for all $j$). Therefore
$$\operatorname{Hom}_{\mathcal C}(L_Y,X)\longrightarrow\operatorname{Hom}_{\operatorname{Ind}(\mathcal C)}(Y,iX),\qquad v\longmapsto i(v)\circ\eta_Y$$
is a bijection.

> continued in proofs/imp.ind-reflective.en.5.md
