# imp.rat-ordered-field · implication · reviewed translation

$$\frac{a}{b} + \frac{e}{f} = \frac{af + be}{bf}, \qquad \frac{c}{d} + \frac{e}{f} = \frac{cf + de}{df}.$$
Cross-multiplying: $(af + be)df \le (cf + de)bf \iff adf^2 + bedf \le cbf^2 + debf$. The mixed terms $bedf = debf$ cancel, leaving $f^2(ad - bc) \le 0$, i.e. $ad \le bc$, which holds.
**⑦ Compatibility with multiplication.** Let $a/b \le c/d$ and $0 \le e/f$ ($f > 0$, so $e \ge 0$). Then $ae/(bf) \le ce/(df) \iff aedf \le cebf$. If $e = 0$ both sides are $0$; if $e > 0$, multiplying the known inequality $ad \le cb$ by the positive integer $ef$ gives exactly the required inequality.
**⑧ Embedding.** $n \mapsto n/1$ is injective ($n/1 = m/1 \iff n = m$), and $(m+n)/1 = m/1 + n/1$, 

> continued in proofs/imp.rat-ordered-field.en.7.md
