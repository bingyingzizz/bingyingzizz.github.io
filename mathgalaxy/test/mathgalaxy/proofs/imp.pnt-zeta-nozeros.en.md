# imp.pnt-zeta-nozeros · implication · draft translation

prop.zeta-log-derivative + prop.zeta-continuation + prop.zero-isolated ⇒ thm.zeta-no-zeros-line1

Weighting by $3+4\cos\theta+\cos2\theta\ge0$

For $\sigma>1$, the logarithm chosen in `prop.zeta-log-derivative` satisfies $\log\zeta(\sigma+it)=\sum_{p}\sum_{k\ge1}\frac{1}{k}p^{-k\sigma}e^{-ikt\log p}$. Take real parts at $t=0,t_{0},2t_{0}$ and combine them with weights $3,4,1$. This gives

$$3\log\zeta(\sigma)+4\log|\zeta(\sigma+it_{0})|+\log|\zeta(\sigma+2it_{0})|=\sum_{p,k}\frac{1}{k}p^{-k\sigma}\bigl(3+4\cos\theta+\cos2\theta\bigr)\ge0,$$

where $\theta=kt_{0}\log p$, and the final inequality follows from $3+4\cos\theta+\cos2\theta=2(1+\cos\theta)^{2}\ge0$.

> continued in proofs/imp.pnt-zeta-nozeros.en.2.md
