# imp.fa-norm-metric · implication · draft translation

For any $t\in[0,1]$,
$$\|(1-t)u+tv-x\|\le(1-t)\|u-x\|+t\|v-x\|.$$
If both points have distance from $x$ less than $r$, the right-hand side is also less than $r$. Replacing the strict inequalities by inequalities of at most $r$ gives the case of a closed ball. This is exactly the two-point condition for convexity.

Conversely, set $p(x)=d(x,0)$. The metric axioms give positive definiteness, and homogeneity of the metric gives $p(\lambda x)=|\lambda|p(x)$. By the triangle inequality and translation invariance,
$$p(x+y)\le d(x+y,y)+d(y,0)=p(x)+p(y).$$
Hence $p$ is a norm, and $d(x,y)=d(x-y,0)=p(x-y)$. Any norm inducing this metric must, at $x$, have value $d(x,0)$, so it is unique.

> continued in proofs/imp.fa-norm-metric.en.3.md
