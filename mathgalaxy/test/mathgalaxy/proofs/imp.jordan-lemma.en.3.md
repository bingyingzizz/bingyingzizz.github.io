# imp.jordan-lemma · implication · draft translation

$$\left| \int_{C_R} f e^{iaz}\,\mathrm{d}z \right| \le M_R \int_{C_R} e^{-a R \sin\theta}\,|\mathrm{d}z| = M_R R \int_0^{\pi} e^{-a R \sin\theta}\,\mathrm{d}\theta.$$

**Step 4: compute an upper bound.** Substitute $t=\pi-\theta$ on the second half. By symmetry of sine, the integrals over the two halves are equal. Apply the inequality from Step 2, then the derivative of the exponential and the Newton–Leibniz formula:

$$R\int_0^{\pi} e^{-a R \sin\theta}\,\mathrm{d}\theta \le 2 R \int_0^{\pi/2} e^{-2 a R \theta/\pi}\,\mathrm{d}\theta = 2 R \cdot \frac{\pi}{2 a R}\left( 1 - e^{-a R} \right) \le \frac{\pi}{a}.$$

> continued in proofs/imp.jordan-lemma.en.4.md
