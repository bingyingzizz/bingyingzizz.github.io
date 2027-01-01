# imp.matrix-linear-map · implication · draft translation

**Composition corresponds to multiplication:** let $T : V \to W$ and $S : W \to U$. Suppose the matrix of $S$ relative to $\mathcal{C}, \mathcal{E}$ is $B$ (where $\mathcal E=(u_1,\ldots,u_{\dim U})$), and that of $T$ relative to $\mathcal{B}, \mathcal{C}$ is $A$. Then

$$(S \circ T)(v_j) = S\Bigl( \sum_i a_{ij} w_i \Bigr) = \sum_i a_{ij} S(w_i) = \sum_i a_{ij} \sum_k b_{ki} u_k = \sum_k \Bigl( \sum_i b_{ki} a_{ij} \Bigr) u_k$$

The expression in parentheses is exactly $(BA)_{kj}$, so $[S \circ T] = BA$. ∎

The ordered basis of the codomain determines the coordinates of each image vector, and the ordered basis of the domain determines the order of these coordinate columns.

[Chinese original](./imp.matrix-linear-map.md)
