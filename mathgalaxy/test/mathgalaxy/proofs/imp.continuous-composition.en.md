# imp.continuous-composition · implication · reviewed translation

def.continuous-map + prop.preimage-composition ⇒ prop.continuous-composition

Take preimages of open sets successively under the two maps

Given an open set $U\subseteq Z$, continuity of $g$ implies that $g^{-1}(U)$ is open in $Y$; then continuity of $f$ implies that $f^{-1}(g^{-1}(U))$ is open in $X$. By `prop.preimage-composition`, the latter is exactly the set of all points satisfying $g(f(x))\in U$, namely $(g\circ f)^{-1}(U)$.

[Chinese original](./imp.continuous-composition.md)
