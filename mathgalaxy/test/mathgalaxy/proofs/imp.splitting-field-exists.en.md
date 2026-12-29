# imp.splitting-field-exists · implication · draft translation

lem.adjoin-root + thm.factor-theorem + prop.polynomial-ring-domain + thm.tower-degree + prop.generated-field-iterated + def.factorial ⇒ thm.splitting-field-exists

Adjoin one root at a time and lower the degree of the remaining factor

Use induction on $n=\deg f$. If $n=0$, take $K=F$, whose degree is $1=0!$.

Let $n\ge1$. By the lemma on adjoining a root, there is a field $F_1=F(\alpha)$ such that $f(\alpha)=0$ and $[F_1:F]\le n$. By the factor theorem, in $F_1[x]$ we have $f=(x-\alpha)h$, and the degree formula for products gives $\deg h=n-1$.

> continued in proofs/imp.splitting-field-exists.en.2.md
