# imp.jordan-lemma · implication · draft translation

**Step 2: the key inequality.** For $0 \le \theta \le \pi/2$, we have $\sin\theta \ge \dfrac{2\theta}{\pi}$ (the second derivative of sine is nonpositive, so applying the second-derivative criterion for convexity to negative sine shows that the graph of sine lies above the chord joining the endpoints). Reflect one half of the arc onto the other using $\sin(\pi - \theta) = \sin\theta$. Hence on the first half,

$$e^{-a R \sin\theta} \le e^{-2 a R \theta/\pi}.$$

**Step 3: estimate the integral.** Write $M_R := \max_{C_R}|f|$. The first inequality of `prop.contour-length-estimate` and order preservation of integration give

> continued in proofs/imp.jordan-lemma.en.3.md
