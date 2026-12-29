# dep.qr-gs · implication · draft translation

Apply Gram–Schmidt orthogonalization column by column. When the orthonormal columns $q_1,\ldots,q_{k-1}$ have already been constructed, set
$$r_{ik}=q_i^{\dagger}a_k\ (i<k),\qquad w_k=a_k-\sum_{i<k}q_i r_{ik},\qquad r_{kk}=\|w_k\|.$$
For $i<k$, we have $q_i^{\dagger}w_k=0$. If $w_k\ne0$, take $q_k=w_k/r_{kk}$. If $w_k=0$, then by the dimension formula for orthogonal complements, the orthogonal complement of the existing columns has dimension $m-k+1\ge1$; choose any unit vector in it as $q_k$. In both cases, $a_k=\sum_{i\le k}q_i r_{ik}$. Set the entries below the diagonal to zero to obtain the decomposition.

> continued in proofs/dep.qr-gs.en.3.md
