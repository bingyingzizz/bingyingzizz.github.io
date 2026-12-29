# imp.adic-gluing · implication · draft translation

**Descent.** For the cover $U=\bigcup_{i=1}^n U_i$, order the nonempty subsets of its index set by inclusion. Write $U_I=\bigcap_{i\in I}U_i$ and $L_I=L_{U_I}$. The descent functor for the finite cover is
$$F:\mathcal C_U\longrightarrow\varprojlim_I\mathcal C_{U_I},\qquad M\longmapsto(L_I M)_I.$$
This is a limit of infinity categories, retaining all compatible homotopies. For a compatible family $(M_I)$, view its terms as a diagram in $\mathcal C_U$ using the fully faithful right adjoints. The arrows come from the localization units and $L_JM_I\simeq M_J$ for $I\subseteq J$. Put $G((M_I))=\varprojlim_I M_I$. Termwise adjunction followed by the limit of mapping spaces gives $F\dashv G$.

> continued in proofs/imp.adic-gluing.en.6.md
