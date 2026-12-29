# imp.euler-maclaurin · implication · draft translation

by interval and summing causes the intermediate boundary terms to cancel in pairs, leaving only the contributions at the endpoints $a,b$, with $P_{j+1}(a)=P_{j+1}(b)=B_{j+1}$:
$$I_j=\frac{B_{j+1}}{(j+1)!}\bigl(f^{(j)}(b)-f^{(j)}(a)\bigr)-I_{j+1}.$$
When $j=2r-1$ write $c_r:=\frac{B_{2r}}{(2r)!}\bigl(f^{(2r-1)}(b)-f^{(2r-1)}(a)\bigr)$, yielding $I_{2r-1}=c_r-I_{2r}$; when $j=2r$ ($r\ge1$), $B_{2r+1}=0$, yielding $I_{2r}=-I_{2r+1}$. Thus $I_{2r-1}=c_r+I_{2r+1}$ ($r<m$). Substituting successively gives
$$I_1=\sum_{r=1}^{m-1}c_r+I_{2m-1}=\sum_{r=1}^{m}c_r-I_{2m}.$$
The condition $f\in C^{2m}$ ensures that the required $f^{(j)}$ at each step is continuously differentiable. Substitute into Step 2 to obtain t

> continued in proofs/imp.euler-maclaurin.en.5.md
