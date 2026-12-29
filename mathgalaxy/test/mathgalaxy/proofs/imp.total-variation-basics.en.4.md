# imp.total-variation-basics · implication · draft translation

$$\sum_j|\nu(E_j)|\le\sum_n\sum_j|\nu(E_j\cap A_n)|\le\sum_n|\nu|(A_n).$$
Taking the supremum on the left gives one inequality. Conversely, given $\varepsilon>0$ and a positive integer $N$, for each of the first $N$ sets select a partition whose sum differs from its total variation by less than $\varepsilon/N$. Combine these partitions and take the remainder as one piece, obtaining a partition of $E$. Thus
$$|\nu|(E)\ge\sum_{n=1}^N|\nu|(A_n)-\varepsilon.$$
First let the error tend to zero, then let $N\to\infty$, obtaining the reverse inequality.

> continued in proofs/imp.total-variation-basics.en.5.md
