# dep.qr-gs · implication · draft translation

If the matrix has full column rank, at the first occurrence of a zero remainder the preceding $q_i$ span the same space as the first $k-1$ original columns. This would make column $k$ dependent on the preceding columns, a contradiction. For any decomposition satisfying the conditions, multiplying on the left by $q_i^{\dagger}$ gives $r_{ik}=q_i^{\dagger}a_k$. Once the first $k-1$ columns are determined, $w_k=q_kr_{kk}$ is determined as well. Since $r_{kk}>0$, the only possible choices are $r_{kk}=\|w_k\|$ and $q_k=w_k/r_{kk}$. Induction starting from the first column proves uniqueness.

> continued in proofs/dep.qr-gs.en.4.md
