# imp.rl1-not-analytic · implication · draft translation

**Constructing an extension.** Set $\varphi(u)=u\log|u|$ and $\varphi(0)=0$. For finitely many blocks let
$$F_n(x)=\sum_{j\le n}\sum_{i\in I_j}w_i\varphi(x_i)\delta_{s_i}.$$
Take the underlying condensed set of $E$ to be $M\times M$, initially pulling back the ordinary vector space structure via the bijection $(y,x)\mapsto(y-F_n(x),x)$. The corrections in the first coordinate of addition and scalar multiplication respectively are
$$F_n(x+x')-F_n(x)-F_n(x'),\qquad F_n(tx)-tF_n(x).$$
These terms have limits even though $F_n$ itself need not converge. Indeed,
$$|\varphi(u+v)-\varphi(u)-\varphi(v)|\le C(|u|+|v|)$$
follows by positive homogeneity and compactness on $|u|+|v|=1$, and 

> continued in proofs/imp.rl1-not-analytic.en.9.md
