# imp.fa-perfectpairing-riesz · implication · draft translation

**Existence.** Suppose $X$ is complete and $Y$ is reflexive. The isometric image $M=T(X)$ is complete, hence by `prop.complete-subspace`, it is closed in $Y^*$. If there exists $\varphi\in Y^*\setminus M$, then $d=\inf_{m\in M}\|\varphi-m\|>0$. On $M+\mathbb K\varphi$ define
$$F_0(m+\lambda\varphi)=\lambda.$$
The decomposition is unique, and $\|m+\lambda\varphi\|\ge|\lambda|d$, since when $\lambda\ne0$ we can substitute $-m/\lambda$ in the definition of the distance. Hence $F_0$ is bounded, and by `thm.hahn-banach` extends to $F\in Y^{**}$.

> continued in proofs/imp.fa-perfectpairing-riesz.en.3.md
