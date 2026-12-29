# imp.set-class-properties · implication · draft translation

def.set-ring + def.sigma-ring + def.sigma-algebra + prop.de-morgan-sets ⇒ prop.set-class-properties

Use complements to turn intersections into unions; repeat a term to turn a binary union into a countable union

**(1)** Let $\mathfrak{A}$ be an algebra of sets. It contains $X$ and is closed under differences, hence under complements. By induction on binary unions it is closed under finite unions. Thus for $n\ge1$ we have $A_1\cap\cdots\cap A_n=X\setminus\bigcup_i(X\setminus A_i)\in\mathfrak{A}$.

Let $\mathfrak{A}$ be a $\sigma$-algebra, with $A_1,A_2,\ldots\in\mathfrak{A}$; then $\bigcap_nA_n=X\setminus\bigcup_n(X\setminus A_n)\in\mathfrak{A}$.

> continued in proofs/imp.set-class-properties.en.2.md
