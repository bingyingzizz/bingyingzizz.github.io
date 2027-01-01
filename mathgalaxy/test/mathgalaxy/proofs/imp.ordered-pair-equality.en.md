# imp.ordered-pair-equality · implication · reviewed translation

def.pair + ax.pair + ax.ext ⇒ prop.ordered-pair-equality

Construct ordered pairs by the pairing axiom, then recover both components

**Existence and uniqueness.** By `ax.pair` obtain $\{a,a\}=\{a\}$ and $\{a,b\}$, then pair them to obtain $\{\{a\},\{a,b\}\}$. By extensionality, each application of pairing has a unique result.

**Equality criterion.** If $a=c$ and $b=d$, substituting into the definition gives equality of the ordered pairs. Conversely suppose $(a,b)=(c,d)$. Each member $\{a\}$ and $\{a,b\}$ on the left contains $a$, so the member $\{c\}$ on the right also contains $a$, hence $a=c$.

> continued in proofs/imp.ordered-pair-equality.en.2.md
