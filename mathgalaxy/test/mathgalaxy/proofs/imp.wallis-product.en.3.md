# imp.wallis-product · implication · draft translation

Set $W_m=\int_0^a\sin^m x\,dx$ for an integer $m\ge0$. The bounds and continuity above, together with integrability of bounded continuous functions, ensure that $W_m$ is defined (the zeroth power is the constant one). Since integration preserves order, $W_{m+1}\le W_m$. The initial values are $W_0=\pi/2$ and $W_1=[-\cos x]_0^a=1$. For $m\ge2$ integrate by parts using $\sin^{m-1}x$ and $-\cos x$. The boundary term vanishes, giving
$$W_m=(m-1)\int_0^a\sin^{m-2}x\cos^2 x\,dx=(m-1)(W_{m-2}-W_m).$$
Thus $W_m=\frac{m-1}{m}W_{m-2}>0$. Set $c_n=(2n)!/(4^n(n!)^2)$. Iterating separately for even and odd indices gives
$$W_{2n}=\frac\pi2 c_n,\qquad W_{2n+1}=\frac1{(2n+1)c_n}.$$
Since 

> continued in proofs/imp.wallis-product.en.4.md
