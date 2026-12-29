# imp.continuous-nowhere-differentiable-base4 · implication · draft translation

Put $m=\lfloor x\rfloor$. The nearest integer must be either $m$ or $m+1$, so $\tau(x)=\min\{x-m,m+1-x\}$. This function vanishes at consecutive integers, takes the value $1/2$ at their midpoint and varies linearly on each half. Thus $\tau$ is continuous with period $1$ and is affine on each interval $[j/2,(j+1)/2]$ with slope $\pm1$. Write $f_k(x)=4^{-k}\tau(4^kx)$. Each term is continuous and $0\le f_k\le 4^{-k}/2$. Convergence of the geometric series and the Weierstrass M-test give uniform convergence of $\sum f_k$, so $f$ is continuous.

> continued in proofs/imp.continuous-nowhere-differentiable-base4.en.3.md
