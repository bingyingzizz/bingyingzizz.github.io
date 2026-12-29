# imp.taylor-peano-multi · implication · draft translation

Apply the `thm.taylor-multi` Lagrange expansion of order $k-1$ componentwise (allowing each component to have its own intermediate parameter $\theta_j$), then subtract the order-$k$ terms at the center. The remainder in component $j$ is
$$R_j(a,h)=\sum_{|\alpha|=k}\frac{\partial^\alpha f_j(a+\theta_jh)-\partial^\alpha f_j(a)}{\alpha!}h^\alpha,\quad 0<\theta_j<1.$$
For $0<\|h\|\le r<\delta$, the absolute value of every difference of partial derivatives is bounded by a modulus independent of $a,j,\alpha$, tending to zero, denoted by $\omega(r)$, since only finitely many components and partial derivatives occur. Also $|h^\alpha|\le\|h\|^k$, so there is a constant depending only on $n,m,k$, denoted 

> continued in proofs/imp.taylor-peano-multi.en.3.md
