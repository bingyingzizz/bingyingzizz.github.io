# imp.torsionfree-not-flat · implication · draft translation

For $f\in I$ use $\alpha(f),\beta(f)\in k$ for the linear coefficients of $x$ and $y$ in $f$, respectively. Polynomials in $I$ have zero constant term, so for any $h\in R$,
$$\alpha(hf)=h(0,0)\alpha(f),\qquad \beta(hf)=h(0,0)\beta(f).$$
Define $B(f,g)=\alpha(f)\beta(g)$, where $f,g\in I$. It is additive in each variable and
$$B(fh,g)=h(0,0)\alpha(f)\beta(g)=B(f,hg).$$
By `prop.balanced-tensor-universal`, $B$ induces a group homomorphism from the tensor product $I\otimes_R I$ to $k$. This homomorphism sends $t$ to
$$\alpha(x)\beta(y)-\alpha(y)\beta(x)=1.$$
Thus $t\ne0$ and $I$ is not flat.

> continued in proofs/imp.torsionfree-not-flat.en.4.md
