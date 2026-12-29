# imp.quotient-universal-vs · implication · draft translation

prop.quotient-vs-construction ⇒ thm.quotient-universal-vs

Using containment in the kernel to prove independence of the coset representative

By `prop.quotient-vs-construction`, the map $\pi$ is a surjective linear map with kernel $U$. If $T=S\circ\pi$, then for every $u\in U$ we have $T(u)=S(0)=0$, so $U\subseteq\ker T$. Conversely, suppose $T : V \to W$ is linear and $U \subseteq \ker T$.

**Existence.** Define $\overline{T}(v + U) := T(v)$.

This is well defined. If $v - v' \in U \subseteq \ker T$, then $T(v - v') = 0$, so $T(v) = T(v')$.

> continued in proofs/imp.quotient-universal-vs.en.2.md
