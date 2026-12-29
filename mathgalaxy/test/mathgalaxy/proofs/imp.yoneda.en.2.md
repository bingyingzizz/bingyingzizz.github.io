# imp.yoneda · implication · reviewed translation

By `def.hom-functor` take $h^X(Y)=\operatorname{Hom}(X,Y)$, acting on arrows by postcomposition. Set $\Phi_{X,F}(\alpha)=\alpha_X(1_X)$. Given $s\in F(X)$, define $\Psi_{X,F}(s)_Y(f)=F(f)(s)$, where $f:X\to Y$. For $g:Y\to Z$,
$$F(g)\Psi_{X,F}(s)_Y(f)=F(gf)(s)=\Psi_{X,F}(s)_Z(gf),$$
This equality, from the composition law of `def.functor`, is precisely the commutativity condition in `def.natural-transformation`, so $\Psi_{X,F}(s)$ is a natural transformation. By $F(1_X)=1_{F(X)}$, $\Phi\Psi(s)=s$. Conversely, applying naturality of $\alpha:h^X\implies F$ with respect to $f:X\to Y$ to $1_X$ gives
$$\alpha_Y(f)=F(f)(\alpha_X(1_X))=\Psi\Phi(\alpha)_Y(f).$$
This proves that the maps are inverse.

> continued in proofs/imp.yoneda.en.3.md
