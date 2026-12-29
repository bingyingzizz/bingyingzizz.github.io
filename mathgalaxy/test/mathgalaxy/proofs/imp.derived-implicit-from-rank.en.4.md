# imp.derived-implicit-from-rank · implication (derived) · draft translation

The map $\gamma$ maps $T_{0}$ onto $S \cap \varphi^{-1}(\Phi)$ as a $C^{1}$ homeomorphism (its inverse takes from $\varphi$ the last $n$ coordinates).

**3. Tangent space.** Since $F \circ \gamma \equiv 0$, by the chain rule (`thm.chain-rule-multi`), $DF(a,b)\,D\gamma(0) = 0$. The map $D\gamma(0)$ is injective (since $D\varphi^{-1}(0)$ is invertible), so its image has dimension $n$. But $\dim\ker DF(a,b) = (n+m) - m = n$, so the image of $D\gamma(0)$ is exactly $\ker DF(a,b)$. Also, if $(0, w) \in \ker DF(a,b)$, then $D_{y}F(a,b)\,w = 0$, and since $D_{y}F(a,b)$ is invertible, $w = 0$. Thus $\ker DF(a,b)$ intersects $\{0\}\times\mathbb{R}^{m}$ only at $0$.

> continued in proofs/imp.derived-implicit-from-rank.en.5.md
