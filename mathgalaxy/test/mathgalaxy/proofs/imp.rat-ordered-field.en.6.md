# imp.rat-ordered-field · implication · draft translation

$$\frac{a}{b} + \frac{e}{f} = \frac{af + be}{bf}, \qquad \frac{c}{d} + \frac{e}{f} = \frac{cf + de}{df}.$$
Cross multiplication gives $(af + be)df \le (cf + de)bf \iff adf^2 + bedf \le cbf^2 + debf$. Cancelling the mixed terms $bedf = debf$ leaves $f^2(ad - bc) \le 0$, which is just $ad \le bc$ and holds by hypothesis.
**⑦ Compatibility with multiplication.** Suppose $a/b \le c/d$ and $0 \le e/f$, with $f > 0$ and hence $e \ge 0$. Then $ae/(bf) \le ce/(df) \iff aedf \le cebf$. If $e = 0$, both sides are $0$. If $e > 0$, multiply the known inequality $ad \le cb$ by the positive integer $ef$ to obtain the required inequality.
**⑧ Embedding.** The map $n \mapsto n/1$ is injective since 

> continued in proofs/imp.rat-ordered-field.en.7.md
