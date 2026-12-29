# imp.representable-preserves-limits · implication · draft translation

given by $g \mapsto (\pi_i \circ g)_i$. It is bijective by the universal property in `def.limit`, since every cone with vertex $X$ factors uniquely through $\varprojlim D$. On the other hand, in the category of sets (see `def.category-of-sets`), the limit in $\mathbf{Set}$ of the diagram $h^{X} \circ D : I \to \mathbf{Set}$ (where $h^{X} = \operatorname{Hom}(X, -)$) consists of compatible families of elements, so

$$\varprojlim(h^{X} \circ D) = \Bigl\{ (f_i)_i \in \prod_i \operatorname{Hom}(X, D(i)) : D(u) \circ f_i = f_j \Bigr\} = \operatorname{Cone}(X, D).$$

> continued in proofs/imp.representable-preserves-limits.en.3.md
