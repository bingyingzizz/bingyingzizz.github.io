# imp.spectral-theorem · implication · reviewed translation

When $v\ne0$, $v/\|v\|$ lies on the unit sphere, so $f(v)=\|v\|^2 f(v/\|v\|)\le\lambda\|v\|^2$. When $v=0$, the same inequality holds. Substitute $v=v_0+tw$, expand using self-adjointness, and cancel the constant terms to obtain $2t\langle Tv_0-\lambda v_0,w\rangle\le t^2(\lambda\|w\|^2-f(w))$. For $t>0$ divide by $t$ and let $t\to0^+$, obtaining $\langle Tv_0-\lambda v_0,w\rangle\le0$. Replace $w$ by $-w$ to obtain the reverse inequality, so the inner product is zero for every $w$. Take $w=Tv_0-\lambda v_0$ to obtain $Tv_0 = \lambda v_0$.

> continued in proofs/imp.spectral-theorem.en.4.md
