# imp.localization-functor-exact-filtered · implication (derived) · draft translation

Write $L=\varprojlim_i D_i$ and fix an object $X$ of the localization. By the colimit formula for fractions, the indexing category $J_X^{\mathrm{op}}$ depends only on $X$ and is filtered. Denote the localization's morphism sets by $H(X,Y)$. Then
$$\begin{aligned}
H(X,QL)&\cong\varinjlim_{w:X'\to X}\operatorname{Hom}(X',L)\\
&\cong\varinjlim_w\varprojlim_i\operatorname{Hom}(X',D_i)\\
&\cong\varprojlim_i\varinjlim_w\operatorname{Hom}(X',D_i)\\
&\cong\varprojlim_i H(X,QD_i).
\end{aligned}$$
The second step uses preservation of limits by a representable functor, and the third uses preservation of finite limits in sets by filtered colimits. Composition send

> continued in proofs/imp.localization-functor-exact-filtered.en.3.md
