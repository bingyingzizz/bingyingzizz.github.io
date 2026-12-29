# imp.second-derivative-test · implication · draft translation

thm.chain-rule-multi + thm.taylor + thm.mixed-partials + thm.spectral-theorem ⇒ thm.second-derivative-test

Applying the one-variable Taylor formula along lines and using spectral bounds for symmetric matrices

Take an open ball about $a$ contained in $U$, and let $h\ne0$ with $a+h$ in the ball. Applying the chain rule twice to $\varphi(t)=f(a+th)$ yields $\varphi^\prime(0)=0$ and $\varphi^{\prime\prime}(t)=h^{\mathsf T}H_f(a+th)h$. Use the first-order polynomial of the one-variable Taylor formula with second-order Lagrange remainder on $[0,1]$. There exists $\theta\in(0,1)$ such that

$$f(a+h)-f(a)=\tfrac12 h^{\mathsf T}H_f(a)h+R(h),\qquad |R(h)|\le\tfrac12\|H_f(a+\theta h)-H_f(a)\|\|h\|^2.$$

> continued in proofs/imp.second-derivative-test.en.2.md
