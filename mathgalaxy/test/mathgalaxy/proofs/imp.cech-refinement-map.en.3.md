# imp.cech-refinement-map · implication · draft translation

For $J=(j_0,\ldots,j_p)$ and $0\le k\le p$, write $W_k(J)=(a(j_0),\ldots,a(j_k),b(j_k),\ldots,b(j_p))$. Expand $(hdc)_J$; in summand number $k$ take $W_k(J)$ and delete position $l$, with positions numbered from zero, giving sign $(-1)^{k+l}$.

- If $l<k$, this gives $W_{k-1}(J\setminus j_l)$, whose sign in $(dhc)_J$ is $(-1)^{l+k-1}$, so they cancel.
- If $l>k+1$, put $m=l-1$ to obtain $W_k(J\setminus j_m)$ with sign $(-1)^{k+m+1}$. Its sign in $(dhc)_J$ is $(-1)^{m+k}$, so they cancel.
- If $l=k$ this leaves $T_k=(a(j_0),\ldots,a(j_{k-1}),b(j_k),\ldots,b(j_p))$ with positive sign. If $l=k+1$ it leaves $T_{k+1}$ with negative sign.

> continued in proofs/imp.cech-refinement-map.en.4.md
