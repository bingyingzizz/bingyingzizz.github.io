# imp.riesz-sigma-finite · implication · draft translation

**First assume $\mu(X)<\infty$.** Set $\nu(E)=\Phi(\mathbf1_E)$, giving the empty set value zero. For $E=\bigsqcup_j E_j$, the $L^p$-distance between the partial sums of indicators and $\mathbf1_E$ is $\mu(\bigsqcup_{j>n}E_j)^{1/p}\to0$, so $\nu(E)=\sum_j\nu(E_j)$. Absolute convergence must also be verified. Choose $c_j$ of modulus one so that $c_j\nu(E_j)=|\nu(E_j)|$. By disjointness,
$$\sum_{j\le n}|\nu(E_j)|=\left|\Phi\left(\sum_{j\le n}c_j\mathbf1_{E_j}\right)\right|\le\|\Phi\|\mu(E)^{1/p}.$$
Hence $\nu$ is a complex measure. If $\mu(E)=0$, then $\mathbf1_E$ represents zero, so $\nu(E)=0$.

> continued in proofs/imp.riesz-sigma-finite.en.3.md
