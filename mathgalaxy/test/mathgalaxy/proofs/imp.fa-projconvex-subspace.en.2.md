# imp.fa-projconvex-subspace · implication · draft translation

Conversely, if $y\in E$ and $x-y\perp E$, then for every $z\in E$ one has $\langle x-y,z-y\rangle=0$. The variational characterization gives $y=P_E x$.

The residual $x-P_E x$ belongs to $E^\perp$. Therefore taking $\alpha x_1+\beta x_2$ minus $\alpha P_E x_1+\beta P_E x_2\in E$ still gives an element of $E^\perp$, and the characterization just proved shows that $P_E$ is linear. The decomposition $x=P_E x+(x-P_E x)$ is unique because $E\cap E^\perp=\{0\}$.

The two summands are orthogonal, so $\|x\|^2=\|P_E x\|^2+\|x-P_E x\|^2$, and the definition of the operator norm gives $\|P_E\|\le1$. If $E\ne\{0\}$, choose a unit vector $v\in E$; then $P_Ev=v$, hence $\|P_E\|=1$.

> continued in proofs/imp.fa-projconvex-subspace.en.3.md
