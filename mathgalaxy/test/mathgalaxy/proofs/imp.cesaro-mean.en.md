# imp.cesaro-mean · implication · draft translation

def.sequence-limit + thm.triangle + lem.archimedean ⇒ thm.cesaro-mean-limit

Estimate the fixed initial segment and the tail with small errors separately

Suppose $a_n\to L$. Given $\varepsilon>0$, take $N$ so that $|a_k-L|<\varepsilon$ whenever $k>N$. Since $\sigma_n-L=\frac1n\sum_{k=1}^{n}(a_k-L)$, by the triangle inequality, for $n>N$,
$$|\sigma_n-L|\le\frac1n\sum_{k=1}^{N}|a_k-L|+\frac{n-N}{n}\varepsilon .$$
$N$ is fixed and the numerator of the first term on the right is independent of $n$. By `lem.archimedean`, this term is less than $\varepsilon$ for sufficiently large $n$, so $|\sigma_n-L|<2\varepsilon$. Since $\varepsilon$ is arbitrary, $\sigma_n\to L$ follows.

> continued in proofs/imp.cesaro-mean.en.2.md
