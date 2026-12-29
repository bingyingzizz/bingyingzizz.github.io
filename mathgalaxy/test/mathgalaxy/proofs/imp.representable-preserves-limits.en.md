# imp.representable-preserves-limits · implication · draft translation

def.representable + def.limit + def.category-of-sets ⇒ prop.representable-preserves-limits

Commutation of Hom with limits

By `def.representable`, choose a natural isomorphism $F\cong h^X$. Let $D : I \to \mathcal{C}$ be a diagram for which $\varprojlim D$ exists with limiting cone $\pi_i : \varprojlim D \to D(i)$.

For this representing object $X$, consider the map from $\operatorname{Hom}_{\mathcal{C}}(X, \varprojlim D)$ to the set of cones

$$\operatorname{Cone}(X, D) := \Bigl\{ (f_i)_{i \in I} \in \prod_{i} \operatorname{Hom}(X, D(i)) : D(u) \circ f_i = f_j \ (u : i \to j) \Bigr\}$$

> continued in proofs/imp.representable-preserves-limits.en.2.md
