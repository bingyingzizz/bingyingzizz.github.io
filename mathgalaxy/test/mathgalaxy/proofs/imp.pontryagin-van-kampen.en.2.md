# imp.pontryagin-van-kampen · implication · draft translation

**Split off the vector factor.** By `thm.lc-structure`, $M$ has an open subgroup $V\times K$, with $V$ a finite-dimensional real vector group and $K$ compact. Since $V$ is divisible as an abelian group, by `thm.pid-injective-divisible` the projection onto $V$ extends to a homomorphism $r:M\to V$. It is continuous on the open subgroup, hence everywhere. Put $B=\ker r$. Addition gives a topological group isomorphism

$$V\times B\longrightarrow M,\qquad (v,b)\longmapsto v+b,$$

with inverse $x\mapsto(r(x),x-r(x))$. Since $B\cap(V\times K)=K$, $K$ is a compact open subgroup of $B$.

> continued in proofs/imp.pontryagin-van-kampen.en.3.md
