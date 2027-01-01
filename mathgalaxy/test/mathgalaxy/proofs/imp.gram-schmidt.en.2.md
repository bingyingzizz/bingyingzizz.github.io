# imp.gram-schmidt · implication · draft translation

1. For $k<j$, linearity in the first argument gives $\langle w_j,e_k\rangle=\langle v_j,e_k\rangle-\sum_{i<j}\langle v_j,e_i\rangle\delta_{ik}=0$.
2. **$w_j \ne 0$**: otherwise $v_j \in \operatorname{span}(e_1, \ldots, e_{j-1}) = \operatorname{span}(v_1, \ldots, v_{j-1})$, contradicting linear independence.
3. Now take $e_j=w_j/\|w_j\|$. Then $e_j$ is orthogonal to all preceding vectors, and $\|e_j\| = 1$.
4. **The span is unchanged**: $v_j \in \operatorname{span}(e_1, \ldots, e_j)$ and $e_j \in \operatorname{span}(v_1, \ldots, v_j)$ give the two opposite span inclusions, so the spans agree.

> continued in proofs/imp.gram-schmidt.en.3.md
