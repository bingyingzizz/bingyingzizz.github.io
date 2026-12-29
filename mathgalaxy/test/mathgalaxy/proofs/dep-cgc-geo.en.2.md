# dep-cgc-geo · implication · draft translation

**Polar coordinates and initial data.** In $T_pS$ choose an orthonormal basis $a_1,a_2$ and put $u(\theta)=a_1\cos\theta+a_2\sin\theta$. By `lem.normal-coord-euclidean`, $\exp_p$ is a diffeomorphism near the zero vector. Write $q=\exp_p(\rho u(\theta))$. By `lem.gauss-lemma`, the radial coordinate vector has unit length and is orthogonal to the angular coordinate vector, so $I=\mathrm d\rho^2+f^2\,\mathrm d\theta^2$ with

$$f=\lVert\partial_\theta q\rVert=\rho\lVert(\mathrm d\exp_p)_{\rho u(\theta)}u'(\theta)\rVert.$$

Since $(\mathrm d\exp_p)_0$ is the identity and $u'$ is a unit vector, the norm factor is smooth and equals one at zero. Thus $f(0,\theta)=0$ and $f_\rho(0,\theta)=1$.

> continued in proofs/dep-cgc-geo.en.3.md
