# imp.kernel-pair-equivalence · implication · draft translation

def.kernel-pair + def.effective-equivalence ⇒ prop.kernel-pair-equivalence

Checking equality of images on each set of generalized elements

Fix any object $T$. By the universal property in `def.kernel-pair`, the map

$$\operatorname{Hom}(T,R)\longrightarrow\operatorname{Hom}(T,X)^2,\qquad u\longmapsto(p_1u,p_2u)$$

is injective and its image consists precisely of the pairs satisfying $fa=fb$, where $a,b:T\to X$. This relation is reflexive ($fa=fa$), symmetric ($fa=fb$ implies $fb=fa$), and transitive ($fa=fb$ and $fb=fc$ imply $fa=fc$). The result follows from the definition of internal equivalence relation in terms of generalized elements in `def.effective-equivalence`.

[Chinese original](./imp.kernel-pair-equivalence.md)
