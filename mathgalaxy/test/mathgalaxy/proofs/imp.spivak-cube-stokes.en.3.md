# imp.spivak-cube-stokes · implication · draft translation

On face $(i,\alpha)$, the pullback of $\mathrm{d}x^{i}$ vanishes, so only the $j = i$ term survives;

and because the face has one fewer coordinate, the pullback of $\mathrm{d}x^{1}\wedge\cdots\widehat{\mathrm{d}x^{i}}\cdots\wedge\mathrm{d}x^{k}$ is precisely $\mathrm{d}y^{1}\wedge\cdots\wedge\mathrm{d}y^{k-1}$ on the face.

Therefore

$$\int_{\partial I^{k}}\eta = \sum_{i=1}^{k}\sum_{\alpha=0}^{1}(-1)^{i+\alpha}(-1)^{i-1}\int_{I^{k-1}}f_{i}\big|_{x^{i}=\alpha} = \sum_{i=1}^{k}\Bigl[\int_{I^{k-1}}f_{i}\big|_{x^{i}=1}-\int_{I^{k-1}}f_{i}\big|_{x^{i}=0}\Bigr],$$

The last step uses $(-1)^{i+\alpha+i-1} = (-1)^{\alpha+1}$: $\alpha = 1$ gives $+1$, while $\alpha = 0$ gives $-1$.

> continued in proofs/imp.spivak-cube-stokes.en.4.md
