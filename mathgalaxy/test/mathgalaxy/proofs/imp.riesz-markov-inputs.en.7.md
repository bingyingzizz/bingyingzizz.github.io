# imp.riesz-markov-inputs · implication · draft translation

Take the supremum over $f$. ∎

**Lemma 3 (disjoint additivity):** If $U \cap V = \emptyset$, then $\mu(U \cup V) = \mu(U) + \mu(V)$.

Proof: Take $f \prec U$, $g \prec V$ (i.e. $0 \le f,g \le 1$, with supports in $U$, $V$ respectively). As the supports are disjoint, $f + g$ satisfies $0 \le f + g \le 1$ and $\operatorname{supp}(f+g) \subseteq U \cup V$, so $\Lambda(f) + \Lambda(g) = \Lambda(f + g) \le \mu(U \cup V)$. Take suprema over $f, g$ independently to get $\mu(U) + \mu(V) \le \mu(U \cup V)$; the reverse inequality is Lemma 2. ∎

**Step 2: Outer measure.** For any $E \subseteq X$ put

$$\mu^*(E)=\inf\{\mu(U):E\subseteq U,\ U\in\tau_X\},$$

> continued in proofs/imp.riesz-markov-inputs.en.8.md
