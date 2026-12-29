# eq.wo-zorn · equivalence · draft translation

Therefore $u$ is a maximal element of $P$ with respect to $\preceq$. ∎

Zorn's lemma ⇒ well-ordering theorem

Let $X$ be a set. Denote by $\mathcal W$ the set of all ordered pairs $(W,\preceq_W)$, where $W\subseteq X$ and $\preceq_W$ is a well-order on $W$. Obtain all such pairs from $\mathcal P(X)\times\mathcal P(X\times X)$ by separation using `ax.sep`.

Order them by **initial-segment extension**:

$(W_{1}, \preceq _{1}) \le (W_{2}, \preceq _{2}) \iff W_{1} \subseteq W_{2}$, $\preceq _{1} = \preceq _{2}|W_{1}$, and $W_{1}$ is an initial segment of $(W_{2}, \preceq _{2})$.

> continued in proofs/eq.wo-zorn.en.5.md
