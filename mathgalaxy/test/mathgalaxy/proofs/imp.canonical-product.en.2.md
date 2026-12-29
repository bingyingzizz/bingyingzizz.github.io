# imp.canonical-product · implication · draft translation

Fix $R>0$. Only finitely many $|a_n|\le R$ occur, for otherwise infinitely many terms of the sum would be at least $1$. Set $u_n(z)=E_{p_n}(z/a_n)-1$. By `prop.elementary-factor-estimate`, after discarding finitely many terms, for $|z|\le R$ we have
$$|u_n(z)|=|E_{p_n}(z/a_n)-1|\le (R/|a_n|)^{p_n+1}\le\tfrac12.$$
Take the principal branch of `def.logarithm-branch` restricted to the right half-plane, with derivative $1/z$ (by applying `prop.exp-local-inverse` to differentiate the inverse of the exponential). Along the segment $1+tu$, we have $|1+tu|\ge1/2$, so
$$|\operatorname{Log}(1+u)|=\left|\int_0^1\frac{u}{1+tu}\,\mathrm dt\right|\le 2|u|.$$
By `prop.weierstrass-m-test`, the logarithm series of 

> continued in proofs/imp.canonical-product.en.3.md
