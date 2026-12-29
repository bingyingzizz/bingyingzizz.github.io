# imp.runge · implication · draft translation

**Moving poles.** Claim: if $a,b$ satisfy $|a-b|<\operatorname{dist}(b,K)$, then $\frac1{z-a}$ can be uniformly approximated on $K$ by polynomials in $\frac1{z-b}$. Indeed,
$$\frac1{z-a}=\sum_{k\ge0}\frac{(a-b)^k}{(z-b)^{k+1}},$$
On $K$, $|a-b|/|z-b|\le|a-b|/\operatorname{dist}(b,K)<1$, so the tail bound for `thm.geometric-series` gives uniform convergence, and truncation suffices. For higher-order poles, raise the approximations to the corresponding power: all approximating functions are continuous and converge uniformly on the compact set, hence are uniformly bounded. Each step involves only finitely many terms, so its total error can be made smaller than any preassigned positive number, with the sum of all pole-moving errors and the fi

> continued in proofs/imp.runge.en.8.md
