# imp.pid-submodule-adapted-basis · implication · draft translation

Choose a basis to identify $N=R^n$. First prove by induction that each submodule is free on at most $n$ basis elements. $n=0$ is clear. Let $\pi$ be projection to the last coordinate, $\pi(L)=(a)$. If $a=0$, then $L\subseteq R^{n-1}$ and the induction hypothesis applies. Otherwise choose $z\in L$ with $\pi(z)=a$. For $u\in L$ write $\pi(u)=ra$, so $u-rz\in L\cap\ker\pi$. Moreover $rz\in\ker\pi$ implies $ra=0$ and then $r=0$. Hence $L=Rz\oplus(L\cap\ker\pi)$, where $Rz\cong R$ and the second summand is free of rank at most $n-1$ by induction. Thus $L$ has a finite basis $z_1,\ldots,z_m$, $m\le n$.

> continued in proofs/imp.pid-submodule-adapted-basis.en.3.md
