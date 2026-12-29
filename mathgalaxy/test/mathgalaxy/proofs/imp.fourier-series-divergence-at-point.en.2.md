# imp.fourier-series-divergence-at-point · implication · draft translation

**Separate frequency bands.** Put $N_k=3^{2^k}$ and $Q_N(t)=e^{2iNt}q_N(t)$. Define
$$g(t)=\sum_{k\ge1}k^{-2}Q_{N_k}(t).$$
Since $k^{-2}\le 1/(k-1)-1/k$ when $k\ge2$, $\sum k^{-2}$ converges. Together with $|Q_{N_k}|\le\pi+4$, the Weierstrass M-test implies uniform convergence of the series, so $g$ is continuous with period $2\pi$. Multiplying by any $e^{-ijt}$ preserves uniform convergence and permits termwise integration on $[0,2\pi]$. By `prop.circle-exponential-orthogonality`, the average of $e^{ilt}$ at integer frequency $l$ equals $1$ only when $l=0$, and is zero otherwise. Also the terms of $Q_N$ have frequencies $2N+n$, hence each contributes only coefficients in th

> continued in proofs/imp.fourier-series-divergence-at-point.en.3.md
