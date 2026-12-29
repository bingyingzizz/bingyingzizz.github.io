# imp.homotopy-category-triangulated · implication · draft translation

**TR4: the cone case.** Take cochain maps $f:X\to Y$ and $g:Y\to Z$. For a cochain map $u$, write $\iota_u,\pi_u$ for the inclusion and projection in `def.mapping-cone`. First suppose that the three given triangles are the cone triangles of $f,gf,g$. Define
$$a:M(f)\to M(gf),\quad a(x,y)=(x,gy),\qquad b:M(gf)\to M(g),\quad b(x,z)=(fx,z).$$
The differentials of the cones are given by $d(x,y)=(-dx,fx+dy)$ and its analogues. Direct substitution gives
$$\begin{aligned}a\,d(x,y)&=(-dx,gfx+g\,dy)=d\,a(x,y),\\b\,d(x,z)&=(-f\,dx,gfx+dz)=d\,b(x,z),\end{aligned}$$
so $a,b$ are both cochain maps. Moreover,


> continued in proofs/imp.homotopy-category-triangulated.en.4.md
