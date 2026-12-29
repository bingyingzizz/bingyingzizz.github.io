# imp.cauchy-condensation · implication · reviewed translation

thm.comparison-test ⇒ thm.cauchy-condensation

Grouping at powers $2^{k}$ and comparing sums $\implies$ the condensation test

Suppose $a_n \ge 0$ is nonincreasing. For each $k \ge 0$ the block of indices in $[2^{k}, 2^{k+1})$ contains $2^{k}$ terms, each between $a_{2^{k+1}}$ and $a_{2^{k}}$. Thus

$$2^{k}\, a_{2^{k+1}} \le \sum_{n = 2^{k}}^{2^{k+1}-1} a_n \le 2^{k}\, a_{2^{k}}$$

Summing over $k = 0, \ldots, K-1$ gives

$$\frac{1}{2}\sum_{k=1}^{K} 2^{k} a_{2^{k}} \le \sum_{n=1}^{2^{K}-1} a_n \le \sum_{k=0}^{K-1} 2^{k} a_{2^{k}}$$

> continued in proofs/imp.cauchy-condensation.en.2.md
