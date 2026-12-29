# imp.dual-map-transpose · implication · draft translation

prop.dual-basis-expansion + prop.dual-map-laws + thm.matrix-linear-map ⇒ prop.dual-map-transpose

Expanding the pulled-back coordinate functionals one column at a time

Write the two bases as families of vectors $v_j$ and $w_i$, respectively. By the matrix representation, $Tv_j=\sum_i A_{ij}w_i$. Linearity of the dual map and expansion in the dual basis give $T^{\ast}w_i^{\ast}=\sum_j w_i^{\ast}(Tv_j)v_j^{\ast}=\sum_j A_{ij}v_j^{\ast}$. Thus column $i$ of the matrix of the dual map is row $i$ of the original matrix written as a column. Even over the complex numbers, no conjugation is involved.

> continued in proofs/imp.dual-map-transpose.en.2.md
