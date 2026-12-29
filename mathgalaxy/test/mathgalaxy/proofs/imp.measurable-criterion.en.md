# imp.measurable-criterion · implication · reviewed translation

def.measurable-function + def.sigma-algebra + def.generated-sigma ⇒ prop.measurable-criterion

Composition of inverse images and generating families

**(1) Composition.** For $E \in \mathcal{O}$ we have $(g \circ f)^{-1}(E) = f^{-1}\bigl(g^{-1}(E)\bigr)$. Measurability of $g$ gives $g^{-1}(E) \in \mathcal{N}$, and measurability of $f$ then gives $f^{-1}(\cdot) \in \mathcal{M}$ for this set.
**(2) Testing generators suffices.**
- **$(\Longleftarrow)$** Put $\mathcal{C} := \{\, E \subseteq Y : f^{-1}(E) \in \mathcal{M} \,\}$.

Preimages preserve unions, intersections and complements ($f^{-1}(E^{c}) = X \setminus f^{-1}(E)$), so $\mathcal{C}$ is a **$\sigma$-algebra** on $Y$.

> continued in proofs/imp.measurable-criterion.en.2.md
