# imp.banach-spectral-radius · implication · draft translation

**Upper bound.** Take any $r>0$ satisfying $r\rho<1$. If $z\ne0$ and $|z|\rho<1$, then $|z^{-1}|>\rho$, so $1-za$ is invertible. It is also invertible when $z=0$. Write $F(z)=(1-za)^{-1}$. At any point $z_0$ of its domain, put $B=1-z_0a$. Then
$$1-(z_0+h)a=B(1-hB^{-1}a).$$
By `thm.banach-algebra-neumann`, whenever $|h|\|B^{-1}a\|<1$, the element $F(z_0+h)$ admits a norm-convergent power series expansion in the increment. Thus $F$ is continuous on $|z|\le r$, and for every $\varphi\in\mathcal A^*$ the scalar function $\varphi(F(z))$ is holomorphic on an open disk containing this closed disk, by `thm.complex-power-series-derivative`.

> continued in proofs/imp.banach-spectral-radius.en.4.md
