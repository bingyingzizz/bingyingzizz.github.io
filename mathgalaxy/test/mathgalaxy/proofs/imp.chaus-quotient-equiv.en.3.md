# imp.chaus-quotient-equiv · implication · draft translation

**(2) $\implies$ (3).** Suppose $\pi$ is a coequalizer of $u,v:W\rightrightarrows S$ and suppose that $a\pi=b\pi$. This composite equalizes $u$ and $v$; its factorization through $\pi$ is unique, so $a=b$.

**(3) $\implies$ (4).** Suppose $\pi$ is an epimorphism in $\mathbf{CHaus}$. By `prop.compact-hausdorff-closed-map`, $\pi(S)$ is closed in $T$. Suppose there is $y\in T\setminus\pi(S)$. By `prop.compact-hausdorff-normal`, $T$ is normal, so by `lem.urysohn` choose a continuous function $f:T\to[0,1]$ satisfying $f|_{\pi(S)}=0$ and $f(y)=1$. Put $g\equiv0$. Then $[0,1]\in\mathbf{CHaus}$ and $f\pi=g\pi$ but $f\ne g$, contradicting that $\pi$ is an epimorphism. Hence $\pi$ is surjective.

> continued in proofs/imp.chaus-quotient-equiv.en.4.md
