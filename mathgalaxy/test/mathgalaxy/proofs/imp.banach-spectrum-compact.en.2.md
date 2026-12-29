# imp.banach-spectrum-compact · implication · draft translation

Write the resolvent function as $R(\lambda)=(\lambda1-a)^{-1}$. If $\lambda_0$ belongs to the resolvent set and $|h|\|R(\lambda_0)\|<1$, then
$$(\lambda_0+h)1-a=(\lambda_0 1-a)(1+hR(\lambda_0)).$$
By `thm.banach-algebra-neumann`, this element is invertible and
$$R(\lambda_0+h)=\sum_{k=0}^{\infty}(-h)^k R(\lambda_0)^{k+1}.$$
Thus the resolvent set is open and the resolvent function is locally norm-continuous there. For any continuous complex-linear functional $\varphi\in\mathcal A^*$, applying $\varphi$ term by term gives a convergent scalar power series. By `thm.complex-power-series-derivative`, the function $\varphi(R(\lambda))$ is holomorphic on the resolvent set.

> continued in proofs/imp.banach-spectrum-compact.en.3.md
