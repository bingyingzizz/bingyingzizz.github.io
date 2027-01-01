# imp.fourier-multiplication-formula · implication · reviewed translation

$$\int f(x)\Bigl(\int g(y)e^{-2\pi ixy}dy\Bigr)dx=\int g(y)\Bigl(\int f(x)e^{-2\pi ixy}dx\Bigr)dy,$$
The expression on the left is $\int f(x)\hat g(x)dx$, while that on the right is $\int g(y)\hat f(y)dy$. Both outer integrals converge absolutely because $|\hat g|\le\|g\|_1$ and $|\hat f|\le\|f\|_1$ by `prop.fourier-transform-well-defined`, and $f,g\in L^1$. Renaming the right-hand variable $\xi$ gives the asserted formula. There is no complex conjugation in this identity: it is the symmetry of a bilinear pairing, not the Fourier transform of the pointwise product $fg$, and Fourier inversion is not required. ∎

[Chinese original](./imp.fourier-multiplication-formula.md)
