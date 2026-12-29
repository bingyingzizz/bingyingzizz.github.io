# imp.schwartz-periodization · implication · draft translation

Take $C=\sup_y(1+y^2)|f(y)|<\infty$. If $|x|\le R$ and $|n|>\max(1,2R)$, then $|x+n|\ge |n|/2$, so
$$|f(x+n)|\le4C/n^2\le4C\left(\frac1{|n|-1}-\frac1{|n|}\right).$$
By `prop.weierstrass-m-test` and `thm.uniform-limit-continuous`, the series converges absolutely and uniformly on $[-R,R]$ to a continuous sum. Since $R$ is arbitrary, $F$ is continuous on the real line. Absolute convergence allows reindexing to obtain $F(x+1)=F(x)$.

> continued in proofs/imp.schwartz-periodization.en.3.md
