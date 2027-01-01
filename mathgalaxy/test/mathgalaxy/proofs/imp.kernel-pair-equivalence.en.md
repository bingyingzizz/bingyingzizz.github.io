# imp.kernel-pair-equivalence · implication · draft translation

def.kernel-pair + def.effective-equivalence ⇒ prop.kernel-pair-equivalence

Checking equality of images on each set of generalized elements

Fix an arbitrary object $T$. By the universal property of `def.kernel-pair`, the map

$$\operatorname{Hom}(T,R)\longrightarrow\operatorname{Hom}(T,X)^2,\qquad u\longmapsto(p_1u,p_2u)$$

is injective, and its image consists exactly of the pairs satisfying $fa=fb$, with $a,b:T\to X$. This relation is reflexive ($fa=fa$), symmetric ($fa=fb$ implies $fb=fa$), and transitive ($fa=fb$ and $fb=fc$ imply $fa=fc$). By the definition of an internal equivalence relation via generalized elements in `def.effective-equivalence`, the conclusion holds.

[Chinese original](./imp.kernel-pair-equivalence.md)
