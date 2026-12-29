# imp.universal-coefficients-cohomology · implication · draft translation

Write $Z_i=\ker d_i$ and $B_i=\operatorname{im}d_{i+1}\subseteq Z_i$. By `thm.pid-free-submodule`, submodules of free modules over a principal ideal domain are free, so all $Z_i,B_i$ are free. Choose a basis of $B_{i-1}$ and lift each basis element to $C_i$, giving a splitting
$$0\to Z_i\to C_i\xrightarrow{d_i}B_{i-1}\to0.$$
A degree $n$ cocycle $f:C_n\to A$ is exactly a homomorphism annihilating $B_n$; its restriction to $Z_n$ factors uniquely through $H_n(C)=Z_n/B_n$. A coboundary $h\circ d_n$ vanishes on $Z_n$, so restriction defines a well-defined map $\rho:H^n(\operatorname{Hom}_R(C_\bullet,A))\to\operatorname{Hom}_R(H_n(C),A)$.

> continued in proofs/imp.universal-coefficients-cohomology.en.3.md
