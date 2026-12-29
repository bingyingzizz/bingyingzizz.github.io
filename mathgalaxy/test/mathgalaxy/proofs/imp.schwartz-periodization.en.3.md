# imp.schwartz-periodization · implication · draft translation

Fix an integer $m$. Multiplying by $e^{-2\pi imx}$ preserves the absolute values of all terms. The sum of their absolute integrals is controlled by the summable bounds above; hence `thm.termwise-L1` permits termwise integration. The two types of integral on finite intervals agree by `prop.riemann-implies-lebesgue`, and the substitution separately on real and imaginary parts uses `prop.integration-substitution`. On the left let $y=x+n$ and use $e^{2\pi imn}=1$ supplied by `prop.circle-exponential-orthogonality` to get
$$\int_0^1 F(x)e^{-2\pi imx}dx=\sum_{n\in\mathbb Z}\int_n^{n+1} f(y)e^{-2\pi imy}dy=\hat f(m).$$
Finally combine the absolutely convergent integrals according to 

> continued in proofs/imp.schwartz-periodization.en.4.md
