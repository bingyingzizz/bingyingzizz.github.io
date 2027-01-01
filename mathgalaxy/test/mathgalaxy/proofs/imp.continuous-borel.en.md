# imp.continuous-borel · implication · draft translation

prop.measurable-criterion + def.continuous-map + def.borel ⇒ cor.continuous-measurable

Test inverse images on the generating open sets

Suppose $f : X \to Y$ is continuous, that is, inverse images of all open sets are open.

Write $\tau_Y$ for the topology of $Y$. By definition $\mathfrak B_Y=\mathcal M(\tau_Y)$, use measurability criterion (2): it suffices to check measurability of inverse images of generating sets (open sets). For an open set $U$, $f^{-1}(U)$ is open in $X$, hence $f^{-1}(U)\in \mathfrak{B}_X$. Thus $f$ is measurable. ∎

When expanding the target measurable structure to the Lebesgue sigma-algebra, inverse images need not be measurable; see `ex.lebesgue-composition`.

[Chinese original](./imp.continuous-borel.md)
