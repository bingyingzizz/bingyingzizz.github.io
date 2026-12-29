# imp.banach-chaus-cech-bound · implication · draft translation

**From a fiber to a neighborhood.** By `prop.chaus-limits`, the fiber product is a closed subspace of a finite product defined by equality of the images of its coordinates, and so is compact Hausdorff. By `prop.compact-hausdorff-normal` it is normal, and by `prop.compact-basic-operations` the closed fiber is compact. Use `thm.tietze-banach` to obtain a norm-controlled extension $G_x$ with norm at most $\|f\|$. Set $B_x=\{z:\|(f-dG_x)(z)\|\ge\|df\|+\varepsilon\}$. This set is closed, so by `prop.compact-hausdorff-closed-map`, its image under $\pi_n$ is closed in $S$ and does not contain $x$. Thus $U_x=S\setminus\pi_n(B_x)$ gives the desired neighborhood.

> continued in proofs/imp.banach-chaus-cech-bound.en.4.md
