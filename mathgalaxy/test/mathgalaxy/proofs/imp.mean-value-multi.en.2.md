# imp.mean-value-multi · implication · draft translation

**Vector-valued case.** Write $v=f(a+h)-f(a)$. If $v=0$, the desired inequality is immediate. Otherwise set $u=v/\|v\|$, apply the equality above to the real-valued function $x\mapsto\langle u,f(x)\rangle$, then use the Cauchy–Schwarz inequality and the definition of the operator norm to obtain $\|v\|=\langle u,Df(a+\theta h)h\rangle\le\|Df(a+\theta h)\|\|h\|$. Take any upper bound of the derivative norm along the segment. Neither continuity nor integrability of the derivative is needed.

After normalization, the proofs of `thm.inverse-function` and `thm.inverse-function-banach` use the mean value inequality to estimate $\Phi(x)=x-f(x)$. Translating its values preserves the contraction constant.

[Chinese original](./imp.mean-value-multi.md)
