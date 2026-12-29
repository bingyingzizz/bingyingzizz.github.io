# imp.wellorder-ordinal · implication · draft translation

**3. $F$ is injective.** Suppose, for a contradiction, that there exist $v \ne w$ with $F(v) = F(w)$. Since $\preceq$ is a total order, assume without loss of generality $v \prec w$.

By part 2, $F(v) \in F(w) = F(v)$, that is, $F(v) \in F(v)$, contradicting `thm.noself`. If now $F(v)\in F(w)$, the recursion formula gives some $u\prec w$ with $F(v)=F(u)$. Injectivity yields $v=u\prec w$, so $F$ also reflects the strict order.

**4. $\alpha := \operatorname{ran}\, F$ is an ordinal.** By the replacement schema, $\alpha = \{ F(w) : w \in W \}$ is a set.

**Transitivity:** If $x \in F(w)$, then $x = F(v)$ for some $v \prec w$, hence $x \in \alpha$.

> continued in proofs/imp.wellorder-ordinal.en.3.md
