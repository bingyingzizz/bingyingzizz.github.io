# imp.pnt-lemma1 · implication · reviewed translation

def.prime-counting ⇒ lem.psi-theta-sum

Grouping prime powers by exponent

By definition $\psi(x)=\sum_{p^{k}\le x}\log p$. Group terms by $k$ to get

$$\psi(x)=\sum_{k\ge1}\sum_{p\le x^{1/k}}\log p=\sum_{k\ge1}\theta\bigl(x^{1/k}\bigr).$$

Since $p\ge2$, the inequality $p^{k}\le x$ implies $k\le\log_{2}x$, so only finitely many terms contribute. ∎

[Chinese original](./imp.pnt-lemma1.md)
