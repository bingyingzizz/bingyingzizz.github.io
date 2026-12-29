# imp.permutation-sign · implication · reviewed translation

By disjoint cycle decomposition and $(a_1\,\ldots\,a_r)=(a_1\,a_r)\cdots(a_1\,a_2)$, every permutation is a product of transpositions. If $\sigma=t_1\cdots t_k$, start with $(1,\ldots,n)$ and swap positions according to $t_1,\ldots,t_k$ in order. After step $j$, the number at position $i$ is $(t_1\cdots t_j)(i)$, since swapping positions amounts to composing on the right with a transposition. The resulting tuple is $(\sigma(1),\ldots,\sigma(n))$. The ratio of the final value of $D$ to its initial value is precisely the sign in the definition, hence equals $(-1)^k$. This also proves that parity is independent of the decomposition. Concatenating decompositions of two permutations adds the numbers of transpos

> continued in proofs/imp.permutation-sign.en.4.md
