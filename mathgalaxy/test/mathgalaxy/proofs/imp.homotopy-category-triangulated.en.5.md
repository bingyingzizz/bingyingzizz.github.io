# imp.homotopy-category-triangulated · implication · draft translation

It remains to prove that $M(f)\xrightarrow aM(gf)\xrightarrow bM(g)\xrightarrow{\iota_f[1]\pi_g}M(f)[1]$ is a distinguished triangle. For $M(a)$, the term of degree $n$ is $X^{n+2}\oplus Y^{n+1}\oplus X^{n+1}\oplus Z^n$, with differential
$$d(x',y,x,z)=(dx',\,-fx'-dy,\,x'-dx,\,gy+gfx+dz).$$
Define
$$\rho:M(a)\to M(g),\quad\rho(x',y,x,z)=(y+fx,z),\qquad\sigma:M(g)\to M(a),\quad\sigma(y,z)=(0,y,0,z).$$
Both maps are cochain maps, since
$$\begin{aligned}\rho\,d(x',y,x,z)&=(-dy-f\,dx,\,gy+gfx+dz)=d\rho(x',y,x,z),\\\sigma\,d(y,z)&=(0,-dy,0,gy+dz)=d\sigma(y,z).\end{aligned}$$
Clearly $\rho\sigma=1$. Set $s(x',y,x,z)=(x,0,0,0)$; it lowers the degree by one and satisfies


> continued in proofs/imp.homotopy-category-triangulated.en.6.md
