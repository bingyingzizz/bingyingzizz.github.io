# imp.kernel-pair-quotient-mono · implication · draft translation

Suppose $a,b:Z\to Q$ satisfy $ma=mb$. Take the pullback along $a$ of the map $q$, obtaining an epimorphism $e_1:Z_1\to Z$ and an arrow $a_1:Z_1\to X$, with $qa_1=ae_1$. Then take the pullback along $be_1:Z_1\to Q$ of the map $q$, obtaining an epimorphism $e_2:V\to Z_1$ and an arrow $b_0:V\to X$, with $qb_0=be_1e_2$. Put $e=e_1e_2$ and $a_0=a_1e_2$. Then $e$ is an epimorphism, and
$$qa_0=ae,\qquad qb_0=be.$$
Thus $fa_0=mqa_0=mae=mbe=mqb_0=fb_0$, so $(a_0,b_0)$ factors through the kernel pair $X\times_YX$. The coequalizer $q$ is equal on its two projections, hence $qa_0=qb_0$, i.e. $ae=be$. Cancel the epimorphism $e$ to obtain $a=b$. ∎

[Chinese original](./imp.kernel-pair-quotient-mono.md)
