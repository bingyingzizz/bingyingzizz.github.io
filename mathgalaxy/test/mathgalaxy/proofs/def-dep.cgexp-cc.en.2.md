# def-dep.cgexp-cc · equivalence · draft translation

Take compactly generated spaces $X, Y, Z$. $k$ is right adjoint to the inclusion $k\mathbf{Top} \hookrightarrow \mathbf{Top}$, so for compactly generated $X$ and arbitrary $W$ we have $\operatorname{Hom}_{k\mathbf{Top}}(X, kW) = C(X, W)$. Take $W = C(Y,Z)$: $\operatorname{Hom}_{k\mathbf{Top}}(X, kC(Y,Z)) = C(X, C(Y,Z))$. Also by `prop.cg-limits-colimits`, $k(X\times Y)$ is the product in $k\mathbf{Top}$, $\operatorname{Hom}_{k\mathbf{Top}}(k(X\times Y), Z) = C(k(X\times Y), Z)$. Cartesian closedness (the currying form `prop.cg-cartesian-closed`) gives a bijection natural in $X, Z$: $C(k(X\times Y), Z) \cong C(X, C(Y,Z))$. Together these form the natural bijection 

> continued in proofs/def-dep.cgexp-cc.en.3.md
